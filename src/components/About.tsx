import Reveal from "./Reveal";
import { ABOUT_STATEMENT, CREDENTIALS } from "../data/site";

// Asymmetric dark editorial positioning band. Zero uppercase eyebrow scaffold:
// opens directly with Dauda Nasir's identity paired with a sculptural serif statement.
export default function About() {
  return (
    <section
      id="about"
      data-surface="dark"
      className="bg-obsidian py-28 text-white md:py-40"
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 md:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          <Reveal variant="fade" className="lg:col-span-4">
            <p className="text-base font-medium text-white">Dauda Nasir</p>
            <p className="mt-1.5 text-sm leading-relaxed text-white/55">
              Electrical &amp; Electronics Engineering
              <br />
              Afe Babalola University (ABUAD)
            </p>
          </Reveal>

          <div className="lg:col-span-8">
            <Reveal>
              <h2 className="font-serif text-[clamp(2rem,3.8vw,3.4rem)] font-normal leading-[1.15] tracking-[-0.02em] text-white text-pretty">
                {ABOUT_STATEMENT[0]}
              </h2>
              <p className="mt-6 max-w-[56ch] text-base leading-[1.7] text-white/70 text-pretty md:text-lg">
                {ABOUT_STATEMENT[1]}
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <dl className="mt-14 divide-y divide-white/10 border-y border-white/10">
                {CREDENTIALS.map((item) => (
                  <div
                    key={item.label}
                    className="grid gap-1.5 py-5 sm:grid-cols-[10rem_1fr] sm:items-baseline sm:gap-8"
                  >
                    <dt className="text-sm text-white/50">{item.label}</dt>
                    <dd className="text-[0.9375rem] font-medium text-white/90">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
