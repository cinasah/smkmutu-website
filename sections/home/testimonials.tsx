import { TestimonialCard } from "@/components/shared/cards";
import { Carousel } from "@/components/shared/carousel";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { testimonials } from "@/lib/data/people";

export function TestimonialsSection() {
  return (
    <section className="section-pad bg-white">
      <div className="container-site">
        <SectionHeading
          eyebrow="Testimoni"
          title="Cerita dari Keluarga Besar SMK Mutu"
          description="Kepercayaan orang tua dan kebanggaan alumni adalah ukuran keberhasilan kami yang sesungguhnya."
        />
        <Reveal className="mt-14">
          <Carousel
            label="Testimoni orang tua dan alumni"
            slideClassName="basis-full md:basis-1/2 xl:basis-1/3"
            autoplay
          >
            {testimonials.map((t) => (
              <TestimonialCard key={t.name} testimonial={t} />
            ))}
          </Carousel>
        </Reveal>
      </div>
    </section>
  );
}
