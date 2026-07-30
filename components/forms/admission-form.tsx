"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CheckCircle } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { SelectField, TextField, TextareaField } from "@/components/ui/field";
import { admissionSchema, type AdmissionValues } from "@/lib/validators";

/**
 * Content sweep: label "SMK — Reguler" dihapus. "Jalur Reguler" bukan nama
 * program yang pernah dipakai sekolah — itu bingkai buatan dari template
 * sekolah asrama. Yang nyata adalah pilihan tinggal di asrama atau tidak.
 */
const levelOptions = [
  { value: "tanpa-asrama", label: "Tanpa asrama" },
  { value: "boarding", label: "Dengan asrama (Boarding School)" },
];

export function AdmissionForm() {
  const [done, setDone] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AdmissionValues>({ resolver: zodResolver(admissionSchema) });

  /**
   * Sebelumnya `setTimeout` lalu layar sukses palsu — pendaftaran calon
   * siswa tidak tersimpan di mana pun. Sekarang dikirim ke `/api/admissions`
   * dan masuk tabel `registrations`.
   *
   * Untuk formulir SPMB, sukses palsu jauh lebih berbahaya daripada di
   * formulir kontak: keluarga bisa mengira anaknya sudah terdaftar padahal
   * tidak ada catatan apa pun. Karena itu kegagalan ditampilkan apa adanya.
   */
  async function onSubmit(values: AdmissionValues) {
    setServerError(null);

    try {
      const response = await fetch("/api/admissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok || !result?.success) {
        setServerError(
          result?.message ?? "Pendaftaran gagal dikirim. Silakan coba lagi."
        );
        return;
      }

      setDone(true);
    } catch {
      setServerError(
        "Tidak dapat terhubung ke server. Periksa koneksi internet Anda."
      );
    }
  }

  if (done) {
    return (
      <div
        role="status"
        className="grid place-items-center gap-4 border border-primary-100 bg-primary-50 p-10 text-center"
      >
        <span className="grid size-16 place-items-center bg-primary-800 text-white">
          <CheckCircle className="size-8" aria-hidden="true" />
        </span>
        <h3 className="heading-4 text-ink">Pendaftaran Awal Berhasil!</h3>
        <p className="max-w-md text-sm leading-relaxed text-slate-blue">
          Data Anda telah kami terima. Tim SPMB akan menghubungi Anda melalui
          WhatsApp dalam 1×24 jam untuk verifikasi berkas dan penjadwalan
          asesmen. Sampai jumpa di kampus SMK Mutu!
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-7">
      <fieldset className="space-y-5">
        <legend className="heading-4 mb-1 text-ink">Data Calon Siswa</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField
            label="Nama Lengkap Calon Siswa"
            placeholder="Sesuai akta kelahiran"
            required
            error={errors.studentName?.message}
            {...register("studentName")}
          />
          <TextField
            label="Tanggal Lahir"
            type="date"
            required
            error={errors.birthDate?.message}
            {...register("birthDate")}
          />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <SelectField
            label="Jalur yang Dituju"
            required
            placeholder="Pilih jalur"
            options={levelOptions}
            error={errors.level?.message}
            {...register("level")}
          />
          <TextField
            label="Sekolah Asal"
            placeholder="Nama sekolah saat ini"
            required
            error={errors.previousSchool?.message}
            {...register("previousSchool")}
          />
        </div>
      </fieldset>

      <fieldset className="space-y-5">
        <legend className="heading-4 mb-1 text-ink">Data Orang Tua / Wali</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField
            label="Nama Orang Tua / Wali"
            placeholder="Nama lengkap"
            required
            autoComplete="name"
            error={errors.parentName?.message}
            {...register("parentName")}
          />
          <TextField
            label="Kota Domisili"
            placeholder="Contoh: Surabaya"
            required
            error={errors.city?.message}
            {...register("city")}
          />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField
            label="Email"
            type="email"
            placeholder="nama@email.com"
            required
            autoComplete="email"
            error={errors.email?.message}
            {...register("email")}
          />
          <TextField
            label="Nomor WhatsApp Aktif"
            type="tel"
            placeholder="08xxxxxxxxxx"
            required
            autoComplete="tel"
            error={errors.phone?.message}
            {...register("phone")}
          />
        </div>
        <TextareaField
          label="Catatan (opsional)"
          placeholder="Pertanyaan atau kebutuhan khusus…"
          rows={3}
          error={errors.notes?.message}
          {...register("notes")}
        />
      </fieldset>

      <div className="rounded-sm bg-mist p-4">
        <label className="flex cursor-pointer items-start gap-3 text-sm text-slate-blue">
          <input
            type="checkbox"
            className="mt-0.5 size-4 shrink-0 accent-primary-800"
            aria-invalid={errors.agreement ? true : undefined}
            {...register("agreement")}
          />
          <span>
            Saya menyatakan data yang diisi adalah benar dan menyetujui{" "}
            <span className="font-semibold text-primary-800">
              ketentuan pendaftaran
            </span>{" "}
            SMK Muhammadiyah 7 Gondanglegi.
          </span>
        </label>
        {errors.agreement && (
          <p role="alert" className="mt-2 pl-7 text-xs font-medium text-danger">
            {errors.agreement.message}
          </p>
        )}
      </div>

      {serverError && (
        <p
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {serverError}
        </p>
      )}
      <Button type="submit" disabled={isSubmitting} size="lg" className="w-full">
        {isSubmitting ? "Memproses…" : "Kirim Pendaftaran Awal"}
        <ArrowRight className="size-4" aria-hidden="true" />
      </Button>
    </form>
  );
}
