import CaseShell, { CaseHeaderInk, HeroDiagram } from "./CaseShell";
import { Section, HeroMetric } from "./primitives";
import { soilingStudy } from "../../data/caseStudies";

const GALLERY = [
  {
    src: "/projects/soiling-schematic.jpg",
    alt: "Circuit schematic of the soiling detection prototype",
    caption: "Circuit schematic",
  },
  {
    src: "/projects/soiling-breadboard.jpg",
    alt: "Breadboard view of the sensor and control electronics",
    caption: "Breadboard view",
  },
  {
    src: "/projects/soiling-prototype.jpg",
    alt: "Assembled prototype on the acrylic chassis with cleaning carriage",
    caption: "Assembled prototype",
  },
];

export default function SoilingCaseStudy() {
  const study = soilingStudy;
  const paper = study.links.paper;

  return (
    <CaseShell
      slug={study.slug}
      hero={
        <section>
          <CaseHeaderInk study={study} />
          <div className="mt-10 grid gap-8 sm:grid-cols-2 md:max-w-lg md:gap-10">
            {study.hero?.headlineMetrics?.map((m) => (
              <HeroMetric key={m.key} metric={m} light accent />
            ))}
          </div>
          <HeroDiagram study={study} />
        </section>
      }
      sections={
        <>
          {study.sections.slice(0, 5).map((section) => (
            <Section key={section.index} section={section} layout={{ trace: true }} studySlug={study.slug} />
          ))}

          {/* 06 THE LIMITS: instrument-panel honest margins */}
          <Section key="06" section={study.sections[5]} layout={{ trace: true }} studySlug={study.slug} />

          {/* 07 THE PAPER + hardware gallery */}
          <section id="section-07">
            <div className="border-t border-hairline pt-6">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">07</p>
              <h2 className="mt-3 font-sans text-2xl font-bold leading-tight tracking-[-0.01em] text-ink md:text-3xl">
                The Paper
              </h2>
              <div aria-hidden className="case-signal-trace mt-5 w-full" />
              <p className="mt-6 max-w-[68ch] font-sans text-[1.0625rem] leading-[1.6] text-ink-soft">
                {study.sections[6].body}
              </p>
              <div className="mt-8">
                {paper ? (
                  <a
                    href={paper}
                    target="_blank"
                    rel="noreferrer"
                    className="relative inline-flex items-center gap-2 py-2 font-mono text-xs uppercase tracking-[0.14em] text-case-accent-deep link-underline after:absolute after:inset-x-0 after:-inset-y-[10px] after:content-['']"
                  >
                    Read the Paper →
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 py-2 font-mono text-xs uppercase tracking-[0.14em] text-muted">
                    Academic Report Available Upon Request
                  </span>
                )}
              </div>
            </div>
          </section>

          {/* Hardware gallery: real repo photos in Double-Bezel frames */}
          <section>
            <div className="border-t border-hairline pt-8">
              <h2 className="font-serif text-2xl font-normal leading-tight tracking-[-0.015em] text-ink md:text-3xl">
                The Build
              </h2>
              <div className="mt-6 grid gap-6 md:grid-cols-3">
                {GALLERY.map((img) => (
                  <figure key={img.src}>
                    <div className="bezel-light">
                      <div className="bezel-light-core">
                        <img
                          src={img.src}
                          alt={img.alt}
                          loading="lazy"
                          className="aspect-[4/3] w-full object-cover"
                        />
                      </div>
                    </div>
                    <figcaption className="mt-3 text-xs font-medium text-muted">
                      {img.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        </>
      }
    />
  );
}
