/**
 * Setup database otomatis. Jalankan: `npm run db:setup`
 *
 * Membaca kredensial dari `.env.local`, lalu menjalankan `sql/schema.sql`
 * (membuat database + tabel `contacts` & `registrations` bila belum ada).
 *
 * Asal: script rekan tim (bundel 30 Jul 2026). Ditulis ulang sebagai ESM
 * (`.mjs`) karena versi CommonJS-nya memakai `require()`, yang ditolak
 * konfigurasi ESLint repo ini (`@typescript-eslint/no-require-imports`).
 * Perilakunya tidak berubah.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import mysql from "mysql2/promise";

const rootDir = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");

function loadEnvLocal() {
  const envPath = path.join(rootDir, ".env.local");

  if (!fs.existsSync(envPath)) {
    console.error("❌ File .env.local tidak ditemukan di root project.");
    console.error("   Salin .env.example menjadi .env.local, lalu isi nilainya.");
    process.exit(1);
  }

  const env = {};
  for (const line of fs.readFileSync(envPath, "utf-8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    const idx = trimmed.indexOf("=");
    if (idx === -1) continue;

    env[trimmed.slice(0, idx).trim()] = trimmed.slice(idx + 1).trim();
  }
  return env;
}

const env = loadEnvLocal();
const missing = ["DB_HOST", "DB_PORT", "DB_USER", "DB_NAME"].filter(
  (key) => !env[key]
);

if (missing.length > 0) {
  console.error(`❌ Variabel belum ada di .env.local: ${missing.join(", ")}`);
  process.exit(1);
}

console.log(
  `Menghubungkan ke MySQL di ${env.DB_HOST}:${env.DB_PORT} sebagai "${env.DB_USER}"…`
);

// Pilihan TLS disamakan dengan lib/db.ts supaya script setup dan aplikasi
// tidak berbeda perlakuan — kalau salah satunya bisa konek, yang lain juga.
function sslOption() {
  if (env.DB_SSL === "false") return undefined;
  if (env.DB_SSL_INSECURE === "true") return { rejectUnauthorized: false };
  return { rejectUnauthorized: true };
}

let connection;
try {
  // Sengaja TANPA `database:` — database-nya mungkin belum ada, dan justru
  // baru akan dibuat oleh schema.sql.
  connection = await mysql.createConnection({
    host: env.DB_HOST,
    port: Number(env.DB_PORT),
    user: env.DB_USER,
    password: env.DB_PASSWORD || "",
    ssl: sslOption(),
    multipleStatements: true,
  });
} catch (error) {
  console.error("❌ Gagal konek ke MySQL. Pastikan server MySQL berjalan.");
  console.error(`   Detail: ${error.message}`);
  process.exit(1);
}

try {
  const schema = fs.readFileSync(
    path.join(rootDir, "sql", "schema.sql"),
    "utf-8"
  );
  await connection.query(schema);

  console.log("✅ Database dan tabel siap:");
  console.log(`   - Database: ${env.DB_NAME}`);
  console.log("   - Tabel: contacts, registrations");
  console.log("\nCek koneksinya kapan saja lewat /api/health/db");
} catch (error) {
  console.error("❌ Gagal menjalankan schema.sql.");
  console.error(`   Detail: ${error.message}`);
  process.exit(1);
} finally {
  await connection.end();
}
