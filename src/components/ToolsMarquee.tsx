import { TOOLS } from "../data/site";

// Spacious, high-visibility horizontal logo carousel sitting directly below
// the Hero. Leads with Python, FastAPI, and GCP using official updated full-color
// brand marks (and the 2025 Gemini sparkle mark for AI Systems).
const MARQUEE_ORDER = [
  "Python",
  "FastAPI",
  "Google Cloud (GCP)",
  "React",
  "Flutter",
  "PostgreSQL",
  "Docker",
  "Cloudflare",
  "Firebase",
  "AWS",
  "AI Systems",
] as const;

const DISPLAY_NAME: Record<string, string> = {
  "Google Cloud (GCP)": "GCP",
};

function ToolBadge({
  name,
  logo,
}: {
  name: string;
  logo?: string;
}) {
  const label = DISPLAY_NAME[name] ?? name;
  return (
    <div className="flex shrink-0 items-center gap-4 px-9 opacity-90 transition-opacity duration-300 hover:opacity-100 md:gap-5 md:px-14">
      {logo && (
        <img
          src={logo}
          alt={label}
          className="h-11 w-11 shrink-0 object-contain md:h-14 md:w-14"
          loading="eager"
          decoding="async"
        />
      )}
      <span className="whitespace-nowrap text-base font-medium tracking-[-0.015em] text-white/95 md:text-lg">
        {label}
      </span>
    </div>
  );
}

export default function ToolsMarquee() {
  const ordered = MARQUEE_ORDER.map((name) =>
    TOOLS.find((tool) => tool.name === name)
  ).filter((tool): tool is NonNullable<typeof tool> => Boolean(tool && tool.logo));

  return (
    <section
      aria-label="Core tools and technologies"
      data-surface="dark"
      className="marquee-shell overflow-hidden border-y border-white/10 bg-[#060608] py-12 md:py-16"
    >
      <div className="marquee-mask relative mx-auto w-full max-w-[1440px] overflow-hidden">
        <div className="marquee-track flex w-max items-center">
          <div className="flex shrink-0 items-center">
            {ordered.map((tool) => (
              <ToolBadge key={tool.name} name={tool.name} logo={tool.logo} />
            ))}
          </div>
          <div className="marquee-clone flex shrink-0 items-center" aria-hidden="true">
            {ordered.map((tool) => (
              <ToolBadge key={`dup-${tool.name}`} name={tool.name} logo={tool.logo} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
