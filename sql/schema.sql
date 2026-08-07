-- Schema database SMK Mutu.
-- Jalankan otomatis: `npm run db:setup`
-- Atau manual: salin isi berkas ini ke MySQL Workbench lalu Execute (⚡).
--
-- Asal: disiapkan rekan tim (bundel 30 Jul 2026). Nama kolom DIPERTAHANKAN
-- apa adanya supaya database yang sudah terlanjur dibuat/berisi data tidak
-- perlu dimigrasi. Semua pernyataan di bawah memakai IF NOT EXISTS, jadi
-- menjalankannya ulang aman dan tidak menimpa data yang sudah ada.

CREATE DATABASE IF NOT EXISTS smkmutu;
USE smkmutu;

-- Form kontak (/contact). Pemetaan ke `contactSchema` di lib/validators.ts:
--   nama ← name · email ← email · whatsapp ← phone
--   topik ← subject · pesan ← message
CREATE TABLE IF NOT EXISTS contacts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(150) NOT NULL,
  email VARCHAR(150) NOT NULL,
  whatsapp VARCHAR(30) NOT NULL,
  topik VARCHAR(100) NOT NULL,
  pesan TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Form pendaftaran (/admissions). Pemetaan ke `admissionSchema`:
--   nama_lengkap ← studentName · tanggal_lahir ← birthDate
--   jenjang ← level · sekolah_asal ← previousSchool
--   nama_orang_tua ← parentName · kota_domisili ← city
--   email ← email · whatsapp ← phone · catatan ← notes
--
-- CATATAN kolom `jenjang`: penamaannya warisan template sekolah berjenjang
-- (SD/SMP/SMA). SMK Mutu hanya SMK, dan field yang mengisinya di formulir
-- adalah JALUR pendaftaran, bukan jenjang. Nama kolom dibiarkan demi
-- kompatibilitas dengan database yang sudah dibuat; yang penting datanya
-- benar. Ganti nama kolomnya hanya bila database masih kosong.
CREATE TABLE IF NOT EXISTS registrations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama_lengkap VARCHAR(150) NOT NULL,
  tanggal_lahir DATE NOT NULL,
  jenjang VARCHAR(20) NOT NULL,
  sekolah_asal VARCHAR(150) NOT NULL,
  nama_orang_tua VARCHAR(150) NOT NULL,
  kota_domisili VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  whatsapp VARCHAR(30) NOT NULL,
  catatan TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
