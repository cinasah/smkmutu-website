import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(3, "Nama minimal 3 karakter"),
  email: z.email("Alamat email tidak valid"),
  phone: z
    .string()
    .min(9, "Nomor telepon minimal 9 digit")
    .regex(/^[0-9+\-\s()]+$/, "Nomor telepon hanya boleh berisi angka"),
  subject: z.string().min(1, "Silakan pilih topik"),
  message: z.string().min(10, "Pesan minimal 10 karakter"),
});

export type ContactValues = z.infer<typeof contactSchema>;

export const admissionSchema = z.object({
  studentName: z.string().min(3, "Nama lengkap minimal 3 karakter"),
  birthDate: z.string().min(1, "Tanggal lahir wajib diisi"),
  level: z.string().min(1, "Silakan pilih jenjang"),
  previousSchool: z.string().min(3, "Nama sekolah asal minimal 3 karakter"),
  parentName: z.string().min(3, "Nama orang tua minimal 3 karakter"),
  email: z.email("Alamat email tidak valid"),
  phone: z
    .string()
    .min(9, "Nomor WhatsApp minimal 9 digit")
    .regex(/^[0-9+\-\s()]+$/, "Nomor hanya boleh berisi angka"),
  city: z.string().min(2, "Kota domisili wajib diisi"),
  notes: z.string().optional(),
  agreement: z.literal(true, "Anda harus menyetujui ketentuan"),
});

export type AdmissionValues = z.infer<typeof admissionSchema>;

export const newsletterSchema = z.object({
  email: z.email("Alamat email tidak valid"),
});

export type NewsletterValues = z.infer<typeof newsletterSchema>;
