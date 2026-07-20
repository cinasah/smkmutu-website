import { ArrowRight } from "lucide-react";
import { FacilityCard } from "@/components/shared/cards";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal, Stagger, StaggerItem } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { facilities } from "@/lib/data/facilities";

export function FacilitiesSection() {
  return (
    <section className="section-pad bg-white">
      <div className="container-site">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            align="left"
            eyebrow="Fasilitas Kampus"
            title="Kampus Hijau 12 Hektar yang Dirancang untuk Bertumbuh"
            description="Setiap sudut kampus adalah ruang belajar — dari laboratorium berstandar universitas hingga asrama yang terasa seperti rumah."
          />
          <Reveal delay={0.15}>
            <Button href="/facilities" variant="outline">
              Semua Fasilitas
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </Reveal>
        </div>
        <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {facilities.slice(0, 6).map((facility) => (
            <StaggerItem key={facility.title}>
              <FacilityCard facility={facility} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
