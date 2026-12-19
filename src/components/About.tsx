import Reveal from "./Reveal";
import { ABOUT_STATEMENT, CREDENTIALS } from "../data/site";

// Dark editorial positioning band. Leads straight into the statement; the
// name already lives in the hero above.
export default function About() {
  return (
    <section
      id="about"
      data-surface="dark"
      className="bg-obsidian py-28 text-white md:py-40"
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 md:px-10">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-9 lg:col-start-1">
            <Reveal>
              <h2 className="font-serif text-[clamp(2rem,4.2vw,3.75rem)] font-normal leading-[1.14] tracking-[-0.02em] text-white text-pretty">
                {ABOUT_STATEMENT[0]}
              </h2>
              <p className="mt-7 max-w-[58ch] text-base leading-[1.7] text-white/70 text-pretty md:text-lg">
                {ABOUT_STATEMENT[1]}
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.08} className="lg:col-span-12">
            <dl className="divide-y divide-white/10 border-y border-white/10">
              {CREDENTIALS.map((item) => (
                <div
                  key={item.label}
                  className="grid gap-1.5 py-5 sm:grid-cols-[12rem_1fr] sm:items-baseline sm:gap-8"
                >
                  <dt className="text-sm text-white/50">{item.label}</dt>
                  <dd className="text-[0.9375rem] font-medium text-white/90">{item.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
