# Portfolio Visual Asset Audit

**Scope:** image and diagram requirements for `Nasirs-Personal-Portfolio` (React 19 + Vite + Tailwind, GitHub Pages, raregazzetto.me)
**Mode:** audit only. No assets were added, deleted, or re-encoded; no code was changed for this document.
**Audited at:** 2026-09-17 (UTC+01:00) against working tree on `main`, clean status
**Sources of truth:** `docs/DESIGN-SYSTEM.md`, `docs/DESIGN-DIRECTION.md`, `src/data/caseStudies.ts`, `src/components/case/*`, `index.html`, `docs/case-studies/*.md`, on-disk `public/` tree (every existence claim below was verified with `ls`/`grep`/`md5sum`/`git log` in this run)

---

## 0. Executive summary (read this first)

The dispatcher brief described 37 empty `DiagramSlot` placeholders. **That premise is out of date.** The current tree ships real artwork behind every declared slot:

- 40 diagram slots exist across the 7 case studies (the brief's 37 plus 3 added for elegant-radiance-luxe: HYBRID CLOUD TOPOLOGY, 30-MINUTE ATOMIC HOLD, ASYNC MEDIA PIPELINE).
- All 40 resolve to hand-authored Swiss SVGs in `public/assets/diagrams/` via the slot-keyed registry in `src/components/case/primitives.tsx` (`DIAGRAM_REGISTRY`, 40 entries, one per slot). On Engineering Hub the page additionally renders 6 inline React diagram components (`src/components/case/diagrams/`) that supersede the registry entries for that route; the registry EH fallbacks remain as canonical standalone assets targeting the same files.
- `DiagramSlot` renders the real asset in place of the placeholder label when `resolveDiagram()` returns a path, so zero empty slots remain in production rendering.
- Every SVG viewBox matches its declared slot aspect (16:9 = 800x450, 21:9 = 840x360, 1:1 = 480x480). Verified for all 40.
- No `pending: true` metrics remain anywhere in `src/` (the flag machinery still exists in `primitives.tsx` but no data row sets it). All numbers quoted below come from `src/data/caseStudies.ts` and the SVG `<desc>` blocks.

What remains genuinely missing is platform imagery, not case-study diagrams:

1. Per-case OG / social share images (biggest recruiter-visible gap: shared links fall back to the single static `image.png`).
2. A real favicon set (only an inline data-URI SVG square exists).
3. Engineering Hub screenshot freshness (the 8 gallery PNGs predate a month of app iteration).
4. Optional 404 art (current 404.html is a bare redirect stub by design).
5. Three diagrams are content-correct but stylistically hybrid against the pure-Swiss spec (see entries nuesa-03, awun-05, nuesa-07).

Everything else the brief asked about is confirmed absent-by-design (dark-mode assets n/a, hero/about imagery n/a, stock imagery n/a).

---

## 1. Gap table

Status key: SHIPPED = real asset on disk and wired; REFRESH = exists but likely stale; MISSING = no asset behind the requirement; N/A = confirmed not required by the locked design system.

### 1.1 Case-study diagram slots (40/40)

| Slot id | Label | Declared aspect | Asset on disk | Wired via | Render location | Status |
|---|---|---|---|---|---|---|
| soiling-detection:01 | SYSTEM ARCHITECTURE | 16:9 | soiling-detection-01.svg | registry | /projects/soiling-detection, ink hero band | SHIPPED |
| soiling-detection:02 | STATE MACHINE | 1:1 | soiling-detection-02.svg | registry | same route, section 01 "The Pipeline" | SHIPPED |
| soiling-detection:03 | POWER FLOW | 21:9 | soiling-detection-03.svg | registry | same route, section 03 "The Hardware" | SHIPPED |
| soiling-detection:04 | CSI CONSTRUCTION | 16:9 | soiling-detection-04.svg | registry | same route, section 04 "The ML" | SHIPPED |
| soiling-detection:05 | RESULTS DASHBOARD | 16:9 | soiling-detection-05.svg | registry | same route, section 05 "The Results" | SHIPPED |
| traks:01 | HERO ARCHITECTURE | 16:9 | traks-01.svg | registry | /projects/traks, white hero | SHIPPED |
| traks:02 | REPORTING FLOW | 21:9 | traks-02.svg | registry | same route, section 03 "The Reporting Flow" | SHIPPED |
| traks:03 | SOS FLOW | 16:9 | traks-03.svg | registry | same route, section 04 "The SOS Channel" | SHIPPED |
| traks:04 | VERIFICATION SYSTEM | 16:9 | traks-04.svg | registry | same route, section 05 "The Verification System" | SHIPPED |
| traks:05 | SEMANTIC SEARCH | 16:9 | traks-05.svg | registry | same route, section 06 "The Semantic Search" | SHIPPED |
| engineering-hub:01 | FLASHCARD LIFECYCLE | 21:9 | engineering-hub-01.svg | inline component | /projects/engineering-hub, section 03 "The Product" | SHIPPED |
| engineering-hub:02 | ADAPTIVE GRADING FLOW | 16:9 | engineering-hub-02.svg | inline component | same route, section 04 "The Adaptive Engine" | SHIPPED |
| engineering-hub:03 | BKT STATE MACHINE | 1:1 | engineering-hub-03.svg | inline component | same route, section 04 | SHIPPED |
| engineering-hub:04 | SYSTEM ARCHITECTURE | 16:9 | engineering-hub-04.svg | inline component | same route, section 05 "The Architecture" | SHIPPED |
| engineering-hub:05 | CONTENT PIPELINE | 16:9 | engineering-hub-05.svg | inline component | same route, section 05 | SHIPPED |
| engineering-hub:06 | CACHING LAYERS | 16:9 | engineering-hub-06.svg | inline component | same route, section 06 "Performance" | SHIPPED |
| elegant-radiance-luxe:01 | HYBRID CLOUD TOPOLOGY | 16:9 | elegant-radiance-luxe-01.svg | registry | /projects/elegant-radiance-luxe, section 01 "The Hybrid Topology" | SHIPPED |
| elegant-radiance-luxe:02 | 30-MINUTE ATOMIC HOLD | 16:9 | elegant-radiance-luxe-02.svg | registry | same route, section 03 "Atomic Stock Reservation & 30-Minute Hold" | SHIPPED |
| elegant-radiance-luxe:03 | ASYNC MEDIA PIPELINE | 21:9 | elegant-radiance-luxe-03.svg | registry | same route, section 05 "Two-Tier Asynchronous Media Pipeline" | SHIPPED |
| rag-data-pipeline:01 | HERO ARCHITECTURE | 21:9 | rag-data-pipeline-01.svg | registry | /projects/rag-data-pipeline, ink hero band | SHIPPED |
| rag-data-pipeline:02 | PHASE A INGESTION | 21:9 | rag-data-pipeline-02.svg | registry | same route, section 03 "Phase A / Ingestion" | SHIPPED |
| rag-data-pipeline:03 | PHASE B RETRIEVAL | 21:9 | rag-data-pipeline-03.svg | registry | same route, section 04 "Phase B / Retrieval" | SHIPPED |
| rag-data-pipeline:04 | BI-STAGE OCR DECISION | 1:1 | rag-data-pipeline-04.svg | registry | same route, section 05 "The OCR Tier" | SHIPPED |
| rag-data-pipeline:05 | DETERMINISM MECHANISM | 16:9 | rag-data-pipeline-05.svg | registry | same route, section 06 "The Determinism" | SHIPPED |
| rag-data-pipeline:06 | COST-EFFICIENCY FLOW | 16:9 | rag-data-pipeline-06.svg | registry | same route, section 06 | SHIPPED |
| nuesa-academia:01 | SYSTEM ARCHITECTURE | 16:9 | nuesa-academia-01.svg | registry | /projects/nuesa-academia, section 04 "The Architecture" | SHIPPED |
| nuesa-academia:02 | DATA MODEL | 16:9 | nuesa-academia-02.svg | registry | same route, section 04 | SHIPPED |
| nuesa-academia:03 | MIGRATION FLOW | 21:9 | nuesa-academia-03.svg | registry | same route, section 04 | SHIPPED |
| nuesa-academia:04 | UPLOAD PIPELINE | 21:9 | nuesa-academia-04.svg | registry | same route, section 05 "The Upload Pipeline" | SHIPPED |
| nuesa-academia:05 | SEARCH FLOW | 16:9 | nuesa-academia-05.svg | registry | same route, section 06 "Coverage and Analytics" | SHIPPED |
| nuesa-academia:06 | ANALYTICS FLOW | 16:9 | nuesa-academia-06.svg | registry | same route, section 06 | SHIPPED |
| nuesa-academia:07 | COVERAGE HEATMAP | 16:9 | nuesa-academia-07.svg | registry | same route, section 06 | SHIPPED |
| awun:01 | SYSTEM ARCHITECTURE | 16:9 | awun-01.svg | registry | /projects/awun, CH. 01 "The System" | SHIPPED |
| awun:02 | ORDER STATE MACHINE | 1:1 | awun-02.svg | registry | same route, CH. 01 | SHIPPED |
| awun:03 | MARKETPLACE FLOW | 21:9 | awun-03.svg | registry | same route, CH. 02 "The Marketplace" | SHIPPED |
| awun:04 | SEARCH PIPELINE | 16:9 | awun-04.svg | registry | same route, CH. 03 "The Intelligence Layer" | SHIPPED |
| awun:05 | DATA MODEL | 16:9 | awun-05.svg | registry | same route, CH. 03 | SHIPPED |
| awun:06 | STATEMENT BUDGET CHART | 16:9 | awun-06.svg | registry | same route, CH. 04 "The Infrastructure" | SHIPPED |
| awun:07 | COST CURVE | 16:9 | awun-07.svg | registry | same route, CH. 04 | SHIPPED |
| awun:08 | WEBHOOK SEQUENCE | 16:9 | awun-08.svg | registry | same route, CH. 04 | SHIPPED |

### 1.2 Platform imagery (the actual remaining gaps)

| Item | Where it renders | Current state | Status |
|---|---|---|---|
| OG / share image, homepage | index.html og:image + twitter:image, https://raregazzetto.me/image.png | single static `public/image.png` shared by every route; content not refreshed alongside the v2 redesign; no og:image:width/height/dimensions declared | MISSING (refresh required) |
| OG / share image, per case study (7 routes) | crawlers only; CaseShell.tsx updates title/description/canonical per route but never touches OG tags | none exist; case pages inherit the homepage OG | MISSING (7 images) |
| Favicon set | index.html single data-URI SVG (white field, blue square) | no favicon-32/16 PNG, no apple-touch-icon, no android-chrome 192/512, no web manifest icons | MISSING (set) |
| 404 art | public/404.html | intentional GitHub Pages SPA-redirect stub; real asset 404s stay visible | N/A (optional P3 polish) |
| Hero imagery | Hero.tsx | typographic poster only, "no quote, no image" locked 2026-08-15 | N/A by design |
| About imagery | About.tsx | index + statement only | N/A by design |
| Homepage project grid visuals | public/projects/ | all referenced entries present (engineering-hub-logo.png, queen-brique.png, elegant-radiance-luxe.png, rag-pipeline.png, nuesa-website.png, nuesa-academia.jpg, awun.png) | SHIPPED |
| Soiling build gallery | public/projects/soiling-{schematic,breadboard,prototype}.jpg | referenced by SoilingCaseStudy GALLERY | SHIPPED |
| Engineering Hub app gallery | public/projects/1.png..8.png | referenced by EngineeringHubCaseStudy APP_SCREENS and src/data/site.ts; last committed 2026-08-16 | REFRESH (staleness risk, see entry) |
| Mobile-specific image crops | DiagramSlot uses object-contain inside fixed aspect boxes; screenshots use aspect crops in CSS | no separate mobile assets needed | N/A |
| Dark-mode variants | DESIGN-SYSTEM 1.1/9: light-only locked 2026-08-15 | n/a | N/A |
| Stock photography | DESIGN-SYSTEM 7 imagery rules: no stock photos | none used | N/A |

### 1.3 Data-integrity findings for proposed diagram content

Cross-checking proposed diagram values against `docs/case-studies/*.md` surfaced fabricated/pending figures that are live in `src/data/caseStudies.ts` Performance tables (leftover from dossier placeholder appendices that were never reconciled). Diagrams must not canonize them; see the per-entry DATA FLAGs in section 2:

| Figure (in caseStudies.ts) | Dossier verdict | Appears in shipped SVG? |
|---|---|---|
| RAG: 12,000 PDFs/day, 4,500 chunks/min | FABRICATED-PENDING (rag-pipeline.md) | No |
| RAG: p50 850ms, p95 1,900ms, recall@5 91%, precision 87% | FABRICATED-PENDING (rag-pipeline.md) | No |
| RAG: OCR fallback threshold 0.80 | FABRICATED-PENDING (rag-pipeline.md) | YES (rag-data-pipeline-04.svg "score >= 0.80") |
| RAG: "up to 70%" cost reduction | design ceiling, measured-vs-ceiling unconfirmed | No |
| TRAKS: embedding 384 dims | FABRICATED-PENDING (traks.md) | No |
| TRAKS: SOS "<2s" delivery | sourced ("within seconds") but the exact <2s has no dossier source | No |
| Soiling, AWUN, Engineering Hub, ERL, NUESA values | verified in their dossiers (soiling-detection.md, awun.md, engineering-hub.md; ERL metrics verified against owner data during case build; nuesa.md: 9/426/2,111/13.8 GB verified) | n/a |

Recommended follow-up (outside this card): reconcile the four tagged RAG rows and the TRAKS 384-dims row in `src/data/caseStudies.ts` with owner-confirmed values, then either confirm 0.80 or soften the rag-04 SVG label.

---

## 2. Per-image requirement entries

Shared Swiss style contract for every diagram below (brief field "style notes" is abbreviated to per-item deltas against this contract):

- Flat white `#FFFFFF` surfaces, ink `#111111` text, hairline strokes only (1px, `rgba(17,17,17,0.14)` / `0.18`); no shadows, no gradients, no grain, radius 0-2px.
- JetBrains Mono for every label, uppercase, tracked 0.1-0.2em, small sizes; General Sans is NOT used inside diagram SVGs.
- One global blue accent `#2563EB` family for site chrome; each case page adds its own accentClass and the SVG may carry that single accent: soiling amber, traks red, engineering-hub violet, elegant-radiance-luxe rose, rag cyan, nuesa green, awun terracotta. Never a second hue in one diagram.
- Generous whitespace; mono `figure`/`figcaption`-style labels; arrows as hairlines with small solid heads; numbers set in tabular figures.
- Canvas sizes: 800x450 (16:9), 840x360 (21:9), 480x480 (1:1). Keep these exact boxes if re-authored.
- All values shown must come from `src/data/caseStudies.ts` / `docs/case-studies/*.md`. The Soiling results diagram explicitly does NOT display latency or field accuracy (not measured); respect that.

### 2.1 soiling-detection (accent: amber) - /projects/soiling-detection

1. **soiling-detection:01 SYSTEM ARCHITECTURE**
   - id/file: `soiling-detection-01`, /assets/diagrams/soiling-detection-01.svg (exists)
   - type: diagram, aspect 16:9, renders in the ink hero band above the fold
   - purpose: hero claim, a sensor-only two-layer system with no cameras
   - content (as built, values from case data): SENSORS (7: DHT22, DS18B20 x2-3, ACS712, PV reference cell, LDR x2, voltage divider, OLED) -> LAYER 1 Raspberry Pi Pico, always-on, Composite Soiling Index + one-sided CUSUM -> ALARM -> MOSFET power gate -> LAYER 2 Raspberry Pi Zero 2 W + XGBoost confirmer (normally off) -> NEMA17 stepper + brush cleaning carriage -> RETURN/SLEEP
   - style: diagram on ink field variant (diagram-slot-ink), white/amber strokes
   - route: SVG hand-authored, as built; regenerate only if the sensor list changes
   - priority: P1 (recruiter-visible hero)
2. **soiling-detection:02 STATE MACHINE**
   - id/file: `soiling-detection-02`, exists
   - type: diagram, 1:1, section 01 "The Pipeline"
   - purpose: proves firmware discipline (six-state loop)
   - content: SLEEP -> SENSE -> TRIGGER -> INFER -> CLEAN -> RETURN -> SLEEP; SLEEP gates the Pi Zero rail to zero current, CUSUM persists in RP2040 RTC backup registers; TRIGGER when CUSUM crosses threshold; INFER wakes XGBoost
   - style: accent amber; circular layout reads well at 1:1
   - route: SVG hand-authored, as built
   - priority: P2
3. **soiling-detection:03 POWER FLOW**
   - id/file: `soiling-detection-03`, exists
   - type: diagram, 21:9, section 03 "The Hardware"
   - purpose: evidence for the energy-budget claim
   - content: 20 W PV panel -> 30 A PWM charge controller -> 12 V 7.2 Ah SLA battery; XL4015 5 V rail (Pi Zero 2 W, L298N, ACS712, DHT22); LM2596 3.3 V rail (Pi Pico, DS18B20, LDRs); verified figures: Pico dormant 2.64 mW, Pi Zero inference 2250 mW, total average daily draw 217.0 mWh
   - style: amber accent on power rails
   - route: SVG hand-authored, as built
   - priority: P2
4. **soiling-detection:04 CSI CONSTRUCTION**
   - id/file: `soiling-detection-04`, exists
   - type: diagram, 16:9, section 04 "The ML"
   - purpose: shows the index is principled, not hand-waved
   - content: 5 environmental features -> z-score vs clean-day baselines -> sign correction s_j -> weight by |Cohen's d| -> CSI = (SUM s_j w_j z_j)/(SUM w_j) -> one-sided lower CUSUM; operating point k = 0.50, H = -0.30, sigma_CSI = 0.743973 (training data only); no camera input
   - style: amber; math labels mono
   - route: SVG hand-authored, as built
   - priority: P2
5. **soiling-detection:05 RESULTS DASHBOARD**
   - id/file: `soiling-detection-05`, exists
   - type: chart, 16:9, section 05 "The Results"
   - purpose: the measured-payoff slide
   - content (all verified): Layer 1 event recall 29.4% -> 87.3% (3.0x); day-level F1 63.4%; false alarm rate 49.0%; XGBoost on triggered subset 99.98% accuracy, precision 0.998, recall 0.999, F1 0.912; prototype hardware cost N273,750 (BEME); omit latency/field accuracy (not reported)
   - style: amber bars on hairline axes
   - route: SVG hand-authored, as built
   - priority: P1 (recruiter-visible results section)

### 2.2 traks (accent: red) - /projects/traks

6. **traks:01 HERO ARCHITECTURE**
   - id/file: `traks-01`, exists; type: diagram, 16:9, white hero
   - purpose: hero claim, edge-orchestrated safety platform
   - content: Flutter Android-first client -> FastAPI backend orchestrator -> Cloudflare Workers (edge logic), Firebase Auth + Firestore (identity/realtime), Cloudflare R2 (media), Cloudflare Vectorize (semantic incident index)
   - route: SVG hand-authored, as built. priority: P1 (hero)
7. **traks:02 REPORTING FLOW**
   - id/file: `traks-02`, exists; type: diagram, 21:9, section 03
   - purpose: low-friction reporting story
   - content: REPORT + COORDS -> REVERSE GEOCODE (address metadata enrichment) -> VERIFY QUEUE (community) -> INDEX TO VECTORIZE
   - route: SVG hand-authored, as built. priority: P2
8. **traks:03 SOS FLOW**
   - id/file: `traks-03`, exists; type: diagram, 16:9, section 04
   - purpose: the emergency-path claim
   - content: SOS button -> instant edge push from Cloudflare Workers -> nearby users receive real-time alert with location; sourcing note: traks.md supports only "response network mobilized within seconds" (which is what the shipped SVG says); the "<2s FROM TRIGGER (EDGE PUSH)" figure lives in the caseStudies.ts ruled row but has no dossier source, so do not bake "<2s" into any future artwork until the owner confirms it
   - route: SVG hand-authored, as built. priority: P2
9. **traks:04 VERIFICATION SYSTEM**
   - id/file: `traks-04`, exists; type: diagram, 16:9, section 05
   - purpose: no-central-moderator trust model
   - content: confirms weighted by proximity + reputation; refutes carry a reason; confirm/refute ratio drives a status engine that auto-demotes past the refute threshold; failure modes: false reports, spam, outdated info, location spoofing (from the section matrix)
   - route: SVG hand-authored, as built. priority: P2
10. **traks:05 SEMANTIC SEARCH**
    - id/file: `traks-05`, exists; type: diagram, 16:9, section 06
    - purpose: "find by meaning in <500ms"
    - content: verified incident text + metadata embedded into Vectorize; query matched by cosine similarity; result in under 500ms (both values sourced in traks.md). Caution: the 384-dims figure in the caseStudies.ts Performance table is tagged FABRICATED-PENDING in traks.md; the shipped SVG correctly omits it, keep it out of artwork until the owner confirms
    - route: SVG hand-authored, as built. priority: P2

### 2.3 engineering-hub (accent: violet) - /projects/engineering-hub

Note: this page renders all six diagrams as inline React components (`src/components/case/diagrams/EngineeringHub*Diagram.tsx`), not `<img>` tags; the registry SVGs remain the canonical standalone assets and should be kept in sync when the components change.

11. **engineering-hub:01 FLASHCARD LIFECYCLE**
    - id/file: `engineering-hub-01`, exists; type: diagram, 21:9, section 03 "The Product"
    - purpose: wrong-answer recycling engine, the product's hook
    - content: wrong answer or AGAIN review -> card shown -> student rates AGAIN/HARD/GOOD/EASY -> reschedule with stability S doubling on correct qualified reviews, halving on incorrect, minimum 0.25-day spacing -> returns to due deck
    - route: inline React component + SVG asset, as built. priority: P1 (recruiter-visible product section)
12. **engineering-hub:02 ADAPTIVE GRADING FLOW**
    - id/file: `engineering-hub-02`, exists; type: diagram, 16:9, section 04
    - purpose: server-authoritative anti-cheat story
    - content: authenticated POST /learning/answers -> Worker API -> LearningCoordinator Durable Object -> dedupe by attemptId -> stateless BKT update -> persist to D1 -> return overview + due deck
    - route: inline component + SVG, as built. priority: P2
13. **engineering-hub:03 BKT STATE MACHINE**
    - id/file: `engineering-hub-03`, exists; type: diagram, 1:1, section 04
    - purpose: the 4-parameter model at a glance
    - content: P(L0) = 0.15; incorrect keeps LEARNING; correct qualified review moves LEARNING -> REVIEWING; P(L) >= 0.75 -> MASTERED; massed-practice guard: stability grows only when elapsed gap meets the 0.25-day minimum; parameters P(T) = 0.12, P(S) = 0.10, P(G) = 0.25, S0 = 1.0, S x2.0 / x0.5
    - route: inline component + SVG, as built. priority: P2
14. **engineering-hub:04 SYSTEM ARCHITECTURE**
    - id/file: `engineering-hub-04`, exists; type: diagram, 16:9, section 05 "The Architecture"
    - purpose: multi-client, one-API claim
    - content: React 19 + Vite 8 SPA and Flutter Android app -> one Cloudflare Worker API fronted by LearningCoordinator DO; Firebase Auth verifies ID tokens; Firestore holds profiles/schedules; Gemini powers the assistant; D1 is the authoritative learning store; R2 not on the runtime client path
    - route: inline component + SVG, as built. priority: P1 (architecture section)
15. **engineering-hub:05 CONTENT PIPELINE**
    - id/file: `engineering-hub-05`, exists; type: diagram, 16:9, section 05
    - purpose: how ~142K questions get made
    - content: CourseGen Python pipeline (run separately, not in this repo): textbook PDFs -> OCR (Gemini, EasyOCR, PaddleOCR) -> two-paragraph window, two-sentence overlap chunking, SHA1 dedupe -> BGE-M3 embeddings -> R2 assets -> question bank loaded into D1
    - route: inline component + SVG, as built. priority: P2
16. **engineering-hub:06 CACHING LAYERS**
    - id/file: `engineering-hub-06`, exists; type: diagram, 16:9, section 06 "Performance"
    - purpose: sub-100ms claim under bandwidth constraints
    - content: three tiers: Worker edge cache (Cache-Control public max-age=300, CDN s-maxage 3600-86400), one-year immutable hashed assets, React Query staleTime 5/2/1 min with invalidate-on-write; context ceiling 1,024 tokens; D1 ceiling 500 MB
    - route: inline component + SVG, as built. priority: P3
17. **EH-REFRESH: production mobile interface gallery (8 screenshots)**
    - ids/files: `1.png`..`8.png`, /projects/ (exist, last commit 2026-08-16, commit 65f3ccf)
    - type: screenshot, rendered 9/19.5 aspect, /projects/engineering-hub section "Production Mobile Interface"; also used by src/data/site.ts
    - purpose: proof the Android app is real (owner-locked 250 downloads figure in DESIGN-SYSTEM 7; note the live Play listing currently displays 100+, the app's lower display band, so the on-page figure should be re-verified with the owner at refresh time)
    - content: 01 HOME DASHBOARD, 02 ADAPTIVE QUIZ, 03 QUESTION REVIEW, 04 STUDY WORKBOOK, 05 PERFORMANCE ANALYTICS, 06 COURSE SYLLABUS, 07 DISCUSSION HUB, 08 USER PROFILE. Must be recaptured from the live production app (dossier records release builds 1.0.0+52 with 52 build iterations; the live site currently advertises SYSTEM SPEC V2.6) so BKT/analytics screens match current UI; verify each caption still matches the screen before replacing
    - style: native app captures, presented in hairline frames; no mockups
    - route: photographed/captured from the live app (screenshot route), not generated
    - priority: P1 (a stale UI screenshot is the fastest way to lose a recruiter's trust)
18. **EH-LIVE: web client capture (optional)**
    - suggested file: engineering-hub-web.png -> /projects/engineering-hub-web.png
    - type: screenshot, 16:10, candidate hero-adjacent visual for /projects/engineering-hub (page currently has no web capture; live URL https://engineeringhub.nuesaabuad.ng/)
    - purpose: recruiters click Live Site; a capture on the page pre-sells it
    - content: web SPA dashboard or adaptive quiz screen, production data
    - route: browser capture. priority: P3 (optional)

### 2.4 elegant-radiance-luxe (accent: rose) - /projects/elegant-radiance-luxe

The brief asked whether this case "deserves diagrams" given it declared no slots. Verdict: yes, and the question is already answered in the codebase: three slots were added and wired (01, 02, 03). The hybrid topology and the payment/reservation machinery were exactly the two diagram-worthy claims named in the brief.

19. **elegant-radiance-luxe:01 HYBRID CLOUD TOPOLOGY**
    - id/file: `elegant-radiance-luxe-01`, exists; type: diagram, 16:9, section 01 "The Hybrid Topology"
    - purpose: the cross-provider architecture is the case study's thesis
    - content: React storefront (Cloudflare Pages) -> FastAPI on Google Cloud Run (zero-scale) -> HMAC-SHA256 signed RPC -> internal TypeScript Data Worker -> Cloudflare D1 SQL + R2; Paystack verified; annotations: $0.00/month baseline, zero-scale economics
    - route: SVG hand-authored, as built. priority: P1 (hero-adjacent, first section)
20. **elegant-radiance-luxe:02 30-MINUTE ATOMIC HOLD**
    - id/file: `elegant-radiance-luxe-02`, exists; type: diagram, 16:9, section 03
    - purpose: oversell-proof inventory in one transaction
    - content: checkout locks stock in a single D1 transaction with a 30-minute timestamp; Paystack webhook payment commits the sale; timeout or cancellation auto-releases stock; optional annotations: UPDATE ... WHERE (stock_quantity - reserved_quantity) >= ? with rows_affected === 0 triggering compensation rollback; RESERVE/RELEASE/COMMIT lifecycle
    - route: SVG hand-authored, as built. priority: P2
21. **elegant-radiance-luxe:03 ASYNC MEDIA PIPELINE**
    - id/file: `elegant-radiance-luxe-03`, exists; type: diagram, 21:9, section 05
    - purpose: zero Cloud Run CPU spent on media
    - content: admin browser -> presigned URL -> private R2 staging -> Cloudflare Queue -> Image Worker (WebP + thumbnails via Cloudflare Images bindings) -> public R2 production bucket + D1; CDN edge cache
    - route: SVG hand-authored, as built. priority: P2
22. **OG image for ERL route** (see 2.8 platform set, OG-CASE-04)

### 2.5 rag-data-pipeline (accent: cyan) - /projects/rag-data-pipeline

23. **rag-data-pipeline:01 HERO ARCHITECTURE**
    - id/file: `rag-data-pipeline-01`, exists; type: diagram, 21:9, ink hero
    - purpose: the whole engine in one band under the 1M+ metric
    - content: ingestion stages (Source Documents, Preprocessing + Bi-stage OCR, Semantic Chunking + BGE-M3 Embedding, Dual Persistence) -> scoped retrieval stages (User Query, Metadata-Filtered Search, Context Shaping + Token Trimming, JSON-Schema Generation); badges: 2,000+ PDFs, 1M+ chunks, V1.4.2-STABLE
    - route: SVG hand-authored, as built. priority: P1 (hero)
24. **rag-data-pipeline:02 PHASE A INGESTION**
    - id/file: `rag-data-pipeline-02`, exists; type: diagram, 21:9, section 03
    - purpose: normalization-before-embedding discipline
    - content: Source Ingress (raw PDFs, R2 storage, Firestore metadata) -> OCR + Normalization (OpenCV orientation, EasyOCR fast path, Gemma 3:27b fallback) -> Semantic Chunking (boundary-aware, hash dedup cache, BGE-M3) -> Vector Persistence. No throughput annotations: ingestion throughput and chunk rate are METRIC NOT FOUND per rag-pipeline.md (the 12,000 PDFs/day and 4,500 chunks/min figures in the caseStudies.ts Performance table are dossier-tagged FABRICATED-PENDING)
    - route: SVG hand-authored, as built. priority: P2
25. **rag-data-pipeline:03 PHASE B RETRIEVAL**
    - id/file: `rag-data-pipeline-03`, exists; type: diagram, 21:9, section 04
    - purpose: deterministic retrieval path
    - content: User Query + Scoping (course metadata filter, domain boundary) -> Semantic Search (BGE-M3 query vector, Top-K cosine) -> Context Shaping (dedupe, token budget) -> Deterministic Generation (Gemini temperature 0.0, strict JSON schema). Do not annotate p50/p95/recall/precision: those Performance-table values (850ms, 1,900ms, 91%, 87%) are tagged FABRICATED-PENDING in rag-pipeline.md; only the aggregate "<2s" search latency is sourced
    - route: SVG hand-authored, as built. priority: P2
26. **rag-data-pipeline:04 BI-STAGE OCR DECISION**
    - id/file: `rag-data-pipeline-04`, exists; type: diagram, 1:1, section 05
    - purpose: the hybrid-OCR decision rule
    - content: orientation-corrected page -> EasyOCR fast path; low-confidence (complex tables, math notation, low-resolution scans) -> Gemma 3:27b fallback -> merged normalized markdown. DATA FLAG: the shipped SVG (and the caseStudies.ts Performance table) display a "score >= 0.80" acceptance threshold, but rag-pipeline.md marks the threshold value METRIC NOT FOUND / FABRICATED-PENDING. Either get owner confirmation for 0.80 or generalize the label to LOW/HIGH CONFIDENCE in the next revision
    - route: SVG hand-authored, as built. priority: P2
27. **rag-data-pipeline:05 DETERMINISM MECHANISM**
    - id/file: `rag-data-pipeline-05`, exists; type: diagram, 16:9, section 06
    - purpose: "AI as stable infrastructure" claim
    - content: three input invariants (chunk-level content hashing, temperature 0.0 greedy sampling, strict JSON-schema templates) -> deterministic processing engine -> shard-identical chunk IDs, reproducible outputs, edge-cache hit stability
    - route: SVG hand-authored, as built. priority: P3
28. **rag-data-pipeline:06 COST-EFFICIENCY FLOW**
    - id/file: `rag-data-pipeline-06`, exists; type: diagram, 16:9, section 06
    - purpose: up to 70% cost reduction on re-ingest
    - content: revised document -> chunk-level hash check -> unchanged chunks bypass embedding (cache hit); modified chunks invoke BGE-M3 and store new vectors; the "up to 70% for multi-versioned docs" figure is a design-ceiling claim from caseStudies.ts (rag-pipeline.md notes measured-vs-ceiling is unconfirmed), keep it phrased as "up to" if annotated
    - route: SVG hand-authored, as built. priority: P3

### 2.6 nuesa-academia (accent: green) - /projects/nuesa-academia

29. **nuesa-academia:01 SYSTEM ARCHITECTURE**
    - id/file: `nuesa-academia-01`, exists; type: diagram, 16:9, section 04 "The Architecture"
    - purpose: public-boundary/private-data pattern
    - content: React SPA -> public FastAPI boundary -> Firebase Auth verify -> HMAC-SHA256 signed forward -> private TypeScript Data Worker -> Cloudflare D1 SQL + R2; annotate dual runtime (Uvicorn container / Cloudflare Python Worker)
    - route: SVG hand-authored, as built. priority: P1 (architecture section)
30. **nuesa-academia:02 DATA MODEL**
    - id/file: `nuesa-academia-02`, exists; type: diagram, 16:9, section 04
    - purpose: schema discipline + integrity guarantees
    - content: departments 1:N 426 syllabus courses 1:N 2,111 documents (R2); immutable audit_events table; UNIQUE (course_id, sha256_hash) constraint
    - route: SVG hand-authored, as built. priority: P2
31. **nuesa-academia:03 MIGRATION FLOW**
    - id/file: `nuesa-academia-03`, exists; type: diagram, 21:9, section 04
    - purpose: the 2,111-PDF migration proof
    - content: 2,111 PDFs (~13.8 GB) across 9 departments -> parse + normalize -> SHA-256 dedupe -> stream into R2 -> catalog into D1 -> cross-verify against 426 syllabus courses
    - style: this is one of the two hybrid-style files (darker panel treatment than the pure-Swiss set); re-author in flat Swiss style at next touch
    - route: SVG hand-authored. priority: P2
32. **nuesa-academia:04 UPLOAD PIPELINE**
    - id/file: `nuesa-academia-04`, exists; type: diagram, 21:9, section 05
    - purpose: ten guards from browser to published
    - content: ORIGIN CHECK -> MULTIPART -> IDEMPOTENCY -> FIREBASE -> VALIDATION (magic bytes, < 25 MiB) -> SHA-256 ingress checksum -> course-scoped dedup -> R2 PUT -> PUBLISHED (D1 commit + audit event) -> CACHE BUST
    - route: SVG hand-authored, as built. priority: P2
33. **nuesa-academia:05 SEARCH FLOW**
    - id/file: `nuesa-academia-05`, exists; type: diagram, 16:9, section 06
    - purpose: deterministic, paginated search
    - content: SPA builds filters (keyword, level, dept, semester, course, PQ toggle) -> FastAPI gateway + Firebase -> HMAC-signed dispatch -> Data Worker -> O(1) keyset pagination on D1 SQLite -> max 50 items + base64 cursor
    - route: SVG hand-authored, as built. priority: P3
34. **nuesa-academia:06 ANALYTICS FLOW**
    - id/file: `nuesa-academia-06`, exists; type: diagram, 16:9, section 06
    - purpose: cache-then-query pattern
    - content: /api/analytics/lms -> Cloudflare Cache API check (max-age 300s) -> hit returns cached payload; miss runs six D1 SQL queries in one Promise.all -> assemble LMS payload -> save cache -> stream; any mutation invalidates the cache key
    - route: SVG hand-authored, as built. priority: P3
35. **nuesa-academia:07 COVERAGE HEATMAP**
    - id/file: `nuesa-academia-07`, exists; type: chart, 16:9, section 06
    - purpose: the coverage story (which of 426 courses have materials)
    - content: matrix of 9 departments (AAE, BME, CHE, CVL, COE, EEE, MEE, MCT, PTE) x 5 levels (100-500) covering 426 courses; highlight high-density core courses, departmental distributions, prioritized elective ingestion targets
    - style: the second hybrid-style file (largest, 13.9 KB, richer fills than spec); re-author flatter if it ever reads noisy; keep values exact (no invented per-cell counts)
    - route: SVG hand-authored. priority: P3
36. **NUESA dashboard capture (homepage + case hero)**
    - file: `nuesa-academia.jpg`, /projects/ (exists; homepage spread + case hero)
    - type: screenshot, 16:10 frame
    - purpose: the only homepage imagery allowed by the design system ("verified NUESA dashboard screenshot")
    - content: live dashboard, syllabus coverage view, production data; live URL https://academia.nuesaabuad.ng
    - route: captured from live app. priority: P2 refresh (re-capture if the dashboard UI has changed since commit)

### 2.7 awun (accent: terracotta) - /projects/awun

37. **awun:01 SYSTEM ARCHITECTURE**
    - id/file: `awun-01`, exists; type: diagram, 16:9, CH. 01 "The System"
    - purpose: capstone opener; one stack, many providers
    - content: browser clients -> Cloudflare Pages + API proxy -> FastAPI on Google Cloud Run -> Cloudflare D1, R2, Vectorize, Firebase Auth, Paystack, Resend; annotate the three rules: money in kobo, HTTP 409 OUT_OF_STOCK blocks checkout link creation, reserve-on-link / consume-on-pay / release-on-cancel
    - route: SVG hand-authored, as built. priority: P1 (capstone hero)
38. **awun:02 ORDER STATE MACHINE**
    - id/file: `awun-02`, exists; type: diagram, 1:1, CH. 01
    - purpose: order lifecycle correctness
    - content: NEW -> PROCESSING -> FULFILLED (terminal); CANCELLED reachable from NEW or PROCESSING; cancel triggers stock release
    - route: SVG hand-authored, as built. priority: P2
39. **awun:03 MARKETPLACE FLOW**
    - id/file: `awun-03`, exists; type: diagram, 21:9, CH. 02 "The Marketplace"
    - purpose: the no-cart, link-first flow
    - content: VENDOR PICKS -> LINK + STOCK RESERVED -> WHATSAPP SHARE -> BUYER PAYS -> WEBHOOK / VERIFY -> ORDER -> PAYOUT (vendor subaccount); include checkout link statuses
    - route: SVG hand-authored, as built. priority: P2
40. **awun:04 SEARCH PIPELINE**
    - id/file: `awun-04`, exists; type: diagram, 16:9, CH. 03 "The Intelligence Layer"
    - purpose: multimodal fusion + self-healing index
    - content: text + image embeddings fused, L2-normalized to 256 dims (MTEB 66.19 @ 256 vs 68.17 @ 1536), upserted to Vectorize; query execution; degraded fallback path in D1; self-heal on boot (deleted index recreated, dimension mismatch triggers delete + recreate)
    - route: SVG hand-authored, as built. priority: P2
41. **awun:05 DATA MODEL**
    - id/file: `awun-05`, exists; type: diagram, 16:9, CH. 03
    - purpose: relational rigor under commerce constraints
    - content: 10 Cloudflare D1 tables across Catalog, Commerce, Outbox domains; atomic stock reservation tracking; money in integer kobo; webhook event idempotency
    - style: second hybrid-style file; re-author flat if touched
    - route: SVG hand-authored. priority: P3
42. **awun:06 STATEMENT BUDGET CHART**
    - id/file: `awun-06`, exists; type: chart, 16:9, CH. 04 "The Infrastructure"
    - purpose: "statement count is latency" made visible
    - content: before -> after bar pairs from the enforced budget table: Dashboard load 23-24 -> 10 (3 calls -> 1); Inventory list (20 products) 62 -> 5; Paystack webhook (new payment) 14 -> 12; verify paid-commit 13 -> 10; caption: each query is one HTTP round trip over the worker boundary, enforced by tests in CI
    - route: SVG hand-authored, as built. priority: P2
43. **awun:07 COST CURVE**
    - id/file: `awun-07`, exists; type: chart, 16:9, CH. 04
    - purpose: honest infrastructure economics
    - content: verified monthly operating expense bands from launch to 5,000 active vendors: ~$0-2 (launch), ~$2-15 (500 vendors), ~$15-65 (5,000 vendors); Cloud Run minScale 0 / maxScale 3 / 512 MiB; show bands, not fake precision
    - route: SVG hand-authored, as built. priority: P3
44. **awun:08 WEBHOOK SEQUENCE**
    - id/file: `awun-08`, exists; type: diagram, 16:9, CH. 04
    - purpose: payment integrity under race conditions
    - content: inbound Paystack webhook -> HMAC-SHA512 raw-byte verify -> idempotent event lock in D1 -> atomic stock decrement -> order + email outbox commit -> 200 OK; note the changes=0 guard preventing double orders
    - route: SVG hand-authored, as built. priority: P2

### 2.8 Platform imagery (genuinely missing; these are the new work items)

45. **OG-HOME: homepage share image**
    - suggested file: og-home.png (1200x630) -> public/og-home.png; reference from index.html og:image + twitter:image (replacing image.png)
    - type: diagram, aspect 1.91:1, meta/crawler only
    - purpose: link previews in Slack/WhatsApp/LinkedIn; currently every URL shares the same stale image
    - content: Swiss poster treatment: white canvas, ink type, blue accent. "DAUDA NASIR" + "FULL STACK SOFTWARE DEVELOPER", plus a hairline index strip of the six project titles with their years; optional single accent square. No photo (hero rule: no imagery)
    - style: pure Swiss, no shadows, radius 0-4px; text must pass large-text contrast on export
    - route: SVG hand-authored -> PNG export (raster required: crawlers do not render SVG for og:image). Reuse the same script to batch the 7 case variants
    - priority: P1 (top remaining gap)
46. **OG-CASE-01..07: per-case-study share images**
    - suggested files: og-soiling-detection.png, og-traks.png, og-engineering-hub.png, og-elegant-radiance-luxe.png, og-rag-data-pipeline.png, og-nuesa-academia.png, og-awun.png (1200x630) -> public/
    - type: diagram, 1.91:1, meta/crawler only
    - purpose: each EXPLORE PROJECT link shared by the owner or viewers previews with its own title and accent
    - content: per case: case title + kicker + one headline metric from caseStudies.ts (soiling: 99.98% XGBOOST ACCURACY; traks: <500ms vector search; engineering-hub: ~142K questions / 9 departments; elegant-radiance-luxe: $0.00/mo baseline; rag: 2,000+ PDFs -> 1M+ chunks; nuesa: 2,111 PDFs / 426 courses / 9 departments; awun: system facts only, no metrics) + that page's accentClass color as the single accent
    - style: same template as OG-HOME, accent swapped per case, no second hue
    - route: SVG hand-authored template -> batch PNG export
    - priority: P1 for awun/engineering-hub/rag (most-shared), P2 for the rest
    - implementation note (for a future code card, not this one): CaseShell must inject per-route og:title/og:description/og:image/twitter tags; today it only sets title/description/canonical
47. **FAVICON-SET: full icon set**
    - suggested files: favicon.svg (already effectively exists as data URI; extract to file), favicon-32.png, favicon-16.png, apple-touch-icon.png (180x180), android-chrome-192.png, android-chrome-512.png, site.webmanifest -> public/
    - type: logo, square
    - purpose: browser tab / bookmark / PWA identity; iOS home-screen currently falls back to a screenshot crop
    - content: the existing mark (white field, 18x18 blue #2563EB square centered in 32x32) rendered at each size; consider ink-on-white variant for dark browser chrome
    - route: hand-authored micro-SVG -> exported PNGs. priority: P2
48. **NOT-404: optional 404 art**
    - suggested file: handled inline in a future 404 component, not as an asset file
    - type: diagram (typographic), any
    - purpose: polish only; the current 404.html is a deliberate SPA redirect stub and real asset 404s must stay visible as 404s
    - content: "404 / WRONG ADDRESS" mono + hairline, Swiss only
    - route: hand-authored SVG/typographic. priority: P3, only if a real 404 page is ever added
49. **IMAGE.PNG AUDIT: current OG image**
    - file: public/image.png (exists, referenced by index.html only)
    - type: screenshot/photo (content unverified: binary, not rendered in this audit)
    - purpose: the live share image for every route today
    - action: inspect visually; if it predates the v2 Swiss redesign it should be replaced by OG-HOME (item 45) rather than kept; keep the filename or add og:image:width/height when replacing
    - priority: P1 (same work item as 45)

---

## 3. Orphan and duplicate cleanup list (REPORT ONLY, nothing was deleted)

| File | Finding | Evidence | Recommendation |
|---|---|---|---|
| public/projects/elegant-randiance-luxe.png | Byte-identical duplicate of elegant-radiance-luxe.png (typo filename) | md5 both ffcb2647a2cfc958890a2cc0b563bb93 | Delete the typo file; keep the correctly spelled one (referenced twice: Projects grid + ERL case hero) |
| public/projects/rag-pipeline.webp | Unreferenced; rag-pipeline.png is the used asset | 0 references in src/ + index.html | Delete, or adopt as optimized variant of rag-pipeline.png and switch the reference |
| public/projects/traks-app.png | Unreferenced | 0 references | Delete (TRAKS has no gallery; case page is diagram-led) |
| public/projects/traks-logo.png | Unreferenced | 0 references | Delete or wire into the TRAKS case hero if a logo lockup is ever wanted |
| public/projects/engineering-hub-logo.svg | Unreferenced; engineering-hub-logo.png is the referenced logo | 0 references | Delete |
| public/logos/mysql.svg | Unreferenced tool logo | 0 references in src/ (other 11 logos have 2 refs each: site.ts + Projects.tsx) | Keep only if MySQL appears in a future stack grid; otherwise delete |
| public/logos/oracle-cloud.svg | Unreferenced tool logo | 0 references | Same as above |
| public/logos/vite.svg | Unreferenced tool logo | 0 references (TAILWIND maps to react.svg in Projects.tsx; vite has no mapping) | Same as above |
| public/image.png | NOT an orphan: it is the live og:image/twitter:image for all routes | index.html lines 22, 31 | Keep until OG-HOME replaces it; then audit content staleness (item 49) |
| public/assets/diagrams/*.svg | All 40 referenced: every file has a DIAGRAM_REGISTRY entry (the 6 engineering-hub files are additionally rendered as inline React components on that page) | primitives.tsx registry + grep | Keep all |
| public/projects/soiling-*.jpg (3) | All referenced by SoilingCaseStudy GALLERY | SoilingCaseStudy.tsx GALLERY | Keep |
| public/projects/1.png..8.png | Referenced by EH gallery + site.ts | grep | Keep; refresh content (item 17) |

Duplicate-prevention note: the byte-identical ERL pair happened via a typo'd upload. A pre-commit check that fails on unreferenced files under public/projects/ and public/logos/ would catch the next one (future tooling card, not this audit).

---

## 4. Recommended production order (maximum recruiter impact first)

All 40 diagram slots are already built, so "production order" now means: close the platform gaps, refresh the aging captures, and normalize the three stylistic outliers. Top 10:

1. **OG-HOME** (item 45): one template, replaces the stale every-route share image. Highest visibility per effort.
2. **OG-CASE for awun / engineering-hub / rag-data-pipeline** (item 46): the three most likely shared case routes; same template, three renders.
3. **OG-CASE for soiling / traks / nuesa / ERL** (item 46): completes the set; pair with the CaseShell OG-injection code card.
4. **EH gallery refresh, 1.png..8.png** (item 17): recapture from production build 1.0.0+52; stale screenshots are the single biggest credibility risk on the strongest case page.
5. **Favicon set + site.webmanifest** (item 47): small, permanent, visible in every tab.
6. **NUESA dashboard recapture** (item 36): homepage-adjacent imagery must match the live app.
7. **Hybrid-style normalization, nuesa-03** (item 31): re-author in flat Swiss to match the other 39.
8. **Hybrid-style normalization, awun-05** (item 41): same.
9. **Hybrid-style normalization, nuesa-07 heatmap** (item 35): same, keep data exact.
10. **Optional**: EH web capture (item 18) + 404 art (item 48) only if a real 404 page ships.

Explicitly do NOT spend time on: new case-study diagrams (all 40 shipped), hero/about imagery (locked typographic, no image), stock photography (banned by the design system), dark-mode variants (light-only locked 2026-08-15), mobile-specific crops (object-contain + aspect boxes handle it).

---

## Appendix: verification log (commands and outcomes, this run)

- `git status --short` in repo root: no modified tracked files; the audit doc is the only file this task created.
- `git log --oneline -- public/assets/diagrams`: c3ec98e "refactor(diagrams): reconstruct schematics for RAG, AWUN, and Academia with zero overlaps" (21 files), 86ced51 "feat(cases): audit dossiers, eliminate unverified claims, wire all Swiss schematics" (adds ERL 01-03, nuesa 01-04/07, rewires traks/rag), e7939e4 "feat(case-studies): add Engineering Hub vector diagrams", e3b5090 "feat: add AWUN case-study diagrams".
- `ls public/assets/diagrams`: 40 SVGs, sizes 2.6-14.0 KB, all with `<title>`/`<desc>` extracted in this run (source of every content description above).
- Slot declarations counted in `src/data/caseStudies.ts`: 37 section-level diagram entries + 3 heroDiagram entries (soiling, traks, RAG; Engineering Hub, ERL, NUESA and AWUN declare no heroDiagram) = 40 unique slot ids matching the 40 files 1:1. The dispatcher brief's "37 slots" counted section entries only; the 3 hero slots and the 3 ERL additions bring the total to 40.
- `grep -rn "pending: true" src/`: zero matches (only the explanatory comment in primitives.tsx).
- `md5sum` on the two ERL PNGs: identical, duplicate confirmed.
- Logo/project reference matrix: 11 of 14 logos referenced (2 refs each); mysql/oracle-cloud/vite = 0 refs. Projects dir: 5 unreferenced files as listed in section 3; all other PNGs/JPGs referenced.
- `grep` index.html: og:image + twitter:image both point at https://raregazzetto.me/image.png; favicon is a single data-URI SVG; no manifest link.
- CaseShell.tsx useEffect: sets document.title, meta description, canonical only; no OG mutation.
- public/404.html: SPA-redirect script only.
- Dark mode: no `dark:` / `prefers-color-scheme` hits in src/; DESIGN-SYSTEM section 9 locks light-only.
- EH screenshot dates: `git log -1` on 1.png..8.png all 2026-08-16 (65f3ccf).
