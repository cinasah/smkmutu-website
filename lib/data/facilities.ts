import type { Facility } from "@/types";
import { facilityInventory } from "@/lib/data/school-record";

/**
 * DIGANTI (content sweep). File ini sebelumnya berisi sembilan fasilitas
 * bergaya template sekolah berasrama — "Sarana Olahraga", "Masjid Kampus",
 * "Layanan Kesehatan Sekolah", "Ruang Makan Bersama", plus prompt gambar
 * "smart classroom" — yang tak satu pun disebut situs resmi sekolah.
 *
 * Penggantinya adalah inventaris nyata yang tercantum verbatim di halaman
 * profil sekolah: 16 bengkel/laboratorium di Kampus I (Graha Teknologi) dan
 * 13 ruang layanan di Kampus II (The Titanium Building). Sumber lengkap ada
 * di school-record.ts.
 *
 * Deskripsi tiap ruang sengaja kosong — situs sekolah hanya menyebut
 * namanya, tidak menjelaskan isinya. Jangan mengarang ukuran, kapasitas,
 * jumlah unit alat, atau kelengkapan ruang.
 */
export const facilities: Facility[] = [
  ...facilityInventory.campusI.spaces.map((space) => ({
    title: space,
    description: "",
    icon: "flask" as const,
    image: {
      alt: `${space} di ${facilityInventory.campusI.building}, Kampus I SMK Mutu`,
      prompt: "",
      tone: "blue" as const,
      icon: "flask" as const,
      label: "Kampus I",
    },
  })),
  ...facilityInventory.campusII.spaces.map((space) => ({
    title: space,
    description: "",
    icon: "building" as const,
    image: {
      alt: `${space} di ${facilityInventory.campusII.building}, Kampus II SMK Mutu`,
      prompt: "",
      tone: "sand" as const,
      icon: "building" as const,
      label: "Kampus II",
    },
  })),
];
