"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle, Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { SelectField, TextField, TextareaField } from "@/components/ui/field";
import { contactSchema, type ContactValues } from "@/lib/validators";

const subjects = [
  { value: "ppdb", label: "Informasi PPDB" },
  { value: "beasiswa", label: "Beasiswa" },
  { value: "kunjungan", label: "Campus Tour / Kunjungan" },
  { value: "kemitraan", label: "Kemitraan" },
  { value: "lainnya", label: "Lainnya" },
];

export function ContactForm() {
  const [done, setDone] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({ resolver: zodResolver(contactSchema) });

  async function onSubmit() {
    // Simulated submit — connect to your API route / email service here.
    await new Promise((r) => setTimeout(r, 900));
    setDone(true);
  }

  if (done) {
    return (
      <div
        role="status"
        className="grid place-items-center gap-4 rounded-3xl border border-primary-100 bg-primary-50 p-10 text-center"
      >
        <span className="grid size-16 place-items-center rounded-full bg-primary-800 text-white">
          <CheckCircle className="size-8" aria-hidden="true" />
        </span>
        <h3 className="heading-4 text-ink">Pesan Terkirim!</h3>
        <p className="max-w-sm text-sm leading-relaxed text-slate-blue">
          Terima kasih telah menghubungi kami. Tim SMK Mutu akan membalas pesan
          Anda maksimal 1×24 jam pada hari kerja.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          label="Nama Lengkap"
          placeholder="Nama Anda"
          required
          autoComplete="name"
          error={errors.name?.message}
          {...register("name")}
        />
        <TextField
          label="Email"
          type="email"
          placeholder="nama@email.com"
          required
          autoComplete="email"
          error={errors.email?.message}
          {...register("email")}
        />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          label="Nomor WhatsApp"
          type="tel"
          placeholder="08xxxxxxxxxx"
          required
          autoComplete="tel"
          error={errors.phone?.message}
          {...register("phone")}
        />
        <SelectField
          label="Topik"
          required
          placeholder="Pilih topik pesan"
          options={subjects}
          error={errors.subject?.message}
          {...register("subject")}
        />
      </div>
      <TextareaField
        label="Pesan"
        placeholder="Tuliskan pertanyaan atau pesan Anda…"
        required
        rows={5}
        error={errors.message?.message}
        {...register("message")}
      />
      <Button type="submit" disabled={isSubmitting} size="lg" className="w-full sm:w-auto">
        {isSubmitting ? "Mengirim…" : "Kirim Pesan"}
        <Send className="size-4" aria-hidden="true" />
      </Button>
    </form>
  );
}
