import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { NAV_LINKS } from "../data/site";
import { EASE_EXPO } from "./Reveal";
import { useRoute } from "../router";

type Surface = "dark" | "light";

// Detached Fluid Island navigation. Floats cleanly above content with frosted
// glass polarity switching so it never glues an opaque edge-to-edge bar across
// full-bleed photography or collides with dark imagery on mobile.
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const route = useRoute();
  const isCase = route !== "/" && route.startsWith("/projects/");
  const [surface, setSurface] = useState<Surface>(isCase ? "light" : "dark");

  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const hrefFor = (href: string) => (isCase ? `/${href}` : href);

  useEffect(() => {
    setSurface(isCase ? "light" : "dark");
    if (isCase) setActive("");
  }, [isCase, route]);

  // Surface polarity observer watching [data-surface="dark" | "light"] bands
  // intersecting the floating header region.
  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-surface]"));
    if (targets.length === 0 || typeof IntersectionObserver === "undefined") return;

    const visible = new Set<HTMLElement>();
    const pickSurface = () => {
      if (visible.size > 0) {
        const last = Array.from(visible).sort((a, b) =>
          a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1
        )[visible.size - 1];
        const next = last.dataset.surface;
        if (next === "dark" || next === "light") setSurface(next);
        return;
      }
      const y = 44;
      for (let i = targets.length - 1; i >= 0; i--) {
        const rect = targets[i].getBoundingClientRect();
        if (rect.top <= y && rect.bottom >= y) {
          const next = targets[i].dataset.surface;
          if (next === "dark" || next === "light") setSurface(next);
          break;
        }
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          if (entry.isIntersecting) visible.add(el);
          else visible.delete(el);
        }
        pickSurface();
      },
      { rootMargin: "-20px 0px -88% 0px", threshold: 0 }
    );

    targets.forEach((el) => observer.observe(el));
    pickSurface();
    return () => observer.disconnect();
  }, [route, isCase]);

  // Active section spy on homepage.
  useEffect(() => {
    if (isCase || typeof IntersectionObserver === "undefined") return;
    const sections = NAV_LINKS.map((l) => document.getElementById(l.href.slice(1)));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((s) => s && observer.observe(s));
    return () => observer.disconnect();
  }, [isCase]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Keyboard contract: Escape closes overlay, Tab stays trapped, focus returns.
  useEffect(() => {
    if (!open) return;
    const menu = menuRef.current;
    const focusables = () =>
      menu
        ? Array.from(menu.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'))
        : [];

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;
      const list = focusables();
      if (list.length === 0) return;
      const first = list[0];
      const last = list[list.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const isDark = surface === "dark" || open;

  const islandClass = isDark
    ? "border-white/12 bg-[#0d0e12]/80 text-white shadow-[0_8px_28px_rgba(0,0,0,0.28)]"
    : "border-black/10 bg-white/88 text-ink shadow-[0_8px_28px_rgba(17,17,17,0.07)]";

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-4 z-30 md:top-5">
        <div className="mx-auto flex max-w-[1360px] items-center justify-between px-4 md:px-10">
          {/* Left floating brand island */}
          <a
            href={isCase ? "/" : "#hero"}
            className={`pressable pointer-events-auto inline-flex h-11 items-center gap-1.5 rounded-full border px-4 text-[13px] font-medium tracking-[-0.01em] backdrop-blur-xl transition-colors duration-300 ${islandClass}`}
          >
            <span>Dauda Nasir</span>
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent-bright" />
          </a>

          {/* Right floating navigation + contact CTA island (desktop) */}
          <div className="pointer-events-auto hidden items-center gap-2 md:flex">
            <nav
              aria-label="Primary"
              className={`flex items-center gap-1 rounded-full border p-1 backdrop-blur-xl transition-colors duration-300 ${islandClass}`}
            >
              {NAV_LINKS.map((link) => {
                const isCurrent = active === link.href;
                return (
                  <a
                    key={link.href}
                    href={hrefFor(link.href)}
                    className={`pressable inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors duration-200 ${
                      isCurrent
                        ? isDark
                          ? "bg-white/12 text-white"
                          : "bg-ink/[0.07] text-ink"
                        : isDark
                        ? "text-white/75 hover:bg-white/[0.06] hover:text-white"
                        : "text-ink-soft hover:bg-ink/[0.04] hover:text-ink"
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>

            <a
              href={hrefFor("#contact")}
              className={`group pressable inline-flex h-11 items-center gap-3 rounded-full border pl-4 pr-1.5 text-[13px] font-medium backdrop-blur-xl transition-colors duration-300 ${
                isDark
                  ? "border-white/15 bg-white text-ink hover:bg-white/90"
                  : "border-ink bg-ink text-white hover:bg-ink/90"
              }`}
            >
              <span>Let&apos;s talk</span>
              <span
                aria-hidden="true"
                className={`grid h-8 w-8 place-items-center rounded-full transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-y-px group-hover:translate-x-0.5 ${
                  isDark ? "bg-accent text-white" : "bg-accent-bright text-white"
                }`}
              >
                ↗
              </span>
            </a>
          </div>

          {/* Mobile morphing 2-bar hamburger button */}
          <button
            type="button"
            ref={triggerRef}
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className={`pressable pointer-events-auto relative z-50 flex h-11 w-11 items-center justify-center rounded-full border backdrop-blur-xl transition-colors duration-300 md:hidden ${islandClass}`}
          >
            <span className="relative h-3.5 w-4">
              <span
                className={`absolute left-0 h-[1.5px] w-4 bg-current transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  open ? "top-[6px] rotate-45" : "top-[2px]"
                }`}
              />
              <span
                className={`absolute left-0 h-[1.5px] w-4 bg-current transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  open ? "top-[6px] -rotate-45" : "top-[10px]"
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      {/* Mobile full-screen frosted overlay with staggered mask reveal */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            className="fixed inset-0 z-20 flex flex-col justify-between bg-[#060608]/95 px-6 pb-10 pt-28 text-white backdrop-blur-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0.15 : 0.35, ease: EASE_EXPO }}
          >
            <nav className="flex flex-col gap-3" aria-label="Mobile">
              {[...NAV_LINKS, { label: "Contact", href: "#contact" }].map((link, i) => (
                <div key={link.href} className="overflow-hidden">
                  <motion.a
                    href={hrefFor(link.href)}
                    onClick={() => setOpen(false)}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 36 }}
                    animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
                    transition={{
                      duration: reduce ? 0.2 : 0.5,
                      ease: EASE_EXPO,
                      delay: reduce ? 0 : 0.055 * i,
                    }}
                    className={`block py-1 font-serif text-[clamp(2.5rem,11vw,4rem)] leading-[1.08] tracking-[-0.02em] ${
                      active === link.href ? "text-accent-bright" : "text-white"
                    }`}
                  >
                    {link.label}
                  </motion.a>
                </div>
              ))}
            </nav>

            <div className="border-t border-white/10 pt-6 text-sm text-white/60">
              Dauda Nasir · Full Stack &amp; AI Systems
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
