import { NextResponse } from "next/server";
import db from "@/lib/db";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { admissionSchema } from "@/lib/validators";

/**
 * Menyimpan pendaftaran calon siswa ke tabel `registrations`.
 *
 * Diturunkan dari `/api/test-db/registrations` milik rekan tim; alasan
 * perubahan rute, validasi Zod, dan pembatas laju sama seperti pada
 * `app/api/contact/route.ts`.
 *
 * `agreement` (centang persetujuan) divalidasi tapi TIDAK disimpan: tabel
 * `registrations` tidak punya kolomnya. Untuk formulir yang mengumpulkan
 * data pribadi anak, persetujuan sebaiknya tercatat beserta waktunya —
 * dicatat di sini sebagai kekurangan yang perlu satu kolom tambahan,
 * bukan sesuatu yang boleh dianggap sudah beres.
 */
export async function POST(request: Request) {
  const limit = rateLimit(`admissions:${clientIp(request)}`);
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

  const parsed = admissionSchema.safeParse(body);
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

  const {
    studentName,
    birthDate,
    level,
    previousSchool,
    parentName,
    city,
    email,
    phone,
    notes,
  } = parsed.data;

  try {
    await db.query(
      `INSERT INTO registrations
         (nama_lengkap, tanggal_lahir, jenjang, sekolah_asal,
          nama_orang_tua, kota_domisili, email, whatsapp, catatan)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        studentName,
        birthDate,
        level,
        previousSchool,
        parentName,
        city,
        email,
        phone,
        notes ?? null,
      ]
    );

    return NextResponse.json({
      success: true,
      message: "Pendaftaran berhasil dikirim.",
    });
  } catch (error) {
    console.error("[api/admissions] gagal menyimpan:", error);

    return NextResponse.json(
      { success: false, message: "Terjadi kesalahan pada server." },
      { status: 500 }
    );
  }
}
