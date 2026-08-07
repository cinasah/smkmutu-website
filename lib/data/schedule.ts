import type { ScheduleItem } from "@/types";

/**
 * DIKOSONGKAN (content sweep): file ini sebelumnya berisi jadwal harian
 * asrama karangan — sepuluh baris jam dan kegiatan ("03.45 qiyamullail",
 * "21.30 lampu padam") yang komentarnya sendiri sudah mengakui "not
 * independently verified". Situs lama SMK Mutu tidak pernah menerbitkan
 * jadwal harian asrama, jadi tidak ada sumber apa pun untuk angka itu.
 *
 * Kosong sampai sekolah mengirim jadwal resmi. /student-life menampilkan
 * status terbuka, bukan jadwal tebakan. Jangan diisi ulang tanpa sumber.
 */
export const dailySchedule: ScheduleItem[] = [];
