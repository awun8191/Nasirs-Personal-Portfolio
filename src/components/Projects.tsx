import { useState } from "react";
import Reveal from "./Reveal";
import { PROJECT_FILTERS, PROJECTS } from "../data/site";
import type { ProjectCategory, ProjectEntry } from "../data/site";

// Stark museum-white gallery interlude. Breaks identical-card monotony with a
// full-width Double-Bezel flagship spread (Vigil), a 3-phone Flutter studio
// showcase (Engineering Hub), an architecture schematic plate (RAG), and a
// staggered 2-column editorial gallery with minimal, calm typography.

const DISPLAY_ORDER = [
  "vens",
  "vigil",
  "engineering-hub",
  "awun",
  "elegant-radiance-luxe",
  "rag",
  "soiling-detection",
  "traks",
  "nuesa",
  "queen-brique",
  "nuesa-website",
] as const;

type FilterValue = "ALL" | ProjectCategory;

const FILTER_LABELS: Record<FilterValue, string> = {
  ALL: "All",
  "AI / BACKEND": "AI & Backend",
  WEB: "Web",
  MOBILE: "Mobile",
};

type SecondaryLink = { label: string; href: string };

function getSecondaryLinks(entry: ProjectEntry): SecondaryLink[] {
  const isCaseStudy = entry.href.startsWith("/");
  const links: SecondaryLink[] = [];
  if (isCaseStudy && entry.liveUrl) links.push({ label: "Live site", href: entry.liveUrl });
  if (entry.playStoreUrl) links.push({ label: "Play Store", href: entry.playStoreUrl });
  if (entry.githubUrl) links.push({ label: "GitHub", href: entry.githubUrl });
  return links;
}

// Bespoke 3-phone fanned studio composition using Engineering Hub's real Flutter screens.
function EngineeringHubVisual() {
  return (
    <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-[#0c1210] px-6 pt-8">
      <div className="relative flex items-end justify-center gap-3 md:gap-4">
        <div className="w-[26%] -rotate-3 translate-y-4 overflow-hidden rounded-t-[14px] border border-white/15 bg-white shadow-2xl transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-y-0.5 group-hover:-rotate-6">
          <img
            src="/projects/2.png"
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="w-full object-cover object-top"
          />
        </div>
        <div className="z-10 w-[31%] translate-y-1 overflow-hidden rounded-t-[16px] border border-white/20 bg-white shadow-2xl transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-y-2">
          <img
            src="/projects/1.png"
            alt="Engineering Hub Flutter Android app home and course mastery screen"
            loading="lazy"
            decoding="async"
            className="w-full object-cover object-top"
          />
        </div>
        <div className="w-[26%] rotate-3 translate-y-4 overflow-hidden rounded-t-[14px] border border-white/15 bg-white shadow-2xl transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-y-0.5 group-hover:rotate-6">
          <img
            src="/projects/3.png"
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="w-full object-cover object-top"
          />
        </div>
      </div>
    </div>
  );
}

// Flagship full-width spread for the lead project so it anchors the top of Selected Projects.
function FlagshipSpread({ entry }: { entry: ProjectEntry }) {
  const isCaseStudy = entry.href.startsWith("/");
  const primaryLabel = isCaseStudy ? "Read case study" : "Visit live site";
  const secondary = getSecondaryLinks(entry);
  const isDarkBrand = entry.id === "vens";

  return (
    <Reveal className="mb-20 md:mb-28">
      <article
        data-project={entry.id}
        className="group grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
      >
        <a
          href={entry.href}
          target={isCaseStudy ? undefined : "_blank"}
          rel={isCaseStudy ? undefined : "noopener noreferrer"}
          aria-label={isCaseStudy ? `Read the ${entry.title} case study` : `Visit ${entry.title}`}
          className="bezel-light block lg:col-span-7"
        >
          <div className="bezel-light-core">
            {entry.visual && (
              <img
                src={entry.visual.src}
                alt={entry.visual.alt}
                loading="lazy"
                decoding="async"
                className={`gallery-card-media aspect-[16/10] w-full ${
                  isDarkBrand
                    ? "bg-black object-contain p-4 md:p-6"
                    : entry.visual.contain
                    ? "bg-white object-contain p-5 md:p-7"
                    : "object-cover object-top"
                }`}
              />
            )}
          </div>
        </a>

        <div className="lg:col-span-5">
          <p className="text-sm font-medium text-accent-deep">{entry.fact}</p>
          <h3 className="mt-2 font-serif text-[clamp(2.25rem,3.6vw,3.25rem)] font-normal leading-[1.08] tracking-[-0.02em] text-ink text-balance">
            {entry.title}
          </h3>
          <p className="mt-4 max-w-[44ch] text-base leading-[1.65] text-ink-soft text-pretty">
            {entry.line}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <a
              href={entry.href}
              target={isCaseStudy ? undefined : "_blank"}
              rel={isCaseStudy ? undefined : "noopener noreferrer"}
              className="group/cta pressable inline-flex h-12 items-center gap-4 rounded-full bg-ink pl-6 pr-2 text-sm font-medium text-white transition-colors hover:bg-ink/90"
            >
              <span>{primaryLabel}</span>
              <span
                aria-hidden="true"
                className="grid h-8 w-8 place-items-center rounded-full bg-accent text-white transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover/cta:translate-x-0.5"
              >
                {isCaseStudy ? "→" : "↗"}
              </span>
            </a>

            {secondary.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline inline-flex min-h-11 items-center text-sm font-medium text-ink-soft hover:text-ink"
              >
                {link.label} ↗
              </a>
            ))}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function GalleryCard({
  entry,
  staggered,
  delay,
}: {
  entry: ProjectEntry;
  staggered: boolean;
  delay: number;
}) {
  const isCaseStudy = entry.href.startsWith("/");
  const primaryLabel = isCaseStudy ? "Read case study" : "Visit live site";
  const mediaHref = isCaseStudy ? entry.href : entry.liveUrl ?? entry.href;
  const secondary = getSecondaryLinks(entry);

  return (
    <Reveal
      variant="rise"
      delay={delay}
      className={staggered ? "md:mt-20" : undefined}
    >
      <article data-project={entry.id} className="group flex flex-col">
        <a
          href={mediaHref}
          target={isCaseStudy ? undefined : "_blank"}
          rel={isCaseStudy ? undefined : "noopener noreferrer"}
          aria-label={`Open ${entry.title}`}
          className="bezel-light block"
        >
          <div className="bezel-light-core">
            {entry.id === "engineering-hub" ? (
              <EngineeringHubVisual />
            ) : (
              entry.visual && (
                <img
                  src={entry.visual.src}
                  alt={entry.visual.alt}
                  loading="lazy"
                  decoding="async"
                  className={`gallery-card-media aspect-[16/10] w-full ${
                    entry.id === "vens"
                      ? "bg-black object-contain p-4 md:p-6"
                      : entry.visual.contain
                      ? "bg-white object-contain p-5 md:p-7"
                      : "object-cover object-top"
                  }`}
                />
              )
            )}
          </div>
        </a>

        <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="font-serif text-[clamp(1.65rem,2.4vw,2.15rem)] font-normal leading-[1.12] tracking-[-0.02em] text-ink">
            <a
              href={entry.href}
              target={isCaseStudy ? undefined : "_blank"}
              rel={isCaseStudy ? undefined : "noopener noreferrer"}
              className="transition-colors hover:text-accent-deep"
            >
              {entry.title}
            </a>
          </h3>
          <span className="text-xs font-medium text-accent-deep">
            {entry.fact.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase()).replace("Pdfs", "PDFs").replace("Ai", "AI")}
          </span>
        </div>

        <p className="mt-2.5 max-w-[54ch] text-[0.95rem] leading-[1.62] text-ink-soft text-pretty">
          {entry.line}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1">
          <a
            href={entry.href}
            target={isCaseStudy ? undefined : "_blank"}
            rel={isCaseStudy ? undefined : "noopener noreferrer"}
            className="group/link inline-flex min-h-11 items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-accent-deep"
          >
            <span className="link-underline">{primaryLabel}</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover/link:translate-x-1"
            >
              {isCaseStudy ? "→" : "↗"}
            </span>
          </a>

          {secondary.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center text-sm text-muted transition-colors hover:text-ink"
            >
              {link.label} ↗
            </a>
          ))}
        </div>
      </article>
    </Reveal>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<FilterValue>("ALL");

  const ordered = DISPLAY_ORDER.map((id) =>
    PROJECTS.find((project) => project.id === id)
  ).filter((p): p is ProjectEntry => Boolean(p));

  const visible =
    filter === "ALL"
      ? ordered
      : ordered.filter((p) => p.categories.includes(filter));

  const flagship = visible.find((p) => p.id === "vens") ?? visible.find((p) => p.id === "vigil") ?? null;
  const gridItems = flagship ? visible.filter((p) => p.id !== flagship.id) : visible;

  return (
    <section
      id="projects"
      data-surface="light"
      className="bg-canvas pt-28 text-ink md:pt-36"
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 md:px-10">
        <Reveal variant="fade">
          <div className="flex flex-col gap-8 border-b border-hairline pb-10 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="font-serif text-[clamp(2.4rem,5vw,4.25rem)] font-normal leading-[1.06] tracking-[-0.025em] text-ink text-balance">
                Selected projects
              </h2>
              <p className="mt-3 max-w-[48ch] text-base text-ink-soft">
                Eleven shipped builds spanning campus marketplaces, self-hosted AI runtimes, community safety, embedded ML, edtech platforms, and hybrid cloud commerce.
              </p>
            </div>

            <div
              className="inline-flex flex-wrap items-center gap-1 self-start rounded-full bg-[#f1f3f6] p-1 lg:self-end"
              role="group"
              aria-label="Filter projects by discipline"
            >
              {PROJECT_FILTERS.map((cat) => {
                const selected = filter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setFilter(cat)}
                    className={`pressable rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-200 ${
                      selected
                        ? "bg-ink text-white"
                        : "text-ink-soft hover:text-ink"
                    }`}
                  >
                    {FILTER_LABELS[cat]}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="mt-14 md:mt-20">
          {flagship && <FlagshipSpread entry={flagship} />}

          <div className="grid grid-cols-1 items-start gap-x-12 gap-y-20 md:grid-cols-2 lg:gap-x-16 lg:gap-y-24">
            {gridItems.map((entry, idx) => (
              <GalleryCard
                key={entry.id}
                entry={entry}
                staggered={gridItems.length >= 2 && idx % 2 === 1}
                delay={0.04 * (idx % 2)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Committed deep-blue full-bleed bridge before returning to dark obsidian */}
      <div className="mt-28 bg-accent-deep text-white md:mt-36">
        <div className="mx-auto flex w-full max-w-[1360px] flex-col gap-8 px-5 py-16 md:flex-row md:items-end md:justify-between md:px-10 md:py-20">
          <div>
            <h2 className="max-w-[20ch] font-serif text-[clamp(2rem,3.8vw,3.25rem)] font-normal leading-[1.08] tracking-[-0.02em] text-white text-balance">
              More code and experiments live on GitHub.
            </h2>
            <p className="mt-3 text-sm text-white/80">
              Open-source tools, backend services, and current work in progress.
            </p>
          </div>

          <a
            href="https://github.com/awun8191"
            target="_blank"
            rel="noopener noreferrer"
            className="group/repo pressable inline-flex h-12 shrink-0 items-center gap-4 self-start rounded-full bg-white pl-6 pr-2 text-sm font-medium text-ink transition-colors hover:bg-white/92 md:self-auto"
          >
            <span>Explore GitHub</span>
            <span
              aria-hidden="true"
              className="grid h-8 w-8 place-items-center rounded-full bg-accent-deep text-white transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover/repo:-translate-y-px group-hover/repo:translate-x-0.5"
            >
              ↗
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
