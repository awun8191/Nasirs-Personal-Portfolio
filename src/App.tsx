import { lazy, Suspense, useEffect } from "react";
import type { ComponentType, LazyExoticComponent } from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import ToolsMarquee from "./components/ToolsMarquee";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Closing from "./components/Closing";
import { useRoute } from "./router";

// Case study routes load on demand so the homepage stays light.
const SoilingCaseStudy = lazy(() => import("./components/case/SoilingCaseStudy"));
const VigilCaseStudy = lazy(() => import("./components/case/VigilCaseStudy"));
const TraksCaseStudy = lazy(() => import("./components/case/TraksCaseStudy"));
const EngineeringHubCaseStudy = lazy(() => import("./components/case/EngineeringHubCaseStudy"));
const ElegantRadianceCaseStudy = lazy(() => import("./components/case/ElegantRadianceCaseStudy"));
const RagCaseStudy = lazy(() => import("./components/case/RagCaseStudy"));
const NuesaCaseStudy = lazy(() => import("./components/case/NuesaCaseStudy"));
const AwunCaseStudy = lazy(() => import("./components/case/AwunCaseStudy"));

function HomePage() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:border focus:border-white/25 focus:bg-obsidian focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-white"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <ToolsMarquee />
        <About />
        <Projects />
        <Skills />
        <Closing />
      </main>
    </>
  );
}

const CASE_ROUTES: Record<string, LazyExoticComponent<ComponentType>> = {
  "/projects/vigil": VigilCaseStudy,
  "/projects/soiling-detection": SoilingCaseStudy,
  "/projects/traks": TraksCaseStudy,
  "/projects/engineering-hub": EngineeringHubCaseStudy,
  "/projects/elegant-radiance-luxe": ElegantRadianceCaseStudy,
  "/projects/rag-data-pipeline": RagCaseStudy,
  "/projects/nuesa-academia": NuesaCaseStudy,
  "/projects/awun": AwunCaseStudy,
};

export default function App() {
  const path = useRoute();
  const CasePage = CASE_ROUTES[path];

  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }
  }, [path]);

  return (
    <>
      {/* Fixed GPU-safe subtle film-grain overlay */}
      <div aria-hidden="true" className="viewport-grain" />
      {CasePage ? (
        <Suspense
          fallback={
            <div className="flex min-h-screen items-center justify-center bg-canvas">
              <p className="text-sm text-muted">Loading…</p>
            </div>
          }
        >
          <CasePage />
        </Suspense>
      ) : (
        <HomePage />
      )}
    </>
  );
}
