import { motion, useReducedMotion } from "framer-motion";
import { EASE_EXPO } from "./Reveal";

// Portrait source. Replace public/portrait.jpg to change the hero photo.
const PORTRAIT_SRC = "/portrait.jpg";

// Name poster hero: the name is plain text so it paints instantly as the LCP
// element. The supporting copy, buttons, and portrait settle in around it.
export default function Hero() {
  const reduce = useReducedMotion();

  const enter = (delay: number) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 18 },
    animate: reduce ? { opacity: 1 } : { opacity: 1, y: 0 },
    transition: { duration: reduce ? 0.2 : 0.8, ease: EASE_EXPO, delay: reduce ? 0 : delay },
  });

  return (
    <section
      id="hero"
      data-surface="dark"
      className="hero-min relative flex items-center overflow-hidden bg-obsidian text-white"
    >
      <div className="relative z-10 mx-auto grid w-full max-w-[1360px] items-center gap-12 px-5 pb-16 pt-32 md:px-10 lg:grid-cols-12 lg:gap-8 lg:pb-20">
        <div className="lg:col-span-7">
          <h1 className="font-serif text-[clamp(4rem,11.5vw,10.5rem)] font-normal leading-[1.02] tracking-[-0.035em] text-white">
            Dauda
            <br />
            Nasir<span className="text-accent-bright">.</span>
          </h1>

          <motion.p
            {...enter(0.15)}
            className="mt-8 max-w-[34ch] text-xl leading-[1.45] text-white/85 md:text-2xl"
          >
            Full stack software developer building production backends, web platforms, and mobile apps.
          </motion.p>

          <motion.div {...enter(0.28)} className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group pressable inline-flex h-12 items-center gap-4 rounded-full bg-white pl-6 pr-2 text-sm font-medium text-ink transition-colors duration-200 hover:bg-white/90"
            >
              <span>View projects</span>
              <span
                aria-hidden="true"
                className="grid h-8 w-8 place-items-center rounded-full bg-accent text-white transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-y-px group-hover:translate-x-0.5"
              >
                ↓
              </span>
            </a>
            <a
              href="#contact"
              className="pressable inline-flex h-12 items-center rounded-full border border-white/20 px-6 text-sm font-medium text-white/90 transition-colors duration-200 hover:border-white/45 hover:text-white"
            >
              Get in touch
            </a>
          </motion.div>
        </div>

        <motion.div {...enter(0.2)} className="lg:col-span-5 lg:justify-self-end">
          <div className="bezel-dark mx-auto w-full max-w-[420px] lg:max-w-[460px]">
            <div className="bezel-dark-core">
              <img
                src={PORTRAIT_SRC}
                alt="Portrait of Dauda Nasir"
                width={1024}
                height={769}
                fetchPriority="high"
                decoding="async"
                className="aspect-[4/5] w-full object-cover object-[55%_20%]"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
