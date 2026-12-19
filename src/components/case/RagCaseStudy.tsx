import CaseShell, { CaseHeaderInk, HeroDiagram } from "./CaseShell";
import { Section, HeroMetric, CaseLinksSection } from "./primitives";
import { ragStudy } from "../../data/caseStudies";

export default function RagCaseStudy() {
  const study = ragStudy;

  return (
    <CaseShell
      slug={study.slug}
      hero={
        <section>
          <CaseHeaderInk study={study} />
          <div className="mt-10 grid gap-8 sm:grid-cols-2 md:max-w-lg md:gap-10">
            {study.hero?.headlineMetrics?.map((m) => (
              <HeroMetric key={m.key} metric={m} light />
            ))}
          </div>
          <HeroDiagram study={study} />
        </section>
      }
      sections={
        <>
          <Section
            key="01"
            section={study.sections[0]}
            layout={{ indexInline: true, titleClassName: "text-2xl md:text-3xl" }}
          />

          <Section key="02" section={study.sections[1]} studySlug={study.slug} />

          {/* 03 PHASE A: chevron flow band */}
          <Section key="03" section={study.sections[2]} studySlug={study.slug} />

          {/* 04 PHASE B: chevron flow band */}
          <Section key="04" section={study.sections[3]} studySlug={study.slug} />

          <Section key="05" section={study.sections[4]} studySlug={study.slug} />

          {/* 06 THE DETERMINISM: = motif rows */}
          <Section key="06" section={study.sections[5]} studySlug={study.slug} />

          <Section key="07" section={study.sections[6]} studySlug={study.slug} />

          {/* 08 FAILURE MODES: matrix */}
          <Section key="08" section={study.sections[7]} studySlug={study.slug} />

          {/* 09 LINKS: pending placeholders driven by links.live/github nulls */}
          <CaseLinksSection key="09" section={study.sections[8]} links={study.links} />
        </>
      }
    />
  );
}
