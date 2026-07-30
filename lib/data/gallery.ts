import type { GalleryItem } from "@/types";

/**
 * DIKOSONGKAN (content sweep): file ini sebelumnya berisi sepuluh entri
 * galeri dengan judul kegiatan karangan — "Latihan orkestra sekolah",
 * "Kelas melukis di studio seni", "Malam keakraban asrama", "Wisuda kelas
 * XII" — yang komentarnya sendiri sudah mengakui "generic plausible student
 * activities". Tidak satu pun kegiatan itu bersumber dari situs sekolah,
 * dan tidak ada satu pun fotonya. Sebuah galeri tanpa foto yang isinya
 * daftar kegiatan tebakan adalah karangan, bukan placeholder.
 *
 * Situs lama punya arsip kategori Galeri Kegiatan berisi pos nyata; isinya
 * belum dimigrasi. Kosong sampai sekolah mengirim foto beserta keterangannya.
 * /gallery menampilkan status terbuka. Jangan diisi ulang tanpa sumber.
 */
export const galleryItems: GalleryItem[] = [];

/** Kategori diturunkan dari isi galeri — kosong selama galerinya kosong. */
export const galleryCategories: string[] = [
  ...new Set(galleryItems.map((item) => item.category)),
];
