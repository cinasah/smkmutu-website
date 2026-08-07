import { NextResponse } from "next/server";
import db from "@/lib/db";

/**
 * Cek koneksi database. Berguna saat menyiapkan VPS: sekali buka
 * `/api/health/db` langsung ketahuan apakah kredensial dan TLS sudah benar,
 * tanpa perlu mengirim formulir sungguhan.
 *
 * Pesan error MySQL sengaja TIDAK ikut dikirim ke browser — versi asli
 * mengembalikan `error.message`, yang pada kegagalan koneksi memuat host,
 * port, dan nama pengguna database. Endpoint ini publik, jadi detailnya
 * hanya ke log server.
 *
 * `force-dynamic` wajib: tanpa itu Next akan mem-prerender rute ini saat
 * build dan hasilnya membeku jadi "connected" selamanya, termasuk ketika
 * database sedang mati.
 */
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await db.query("SELECT 1");
    return NextResponse.json({ success: true, message: "Database connected" });
  } catch (error) {
    console.error("[api/health/db] koneksi gagal:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Database connection failed. Lihat log server untuk detail.",
      },
      { status: 500 }
    );
  }
}
