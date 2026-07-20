import { Compass, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="relative isolate grid min-h-svh place-items-center overflow-hidden bg-primary-950 px-6">
      <div
        aria-hidden="true"
        className="absolute -top-32 right-[-10%] size-[480px] rounded-full bg-primary-700/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-[-20%] left-[-8%] size-[420px] rounded-full bg-gold-500/15 blur-3xl"
      />
      <div className="text-center">
        <span className="mx-auto grid size-20 animate-float place-items-center rounded-3xl bg-gold-400 text-primary-950 shadow-gold">
          <Compass className="size-9" aria-hidden="true" />
        </span>
        <p className="mt-8 text-7xl font-extrabold tracking-tight text-white">404</p>
        <h1 className="heading-3 mt-4 text-white">
          Halaman yang Anda Cari Sedang Tidak di Kelas
        </h1>
        <p className="mx-auto mt-4 max-w-md text-primary-100/75">
          Mungkin tautannya berubah atau sudah tidak tersedia. Mari kembali ke
          beranda dan mulai menjelajah dari sana.
        </p>
        <Button href="/" variant="gold" size="lg" className="mt-9">
          <Home className="size-4" aria-hidden="true" />
          Kembali ke Beranda
        </Button>
      </div>
    </section>
  );
}
