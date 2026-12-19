import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { HERO_FEATURED_IDS, PROJECTS } from "../data/site";
import type { ProjectEntry } from "../data/site";
import { EASE_EXPO } from "./Reveal";

const AUTO_ADVANCE_MS = 7500;

// Slide-specific focal point tuning so hero photography frames cleanly while
// foreground editorial serif copy sits over the darker left studio vignette.
const SLIDE_OBJECT_POSITION: Record<string, string> = {
  awun: "object-top",
  nuesa: "object-left-top",
  "queen-brique": "object-right-top",
  "elegant-radiance-luxe": "object-[72%_center]",
};

export default function Hero() {
  const reduce = useReducedMotion();
  const slides = useMemo(
    () =>
      HERO_FEATURED_IDS.map((id) => PROJECTS.find((p) => p.id === id)).filter(
        (p): p is ProjectEntry => Boolean(p && p.visual)
      ),
    []
  );

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = slides.length;
  const active = slides[index];
  const nextIndex = (index + 1) % total;
  const nextSlide = slides[nextIndex];

  const goNext = useCallback(() => {
    setIndex((curr) => (curr + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setIndex((curr) => (curr - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (reduce || paused || total <= 1) return;
    const timer = window.setTimeout(goNext, AUTO_ADVANCE_MS);
    return () => window.clearTimeout(timer);
  }, [index, paused, reduce, total, goNext]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrev();
    }
  };

  if (!active) return null;

  const isCaseStudy = active.href.startsWith("/");
  const ctaLabel = isCaseStudy ? "Explore case study" : "Visit live site";
  const pad = (n: number) => String(n + 1).padStart(2, "0");

  return (
    <section
      id="hero"
      data-surface="dark"
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured projects"
      tabIndex={0}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="hero-min relative flex flex-col justify-end overflow-hidden bg-obsidian text-white focus:outline-none"
    >
      {/* Full-bleed dark/editorial photography & product visual stack */}
      <div className="absolute inset-0 z-0">
        {slides.map((slide, i) => {
          const isCurrent = i === index;
          const posClass = SLIDE_OBJECT_POSITION[slide.id] ?? "object-center";
          return (
            <motion.div
              key={slide.id}
              aria-hidden={!isCurrent}
              initial={false}
              animate={{
                opacity: isCurrent ? 1 : 0,
                scale: reduce ? 1 : isCurrent ? 1 : 1.04,
              }}
              transition={{
                opacity: { duration: reduce ? 0.25 : 0.8, ease: EASE_EXPO },
                scale: { duration: reduce ? 0 : 1.25, ease: EASE_EXPO },
              }}
              className="absolute inset-0"
              style={{ pointerEvents: "none" }}
            >
              <img
                src={slide.visual!.src}
                alt={isCurrent ? slide.visual!.alt : ""}
                loading={i === 0 ? "eager" : "lazy"}
                decoding={i === 0 ? "sync" : "async"}
                fetchPriority={i === 0 ? "high" : "auto"}
                className={`h-full w-full object-cover ${posClass}`}
              />
            </motion.div>
          );
        })}

        {/* Directional dark studio shelf & vignette — crisp contrast without washing out dark UI */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#060608] via-[#060608]/55 to-[#060608]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#060608]/92 via-[#060608]/45 to-transparent"
        />
      </div>

      {/* Foreground editorial stage */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-col gap-8 px-5 pb-[clamp(36px,6vh,68px)] pt-28 md:flex-row md:items-end md:justify-between md:px-10">
        <div className="max-w-[42rem]">
          <div className="flex items-center gap-3 text-sm text-white/70">
            <span className="tabular-nums font-medium text-white">
              {pad(index)}
              <span className="text-white/40"> / {pad(total - 1)}</span>
            </span>
            <span aria-hidden="true" className="h-px w-6 bg-white/25" />
            <span>{active.heroFeatured?.label}</span>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active.id}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14 }}
              animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{ duration: reduce ? 0.2 : 0.45, ease: EASE_EXPO }}
            >
              <h1 className="mt-4 font-serif text-[clamp(2.85rem,6.4vw,5.5rem)] font-normal leading-[1.06] tracking-[-0.025em] text-white text-balance">
                {active.title}
              </h1>
              <p className="mt-4 max-w-[46ch] text-base leading-[1.6] text-white/78 text-pretty md:text-lg">
                {active.heroFeatured?.tagline ?? active.line}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {/* Button-in-Button trailing icon pill */}
            <a
              href={active.href}
              target={isCaseStudy ? undefined : "_blank"}
              rel={isCaseStudy ? undefined : "noopener noreferrer"}
              className="group pressable inline-flex h-12 items-center gap-4 rounded-full bg-white pl-6 pr-2 text-sm font-medium text-ink transition-colors duration-200 hover:bg-white/92"
            >
              <span>{ctaLabel}</span>
              <span
                aria-hidden="true"
                className="grid h-8 w-8 place-items-center rounded-full bg-accent text-white transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-y-px group-hover:translate-x-0.5"
              >
                {isCaseStudy ? "→" : "↗"}
              </span>
            </a>

            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous featured project"
              className="pressable grid h-12 w-12 place-items-center rounded-full border border-white/15 bg-white/[0.06] text-white backdrop-blur-md transition-colors hover:border-white/35 hover:bg-white/12"
            >
              ←
            </button>

            <div className="ml-1 flex items-center gap-2" aria-label="Slide selector">
              {slides.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`Show slide ${i + 1}: ${s.title}`}
                  aria-current={i === index ? "true" : undefined}
                  onClick={() => setIndex(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === index
                      ? "w-7 bg-accent-bright"
                      : "w-1.5 bg-white/30 hover:bg-white/65"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Double-Bezel machined View Next preview card */}
        {nextSlide && (
          <button
            type="button"
            onClick={goNext}
            aria-label={`View next project: ${nextSlide.title}`}
            className="group pressable bezel-dark w-full shrink-0 text-left backdrop-blur-xl transition-colors duration-300 hover:border-white/25 md:w-[300px]"
          >
            <div className="bezel-dark-core relative flex items-center gap-3.5 p-2.5 md:flex-col md:items-stretch md:gap-0 md:p-0">
              <div className="h-16 w-24 shrink-0 overflow-hidden rounded-[8px] bg-obsidian md:h-auto md:w-full md:rounded-none md:aspect-[16/10]">
                <img
                  src={nextSlide.visual!.src}
                  alt=""
                  aria-hidden="true"
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                />
              </div>

              <div className="flex min-w-0 flex-1 items-center justify-between gap-3 md:px-4 md:py-3.5">
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-white/55">Next project</p>
                  <p className="mt-0.5 truncate font-serif text-base text-white md:text-lg">
                    {nextSlide.title}
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/10 text-xs text-white transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5"
                >
                  →
                </span>
              </div>

              {/* Neutral progress track with brand accent fill */}
              {!reduce && (
                <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[2px] bg-white/12">
                  <motion.div
                    key={`${index}-${paused ? "p" : "r"}`}
                    className="h-full origin-left bg-accent-bright"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: paused ? 0 : 1 }}
                    transition={{
                      duration: paused ? 0.15 : AUTO_ADVANCE_MS / 1000,
                      ease: "linear",
                    }}
                  />
                </div>
              )}
            </div>
          </button>
        )}
      </div>
    </section>
  );
}
