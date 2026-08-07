import type { Scholarship } from "@/types";

/**
 * DIKOSONGKAN (content sweep): file ini sebelumnya berisi empat program
 * beasiswa karangan — "Beasiswa Prestasi Akademik", "Beasiswa Tahfizh",
 * "Beasiswa Talenta Seni & Olahraga", "Beasiswa Afirmasi" — lengkap dengan
 * persentase cakupan ("Hingga 100%", "Hingga 75%") dan kriteria seleksi
 * ("hafalan minimal 10 juz", "juara 1-3 tingkat provinsi") yang seluruhnya
 * tidak bersumber.
 *
 * Situs lama SMK Mutu tidak punya halaman beasiswa dan tidak pernah
 * menyebut satu pun program beasiswa sekolah. Pos yang membahas beasiswa di
 * situs lama adalah repost berita beasiswa nasional (KIP Kuliah, BCA,
 * Kemendikbud) — bukan program sekolah ini. Menjanjikan potongan biaya yang
 * tidak ada adalah kesalahan paling mahal yang bisa dilakukan halaman ini.
 *
 * Kosong sampai sekolah mengonfirmasi program beasiswanya. /scholarships
 * menampilkan status terbuka. Jangan diisi ulang tanpa sumber.
 */
export const scholarships: Scholarship[] = [];
