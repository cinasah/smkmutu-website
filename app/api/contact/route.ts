import { NextResponse } from "next/server";
import db from "@/lib/db";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { contactSchema } from "@/lib/validators";

/**
 * Menyimpan kiriman formulir kontak ke tabel `contacts`.
 *
 * Diturunkan dari `/api/test-db/contact` milik rekan tim, dengan tiga
 * perubahan:
 *
 * 1. Rutenya `/api/contact`, bukan `/api/test-db/contact`. "test-db" adalah
 *    nama perancah; ini endpoint produksi yang dipanggil formulir asli.
 * 2. Validasi memakai `contactSchema` (Zod) yang sudah dipakai formulir di
 *    sisi klien — bukan sekadar cek "field tidak kosong". Validasi klien
 *    bisa dilewati siapa pun dengan satu perintah curl, jadi aturan yang
 *    sama harus berlaku lagi di server. Satu sumber aturan, dua tempat
 *    penegakan.
 * 3. Ada pembatas laju per-IP.
 *
 * Kuerinya tetap memakai placeholder `?` (parameterized) seperti aslinya —
 * itu yang menutup celah SQL injection, dan sudah benar sejak awal.
 */
export async function POST(request: Request) {
  const limit = rateLimit(`contact:${clientIp(request)}`);
  if (!limit.ok) {
    return NextResponse.json(
      {
        success: false,
        message: "Terlalu banyak pengiriman. Coba lagi beberapa saat lagi.",
      },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSec) } }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Format permintaan tidak valid." },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        message: "Data yang dikirim belum lengkap atau tidak valid.",
        errors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const { name, email, phone, subject, message } = parsed.data;

  try {
    await db.query(
      `INSERT INTO contacts (nama, email, whatsapp, topik, pesan)
       VALUES (?, ?, ?, ?, ?)`,
      [name, email, phone, subject, message]
    );

    return NextResponse.json({
      success: true,
      message: "Pesan berhasil dikirim.",
    });
  } catch (error) {
    // Detail error hanya ke log server. Pesan database yang bocor ke
    // browser bisa membeberkan nama tabel, versi, bahkan host.
    console.error("[api/contact] gagal menyimpan:", error);

    return NextResponse.json(
      { success: false, message: "Terjadi kesalahan pada server." },
      { status: 500 }
    );
  }
}
