import fs from "node:fs";
import path from "node:path";
import mysql from "mysql2/promise";

/**
 * Kolam koneksi MySQL. Dipakai HANYA dari route handler di `app/api/*`
 * (server), tidak pernah diimpor komponen klien.
 *
 * Asal: lapisan database yang disiapkan rekan tim (bundel 30 Jul 2026).
 * Dua hal diubah dari versi aslinya, keduanya soal keamanan:
 *
 * 1. TLS diverifikasi secara default. Versi asli menyetel
 *    `ssl: { rejectUnauthorized: false }` tanpa syarat — itu menerima
 *    sertifikat apa pun, termasuk milik penyadap di tengah jalur, sehingga
 *    kredensial dan isi formulir bisa dibaca pihak lain di jaringan yang
 *    tidak tepercaya. Sekarang verifikasi hanya dimatikan bila
 *    `DB_SSL_INSECURE=true` disetel eksplisit — jalan keluar untuk server
 *    yang memakai sertifikat self-signed, dengan konsekuensi yang tercatat
 *    di berkas ini, bukan default yang tak terlihat.
 * 2. `DB_SSL=false` mematikan TLS sepenuhnya, untuk MySQL lokal saat
 *    pengembangan yang memang tidak melayani TLS.
 *
 * Kredensial dibaca dari `.env.local` (di-ignore Git). Lihat `.env.example`.
 */
function sslOption() {
  // MySQL lokal biasanya tanpa TLS; memaksa TLS di sana justru gagal konek.
  if (process.env.DB_SSL === "false") return undefined;

  // Jalur yang BENAR untuk penyedia terkelola. Database proyek ini ada di
  // Aiven, yang menandatangani sertifikatnya dengan CA milik mereka sendiri
  // — CA itu tidak ada di daftar akar bawaan Node, jadi verifikasi biasa
  // gagal dengan HANDSHAKE_SSL_ERROR. Menunjuk `DB_SSL_CA` ke berkas
  // `ca.pem` dari konsol Aiven membuat verifikasi berhasil dengan benar,
  // bukan dilewati. Unduh: Aiven console → service → Connection information
  // → CA certificate. Simpan di luar Git (mis. `certs/`, sudah di-ignore).
  const caPath = process.env.DB_SSL_CA;
  if (caPath) {
    const resolved = path.isAbsolute(caPath)
      ? caPath
      : path.join(process.cwd(), caPath);
    return { ca: fs.readFileSync(resolved, "utf-8"), rejectUnauthorized: true };
  }

  if (process.env.DB_SSL_INSECURE === "true") {
    return { rejectUnauthorized: false };
  }

  return { rejectUnauthorized: true };
}

const db = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT ?? 3306),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  ssl: sslOption(),
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

export default db;
