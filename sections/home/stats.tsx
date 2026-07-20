import { Counter } from "@/components/shared/counter";
import { Stagger, StaggerItem } from "@/components/shared/reveal";
import { getIcon } from "@/lib/icon-map";
import { stats } from "@/lib/data/home";

export function StatsSection() {
  return (
    <section aria-label="Statistik sekolah" className="relative -mt-1 bg-primary-950 pb-20">
      <div className="container-site">
        <Stagger className="glass-dark grid grid-cols-2 gap-px overflow-hidden rounded-4xl lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = getIcon(stat.icon);
            return (
              <StaggerItem
                key={stat.label}
                className="flex flex-col items-center gap-3 p-8 text-center sm:p-10"
              >
                <span className="grid size-12 place-items-center rounded-2xl bg-gold-400/15 text-gold-400">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <p className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="text-[13px] font-medium text-primary-100/70">
                  {stat.label}
                </p>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
