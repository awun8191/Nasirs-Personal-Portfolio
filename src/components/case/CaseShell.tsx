import { useEffect, useState } from "react";
import Nav from "../Nav";
import Closing from "../Closing";
import Reveal from "../Reveal";
import { CASE_STUDIES } from "../../data/caseStudies";
import type { CaseStudy, CaseLinks as CaseLinksType } from "../../data/caseStudies";
import { DiagramSlot, resolveDiagram } from "./primitives";

const DEFAULT_TITLE = "Dauda Nasir - Full Stack Software Developer";
const DEFAULT_DESC =
  "Dauda Nasir is an Electrical and Electronics Engineer and full-stack software developer from ABUAD. Bridging low-level hardware and telemetry with scalable backends and modern AI systems.";
const DEFAULT_CANONICAL = "https://raregazzetto.me/";

function findChapterEl(index: string): HTMLElement | null {
  return (
    document.getElementById(`section-${index}`) ??
    document.getElementById(`ch-${index.replace("CH. ", "0")}`)
  );
}

function BackLink({ dark = false }: { dark?: boolean }) {
  return (
    <a
      href="/#projects"
      aria-label="Back to selected systems"
      className={`pressable inline-flex min-h-10 items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
        dark
          ? "border-white/15 bg-white/[0.05] text-white/80 hover:border-white/35 hover:text-white"
          : "border-black/10 bg-[#f4f5f7] text-ink-soft hover:border-black/25 hover:text-ink"
      }`}
    >
      <span aria-hidden="true">←</span>
      <span>All projects</span>
    </a>
  );
}

// Clean editorial case study header with no uppercase kicker or slash-meta clutter.
export function CaseHeader({ study }: { study: CaseStudy }) {
  return (
    <div className="flex flex-col gap-5">
      <h1 className="font-serif text-[clamp(2.5rem,5.4vw,4.5rem)] font-normal leading-[1.06] tracking-[-0.025em] text-ink text-balance">
        {study.title}
      </h1>
      <p className="max-w-[60ch] text-base leading-[1.7] text-ink-soft text-pretty md:text-lg">
        {study.description}
      </p>
    </div>
  );
}

export function CaseHeaderInk({ study }: { study: CaseStudy }) {
  return (
    <div className="flex flex-col gap-5">
      <h1 className="font-serif text-[clamp(2.5rem,5.4vw,4.5rem)] font-normal leading-[1.06] tracking-[-0.025em] text-white text-balance">
        {study.title}
      </h1>
      <p className="case-hero-desc max-w-[60ch] text-base leading-[1.7] text-pretty md:text-lg">
        {study.description}
      </p>
    </div>
  );
}

function NextProject({ next }: { next: CaseStudy }) {
  return (
    <a
      href={`/projects/${next.slug}`}
      aria-label={`Read next case study: ${next.title}`}
      className="group pressable flex flex-col justify-between gap-6 border-t border-hairline pt-10 transition-colors sm:flex-row sm:items-end"
    >
      <div>
        <p className="text-sm text-muted">Next case study</p>
        <p className="mt-2 font-serif text-[clamp(2rem,4vw,3.5rem)] font-normal leading-[1.08] tracking-[-0.02em] text-ink transition-colors group-hover:text-case-accent-deep">
          {next.title}
        </p>
      </div>
      <span
        aria-hidden="true"
        className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-ink text-white transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-1 group-hover:bg-case-accent"
      >
        →
      </span>
    </a>
  );
}

const RAIL_LINK_LABELS: { key: keyof CaseLinksType; label: string }[] = [
  { key: "live", label: "Live site" },
  { key: "github", label: "GitHub" },
  { key: "playstore", label: "Play Store" },
  { key: "paper", label: "Paper" },
];

export default function CaseShell({
  slug,
  hero,
  sections,
}: {
  slug: string;
  hero: React.ReactNode;
  sections: React.ReactNode;
}) {
  const study = CASE_STUDIES[slug];
  const next = CASE_STUDIES[study.nextSlug];
  const isInkHero = study.hero?.field === "ink";

  const [activeChapter, setActiveChapter] = useState<string>(
    study.sections[0]?.index ?? ""
  );

  useEffect(() => {
    setActiveChapter(study.sections[0]?.index ?? "");
  }, [slug, study.sections]);

  useEffect(() => {
    document.title = `${study.title} | Dauda Nasir | Case Study`;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute("content", study.description);

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute("href", `https://raregazzetto.me/projects/${study.slug}`);
    }

    return () => {
      document.title = DEFAULT_TITLE;
      if (descMeta) descMeta.setAttribute("content", DEFAULT_DESC);
      if (canonical) canonical.setAttribute("href", DEFAULT_CANONICAL);
    };
  }, [study]);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const els = study.sections
      .map((s) => ({ index: s.index, el: findChapterEl(s.index) }))
      .filter((item): item is { index: string; el: HTMLElement } => Boolean(item.el));

    if (els.length === 0) return;
    const indexById = new Map(els.map((item) => [item.el.id, item.index]));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = indexById.get(entry.target.id);
            if (idx) setActiveChapter(idx);
          }
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 }
    );
    els.forEach((item) => observer.observe(item.el));
    return () => observer.disconnect();
  }, [slug, study.sections]);

  const jumpTo = (index: string) => {
    const el = findChapterEl(index);
    if (!el) return;
    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const top = el.getBoundingClientRect().top + window.scrollY - 100;
    window.scrollTo({ top: Math.max(0, top), behavior: prefersReduced ? "auto" : "smooth" });
    setActiveChapter(index);
  };

  const activeIdxPos = Math.max(
    0,
    study.sections.findIndex((s) => s.index === activeChapter)
  );
  const progressPct =
    study.sections.length > 1
      ? ((activeIdxPos + 1) / study.sections.length) * 100
      : 100;

  const railLinks = RAIL_LINK_LABELS.filter((item) => Boolean(study.links[item.key]));

  return (
    <div className={`${study.accentClass} min-h-screen bg-canvas text-ink`}>
      <Nav />
      <main>
        {/* Full-bleed dark hero for ink-field studies (RAG, Soiling); clean white header for light studies */}
        {isInkHero ? (
          <div
            data-surface="dark"
            className="case-ink-hero pb-20 pt-24 text-white md:pb-28 md:pt-28"
          >
            <div className="mx-auto w-full max-w-[1360px] px-5 md:px-10">
              <BackLink dark />
              <div className="mt-10">{hero}</div>
            </div>
          </div>
        ) : (
          <div data-surface="light" className="bg-canvas pt-24 md:pt-28">
            <div className="mx-auto w-full max-w-[1360px] px-5 md:px-10">
              <BackLink />
              {hero}
            </div>
          </div>
        )}

        {/* Reading body with clean non-redundant sticky left chapter rail */}
        <div data-surface="light" className="bg-canvas pb-24 pt-12 md:pb-32 md:pt-20">
          <div className="mx-auto w-full max-w-[1360px] px-5 md:px-10">
            {/* Mobile horizontal chapter strip */}
            <nav
              aria-label="Case study chapters"
              className="mb-10 flex gap-2 overflow-x-auto pb-2 lg:hidden"
            >
              {study.sections.map((section) => {
                const isActive = activeChapter === section.index;
                return (
                  <button
                    key={section.index}
                    type="button"
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => jumpTo(section.index)}
                    className={`pressable shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      isActive
                        ? "border-case-accent bg-case-accent text-white"
                        : "border-black/10 bg-[#f4f5f7] text-ink-soft"
                    }`}
                  >
                    {section.title}
                  </button>
                );
              })}
            </nav>

            <div className="grid gap-12 lg:grid-cols-[minmax(0,0.26fr)_minmax(0,0.74fr)] lg:items-start lg:gap-16">
              <aside className="hidden lg:sticky lg:top-24 lg:block">
                {/* Neutral reading progress track */}
                <div className="h-[2px] w-full overflow-hidden rounded-full bg-black/10">
                  <div
                    className="h-full bg-case-accent transition-[width] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>

                <nav aria-label="Case study chapters" className="mt-6">
                  <ul className="flex flex-col gap-0.5">
                    {study.sections.map((section) => {
                      const isActive = activeChapter === section.index;
                      return (
                        <li key={section.index}>
                          <button
                            type="button"
                            aria-current={isActive ? "location" : undefined}
                            onClick={() => jumpTo(section.index)}
                            className={`flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left text-[13px] transition-colors ${
                              isActive
                                ? "bg-black/[0.04] font-medium text-ink"
                                : "text-muted hover:bg-black/[0.025] hover:text-ink"
                            }`}
                          >
                            <span
                              aria-hidden="true"
                              className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors ${
                                isActive ? "bg-case-accent" : "bg-black/15"
                              }`}
                            />
                            <span className="truncate">{section.title}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </nav>

                {railLinks.length > 0 && (
                  <div className="mt-7 flex flex-wrap gap-2 border-t border-hairline pt-6">
                    {railLinks.map(({ key, label }) => (
                      <a
                        key={key}
                        href={study.links[key]!}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pressable inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-[#f4f5f7] px-3.5 py-1.5 text-xs font-medium text-ink transition-colors hover:border-black/25"
                      >
                        <span>{label}</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    ))}
                  </div>
                )}
              </aside>

              <div className="min-w-0 flex flex-col gap-16 md:gap-24">
                {sections}
              </div>
            </div>

            <div className="mt-24 md:mt-32">
              <NextProject next={next} />
            </div>
          </div>
        </div>

        <Closing />
      </main>
    </div>
  );
}

export function HeroDiagram({ study }: { study: CaseStudy }) {
  const slot = study.hero?.heroDiagram;
  if (!slot) return null;
  return (
    <Reveal>
      <div className="mt-12">
        <DiagramSlot
          slot={slot}
          ink={study.hero?.field === "ink"}
          src={resolveDiagram(study.slug, slot.id)}
        />
      </div>
    </Reveal>
  );
}
