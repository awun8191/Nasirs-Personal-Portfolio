import { useRef } from "react";
import Reveal from "./Reveal";
import { SKILL_CLUSTERS } from "../data/site";
import type { SkillCluster } from "../data/site";

function ClusterRow({ cluster }: { cluster: SkillCluster }) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollBy = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({
      left: direction * 380,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  };

  return (
    <div className="border-t border-white/10 pt-10">
      <div className="flex items-center justify-between gap-4">
        <h3 className="font-serif text-[1.85rem] font-normal leading-tight tracking-[-0.02em] text-white md:text-[2.35rem]">
          {cluster.title}
        </h3>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollBy(-1)}
            aria-label={`Scroll ${cluster.title} left`}
            className="pressable grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-transparent text-sm text-white/80 transition-colors hover:border-white/35 hover:text-white"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => scrollBy(1)}
            aria-label={`Scroll ${cluster.title} right`}
            className="pressable grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-transparent text-sm text-white/80 transition-colors hover:border-white/35 hover:text-white"
          >
            →
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2"
      >
        {cluster.items.map((item) => (
          <article
            key={item.name}
            className="flex min-h-[260px] w-[320px] shrink-0 snap-start flex-col justify-between rounded-xl border border-white/10 bg-[#111216] p-8 transition-colors duration-200 hover:border-white/25 sm:min-h-[280px] sm:w-[360px] md:p-9 lg:w-[390px]"
          >
            {item.logo ? (
              <img
                src={item.logo}
                alt={item.name}
                loading="lazy"
                decoding="async"
                className="h-12 w-12 object-contain"
              />
            ) : (
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-full bg-accent-bright"
              />
            )}

            <div className="mt-10">
              <h4 className="font-serif text-[1.75rem] font-normal leading-[1.1] tracking-[-0.02em] text-white md:text-[2rem]">
                {item.name}
              </h4>
              <p className="mt-3 text-[0.96875rem] leading-[1.65] text-white/70 text-pretty">
                {item.note}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

// Skill clusters: each discipline renders as its own horizontally scrollable
// row of plain, flat cards.
export default function Skills() {
  return (
    <section
      id="skills"
      data-surface="dark"
      className="bg-obsidian py-28 text-white md:py-40"
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 md:px-10">
        <Reveal variant="fade">
          <h2 className="font-serif text-[clamp(2.4rem,5vw,4.25rem)] font-normal leading-[1.06] tracking-[-0.025em] text-white text-balance">
            Skills and tools
          </h2>
          <p className="mt-3 max-w-[48ch] text-base text-white/60">
            The languages, cloud platforms, and AI stack behind every project above.
          </p>
        </Reveal>

        <div className="mt-16 flex flex-col gap-16 md:mt-20 md:gap-24">
          {SKILL_CLUSTERS.map((cluster) => (
            <ClusterRow key={cluster.title} cluster={cluster} />
          ))}
        </div>
      </div>
    </section>
  );
}
