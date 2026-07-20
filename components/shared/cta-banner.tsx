import { ArrowRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/reveal";
import { site } from "@/lib/site";

interface CtaBannerProps {
  title?: string;
  description?: string;
}

/** Reusable admission call-to-action banner for inner pages. */
export function CtaBanner({
  title = "Siap Bergabung dengan Keluarga SMK Mutu?",
  description = "Kuota tiap gelombang terbatas. Daftarkan putra-putri Anda sekarang atau konsultasikan kebutuhan pendidikannya bersama tim kami.",
}: CtaBannerProps) {
  return (
    <section className="container-site section-pad">
      <Reveal variant="zoom">
        <div className="relative isolate overflow-hidden rounded-4xl bg-primary-950 px-6 py-14 text-center shadow-lift sm:px-12 md:py-20">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-br from-primary-900 via-primary-950 to-primary-800"
          />
          <div
            aria-hidden="true"
            className="absolute -top-24 left-1/2 h-64 w-[120%] -translate-x-1/2 rounded-full bg-gold-400/15 blur-3xl"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-dot-grid opacity-20" />

          <div className="relative mx-auto max-w-2xl">
            <p className="eyebrow text-gold-400">PPDB 2026/2027</p>
            <h2 className="heading-2 mt-4 text-white">{title}</h2>
            <p className="body-lg mt-5 text-primary-100/85">{description}</p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Button href="/admissions" variant="gold" size="lg">
                Daftar Sekarang
                <ArrowRight
                  className="size-4 transition-transform duration-300 group-hover/btn:translate-x-1"
                  aria-hidden="true"
                />
              </Button>
              <Button
                href={`https://wa.me/${site.whatsapp.replace(/[^0-9]/g, "")}`}
                variant="outline-light"
                size="lg"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                Konsultasi WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
