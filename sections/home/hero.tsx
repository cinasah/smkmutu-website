"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { useRef } from "react";
import { PlaceholderImage } from "@/components/shared/placeholder-image";
import { Button } from "@/components/ui/button";
import { getIcon } from "@/lib/icon-map";
import { heroFloatingCards, heroImage } from "@/lib/data/home";
import { site } from "@/lib/site";

const ease = [0.21, 0.65, 0.36, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      aria-label="Sambutan utama"
      className="relative isolate flex min-h-svh items-center overflow-hidden bg-primary-950"
    >
      {/* Cinematic background with parallax */}
      <motion.div
        aria-hidden="true"
        style={reduced ? undefined : { y: bgY }}
        className="absolute inset-0 -z-10 scale-110"
      >
        <PlaceholderImage spec={heroImage} hideLabel className="opacity-70" />
      </motion.div>

      {/* Premium gradient veil */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-r from-primary-950/95 via-primary-950/70 to-primary-900/30"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-t from-primary-950 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute -top-24 right-[-8%] -z-10 size-[560px] rounded-full bg-gold-400/10 blur-3xl"
      />

      <motion.div
        style={reduced ? undefined : { opacity: fade }}
        className="container-site grid items-center gap-16 pt-40 pb-28 lg:grid-cols-[1.15fr_0.85fr] lg:pb-20"
      >
        {/* Copy */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease }}
            className="glass-dark inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold text-gold-300"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-gold-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-gold-400" />
            </span>
            PPDB 2026/2027 Gelombang 2 Telah Dibuka
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.22, ease }}
            className="heading-display mt-7 text-white"
          >
            Religius, Unggul,
            <span className="relative mt-1 block text-gold-400">
              dan Terampil.
              <svg
                aria-hidden="true"
                viewBox="0 0 320 12"
                className="absolute -bottom-2 left-0 w-56 text-gold-400/60 sm:w-72"
                fill="none"
              >
                <path
                  d="M3 9c60-6 200-8 314-3"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.34, ease }}
            className="body-lg mt-7 max-w-xl text-primary-100/85"
          >
            Sekolah menengah kejuruan Islami di Gondanglegi, Kabupaten Malang,
            yang memadukan pendidikan karakter, kompetensi keahlian
            bersertifikat, dan jiwa wirausaha — menyiapkan lulusan yang siap
            kerja, siap kuliah, dan siap berwirausaha.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.46, ease }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Button href="/admissions" variant="gold" size="lg">
              Daftar Sekarang
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover/btn:translate-x-1"
                aria-hidden="true"
              />
            </Button>
            <Button href="/about" variant="outline-light" size="lg">
              <Play className="size-4 fill-current" aria-hidden="true" />
              Kenali SMK Mutu
            </Button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="mt-10 text-[13px] font-medium text-primary-100/60"
          >
            {site.accreditation} · Kemitraan universitas di 5 benua
          </motion.p>
        </div>

        {/* Floating glass cards */}
        <div className="relative hidden lg:block" aria-hidden="true">
          <div className="relative mx-auto aspect-4/5 max-w-sm">
            {heroFloatingCards.map((card, i) => {
              const Icon = getIcon(card.icon);
              const positions = [
                "top-6 right-0",
                "top-1/2 -left-10 -translate-y-1/2",
                "bottom-6 right-6",
              ];
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 40, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.9, delay: 0.5 + i * 0.18, ease }}
                  className={`absolute ${positions[i]}`}
                >
                  <div
                    className="glass-dark flex items-center gap-4 rounded-2xl p-5 shadow-lift"
                    style={{
                      animation: `float ${6 + i * 1.4}s ease-in-out ${i * 0.8}s infinite`,
                    }}
                  >
                    <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-gold-400 text-primary-950 shadow-gold">
                      <Icon className="size-5" />
                    </span>
                    <span>
                      <span className="block text-[15px] font-bold text-white">
                        {card.title}
                      </span>
                      <span className="block text-xs font-medium text-primary-100/70">
                        {card.subtitle}
                      </span>
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* Animated scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        aria-hidden="true"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
      >
        <span className="text-[11px] font-semibold tracking-[0.2em] text-white/50 uppercase">
          Gulir
        </span>
        <span className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-white/30 p-1.5">
          <span className="size-1.5 animate-scroll-dot rounded-full bg-gold-400" />
        </span>
      </motion.div>
    </section>
  );
}
