import { useState } from "react";
import Reveal from "./Reveal";
import { CONTACTS, CLOSING_SIGN_OFF, STATUS_LINE } from "../data/site";

const EMAIL = "nasirdaud2015@gmail.com";

const CONTACT_LOGOS: Record<string, string> = {
  Email: "/logos/gmail.svg",
  GitHub: "/logos/github.svg",
  LinkedIn: "/logos/linkedin.svg",
};

// Dark crosshair-grid finale with editorial serif sign-off, Button-in-Button
// email pill, official platform logos, and full-width "DAUDA NASIR." wordmark.
export default function Closing() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <footer
      id="contact"
      data-surface="dark"
      className="crosshair-grid overflow-hidden border-t border-hairline-dark bg-obsidian pt-28 text-white md:pt-36"
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 md:px-10">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-end">
          <Reveal variant="fade">
            <h2 className="max-w-[18ch] font-serif text-[clamp(2.25rem,4.8vw,4.25rem)] font-normal leading-[1.06] tracking-[-0.025em] text-white text-balance">
              {CLOSING_SIGN_OFF}
            </h2>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${EMAIL}`}
                className="group pressable inline-flex h-12 items-center gap-3 rounded-full bg-white pl-5 pr-2 text-sm font-medium text-ink transition-colors hover:bg-white/92"
              >
                <img
                  src="/logos/gmail.svg"
                  alt=""
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 object-contain"
                />
                <span>{EMAIL}</span>
                <span
                  aria-hidden="true"
                  className="grid h-8 w-8 place-items-center rounded-full bg-accent text-white transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-y-px group-hover:translate-x-0.5"
                >
                  ↗
                </span>
              </a>

              <button
                type="button"
                onClick={copyEmail}
                className="pressable inline-flex h-12 items-center rounded-full border border-white/15 bg-white/[0.05] px-5 text-sm font-medium text-white/85 backdrop-blur-md transition-colors hover:border-white/35 hover:text-white"
              >
                {copied ? "Copied ✓" : "Copy address"}
              </button>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:justify-self-end">
            <div className="flex flex-col gap-1 sm:flex-row sm:gap-8 lg:flex-col lg:gap-1.5">
              {CONTACTS.map((contact) => {
                const logo = CONTACT_LOGOS[contact.label];
                return (
                  <a
                    key={contact.label}
                    href={contact.href}
                    target={contact.href.startsWith("http") ? "_blank" : undefined}
                    rel={contact.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    aria-label={
                      contact.label === "Email"
                        ? "Send email to Dauda Nasir"
                        : `Visit Dauda Nasir on ${contact.label}`
                    }
                    className="inline-flex min-h-11 items-center gap-3 text-base text-white/80 transition-colors hover:text-white"
                  >
                    {logo && (
                      <img
                        src={logo}
                        alt=""
                        aria-hidden="true"
                        className="h-5 w-5 shrink-0 object-contain"
                      />
                    )}
                    <span className="link-underline">{contact.label}</span>
                    {contact.href.startsWith("http") && (
                      <span aria-hidden="true" className="text-white/45">
                        ↗
                      </span>
                    )}
                  </a>
                );
              })}
            </div>

            <p className="mt-7 inline-flex items-center gap-2.5 text-sm text-white/60">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent-bright" />
              {STATUS_LINE}
            </p>
          </Reveal>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/45">
          <span>© 2026 Dauda Nasir</span>
        </div>
      </div>

      {/* Full-width editorial display wordmark, shifted up so the full name sits cleanly in view */}
      <div
        aria-hidden="true"
        className="mt-12 select-none px-3 pb-6 md:mt-16 md:px-6 md:pb-10"
      >
        <p className="whitespace-nowrap text-center font-serif text-[clamp(2.2rem,11.2vw,12rem)] font-normal uppercase leading-[0.95] tracking-[-0.025em] text-white">
          Dauda Nasir<span className="text-accent-bright">.</span>
        </p>
      </div>
    </footer>
  );
}
