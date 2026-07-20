"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle, Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { newsletterSchema, type NewsletterValues } from "@/lib/validators";

/** Footer newsletter subscription form. */
export function NewsletterForm() {
  const [done, setDone] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<NewsletterValues>({ resolver: zodResolver(newsletterSchema) });

  async function onSubmit() {
    // Simulated submit — wire to your mailing provider here.
    await new Promise((r) => setTimeout(r, 700));
    setDone(true);
  }

  if (done) {
    return (
      <p
        role="status"
        className="flex items-center gap-2 rounded-2xl bg-white/10 px-4 py-3.5 text-sm font-semibold text-gold-300"
      >
        <CheckCircle className="size-4" aria-hidden="true" />
        Terima kasih! Anda telah berlangganan kabar SMK Mutu.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="flex gap-2">
        <div className="grow">
          <label htmlFor="newsletter-email" className="sr-only">
            Alamat email
          </label>
          <input
            id="newsletter-email"
            type="email"
            placeholder="Alamat email Anda"
            aria-invalid={errors.email ? true : undefined}
            className="w-full rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm text-white placeholder:text-white/50 backdrop-blur transition-colors focus:border-gold-400 focus:outline-none focus:ring-4 focus:ring-gold-400/20"
            {...register("email")}
          />
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          aria-label="Berlangganan newsletter"
          className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-gold-400 text-primary-950 shadow-gold transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-300 disabled:opacity-60"
        >
          <Send className="size-4" aria-hidden="true" />
        </button>
      </div>
      {errors.email && (
        <p role="alert" className="mt-2 text-xs font-medium text-gold-300">
          {errors.email.message}
        </p>
      )}
    </form>
  );
}
