# Cero Yuyo handoff

Snapshot: 2026-12-11. Read PROJECT.md first, then AGENTS.md and DESIGN.md. Evidence comes only from this repository and this thread. Historical results below are not checks rerun for this documentation task. Anything without evidence is UNVERIFIED.

## Start safely

Work only in this repository on main. Run `git remote -v`, `git branch -a`, `git status`; stop if origin is not Dev-Gus/cero-yuyo or the tree is dirty. At handoff start, main was clean at e3d261a91b35e20518ba191f803a72b6a5e1b515, two commits ahead of local origin/main (e7a288bb602eb122fb1c012ac3da2a4353a86ddc). No fetch was done; remote server state is UNVERIFIED. Never access another project for reference.

The site serves only the city of Tacuarembó. Authorized services include canteros, but current code has four separate services and mentions canteros in descriptions only. Exact copy for a dedicated entry is UNVERIFIED. Do not add it without a content task. Never mention chainsaw work on the site. Keep noindex until the owner explicitly changes that decision.

## Run, build and check

From the repository root, use Node 24.22.1 (`.node-version` and documented Cloudflare NODE_VERSION); package.json requires >=22.23.4. Use the committed lockfile.

```sh
node --version
npm --version
npm ci
npm run dev
```

For production-output verification, stop the development server you started, then:

```sh
npm run build
npm run check
npm run preview -- --host 127.0.0.1 --port 4326
```

Build writes dist/. Check is astro check; historically it returned zero errors/warnings/hints. There is no npm test script or committed browser test harness. QA artifacts live in ignored .qa/ and may be absent in a fresh checkout. Do not install new project dependencies merely to recover those artifacts. Do not replace occupied servers or terminate processes you did not start.

Latest restored application checks used Node 26.13.1. Earlier tasks passed on 24.22.1; latest form/performance code on pinned Node is UNVERIFIED by that investigation. Recheck before release rather than assuming compatibility from older results.

## Functional and visual verification

Verify actual built output, not only the dev server:

1. Home 200, unknown route 404, favicon available; one H1; Spanish content; originals not served. Home and 404 retain noindex, no sitemap file/link; robots.txt allows crawling with `User-agent: *` and empty `Disallow:`. Do not add `Disallow: /`: crawlers need to read noindex.
2. Compare content, all five existing WhatsApp URLs/messages, image alt/srcset/dimensions/priorities, metadata and photo order with the baseline. Hero is eager/high priority; other photos lazy. Canteros mismatch is an existing documented issue, not a newly failing content regression.
3. Check 320/360/390/430/768/1024/1280/1536px for overflow and overlap; review mobile/desktop screenshots. Check skip link, focus order, native range arrows/Home/End, pointer drag and vertical touch scrolling, reduced-motion preference including changes while open, and no-JavaScript visibility of content/both photos/form alternative.
4. Form: required fields and phone validation, first-error focus, optional message; missing/placeholder/malformed keys block submission and captcha loading. With mocked valid public configuration, verify captcha only on interaction, token expiry/error, honeypot, provider/HTTP/network/JSON/20-second timeout failures, retained input, fresh-token retry, duplicate blocking and success focus. Verify accented/multiline WhatsApp encoding and voluntary click continuation.
5. Intercept provider POSTs locally for functional tests; do not submit real requests as a side effect. Previous .qa/quote-verify.mjs intercepted all 11 POST attempts; results .qa/quote-verification.json. No real Web3Forms key exists; both values in src/data/quote.ts are placeholders. Captcha provider enforcement, real challenges, recipient/inbox delivery and actual WhatsApp app handoff remain UNVERIFIED.

## Lighthouse measurement and variability

Target mobile Performance 95+, Accessibility 100, Best Practices 100. Intentional noindex reduces SEO (69 in current historical batches); it stays enabled.

Historical controlled setup: production dist served locally at http://127.0.0.1:4326/, same repository root/dependencies, Node 26.13.1, Lighthouse 13.6.0, HeadlessChrome 158 (recorded Chrome 158.0.8127.108). Default mobile simulation: 412x823, DPR 1.75, simulated 150ms RTT / 1638.4 Kbps, CPU slowdown 4. Fresh Chrome profile and cold storage for each run, unchanged launch flags `--no-sandbox --disable-gpu --no-first-run --no-default-browser-check`. No concurrent builds or functional browser tests. Form placeholders meant no initial provider requests; configured-provider performance is UNVERIFIED.

Build the parent e7a288b and current application 7d8828c in the same root/environment, without switching away from main or leaving source changes behind. The old local snapshot automation is not a portable supported workflow; inspect before reuse. A nested-source build comparison was discarded because Tailwind emitted different CSS. Match actual root build HTML/CSS hashes before accepting comparisons. Record exact versions/settings, build hashes, CPU benchmarkIndex, LCP/TBT/CLS, warnings, all individual scores and medians. Alternate parent/current, at least three runs each, with fresh profiles. Keep all poor runs. Do not relax throttling or hide host variability.

For a fresh manual baseline, serve the production preview above. The following is a proposed portable CLI invocation matching the recorded principal settings, not a command executed in this documentation task; confirm exported report configSettings and Chrome version before comparing. Use a unique report prefix for each of at least three serial runs and a fresh profile per run; the historical local launcher scripts explicitly created separate userDataDir paths.

```sh
npx --yes lighthouse@13.6.0 http://127.0.0.1:4326/ --form-factor=mobile --throttling-method=simulate --screenEmulation.mobile=true --screenEmulation.width=412 --screenEmulation.height=823 --screenEmulation.deviceScaleFactor=1.75 --throttling.rttMs=150 --throttling.throughputKbps=1638.4 --throttling.cpuSlowdownMultiplier=4 --only-categories=performance,accessibility,best-practices,seo --chrome-flags="--headless --no-sandbox --disable-gpu --no-first-run --no-default-browser-check" --output=html --output=json --output-path=.qa/handoff-mobile-1
```

Create .qa/ inside the repository if absent. Lighthouse is temporary tooling, not a dependency/lockfile change. Historical .qa/quote-release-lighthouse.mjs uses local cache paths and is not usable unchanged on a clean clone. Exact end-to-end portability of the command above is UNVERIFIED. Retain HTML/JSON and traces when investigating; record deviations from the controlled setup.

| Batch | Performance runs | Median | Meaning |
| --- | --- | --- | --- |
| Form release | 93 / 90 / 98 | 93 | Target missed |
| Controlled parent e7a288b | 98 / 99 / 99 | 99 | Same-root baseline |
| Controlled current 7d8828c | 97 / 98 / 97 | 97 | Target reached in this batch |
| Reverted reveal experiment, first batch | 90 / 91 / 88 | 90 | Rejected |
| Later unchanged current control | 99 / 92 / 90 | 92 | Target not reproduced |
| Later interleaved experiment | 97 / 91 / 99 | 97 | Does not justify shipping |

Controlled parent/current Accessibility and Best Practices were 100 throughout; CLS 0. Median TBT 105/151ms and LCP 2034/2260ms (parent/current). CPU benchmarkIndex shifted from 1405–1421.5 to 737–1352 in later series despite unchanged settings. Host throughput materially confounds conclusions. Do not claim 95+ is consistently solved or production verified.

Trace analysis found the existing reveal startup's getBoundingClientRect forcing whole-document layout (~84ms parent / ~89ms current, 276/299 layout objects); form module execution was about 1ms. Replacing the read with IntersectionObserver's asynchronous geometry removed module forced layout but caused 12 rather than 10 initial requests (~280KB extra). That experiment was fully reverted. Next proposed investigation, after stable-host reproduction: offscreen service/gallery layout with reserved geometry, preserving image scheduling and accessible fallbacks. It is not implemented.

Local evidence, if present: .qa/perf-lab/root-summary-parent-current.json, root-summary-fixed.json, control-summary-current-fixed.json, root-trace-analysis.json, root-{parent,current}-{1,2,3} reports/traces, restored-{build,check}.log; .qa/quote-release-lighthouse-summary.json. These ignored files are not shipped with Git. PROJECT.md retains historical summaries if they are missing.

## Configuration and content map

| Path | Purpose |
| --- | --- |
| src/data/site.ts | Typed Spanish copy, services, real photo selection/order/alt, phone/message, INDEXABLE=false, SITE_URL, social metadata |
| src/data/quote.ts | Public placeholder keys, form fields/options and WhatsApp introduction |
| src/lib/quote.ts; src/lib/request-form-client.ts | Form validation/payload/WhatsApp helpers and browser submission/captcha state |
| src/pages/index.astro | Home composition and progressive reveal initialization |
| src/components/BeforeAfter.astro | Native range comparison and fallback |
| src/components/RequestForm.astro | Form markup, notices and fallback |
| src/lib/whatsapp.ts; src/components/WhatsAppLink.astro | Shared contact URL and links |
| src/components/PageHead.astro | Shared metadata/SEO; home LocalBusiness catalog follows service data |
| src/pages/404.astro; robots.txt.ts; [sitemap].xml.ts | 404 and conditional indexing endpoints |
| src/styles/global.css; DESIGN.md | Design tokens, layout, motion/accessibility decisions |
| src/assets/photos/; public/ | Processed page photos; favicon/social JPEG and static assets |
| scripts/optimize-photos.mjs; scripts/generate-social-image.mjs | Manual image processing, not part of build |
| astro.config.mjs; tsconfig.json; package.json; package-lock.json | Static output/Tailwind, strict TypeScript, scripts and pinned dependencies |
| .node-version; wrangler.jsonc | Deployment Node and Workers static assets configuration |

SITE_URL is https://cero-yuyo.tacuaralab.workers.dev, the common canonical/social/JSON-LD/sitemap base. Changing it or INDEXABLE requires rebuilding; neither is changed for this handoff. README contains the provider setup procedure; dashboard configuration/credentials are UNVERIFIED and no secret belongs in Git.

## Deploy flow and approval boundary

Repository documentation describes a Cloudflare Git connection to this repository. Worker name cero-yuyo, NODE_VERSION=24.22.1, build `npm run build`, output dist/, manual command `npx wrangler deploy`; wrangler.jsonc serves only static assets and uses `not_found_handling: "404-page"`. No custom domain is documented. The currently deployed commit, live responses, dashboard build settings and current automatic branch trigger are UNVERIFIED; no hosting access or deployment was performed in this task.

1. Complete authorized changes on main, update PROJECT Status, run relevant checks, inspect diff, commit and report the hash/files/checks/mobile Lighthouse/unverified items.
2. Do not push until the owner sends exactly `Approved: push commit <hash> to origin <branch> (<repo>)`, matching the concrete commit, main and Dev-Gus/cero-yuyo. Old approval does not cover new commits. No approval exists for this handoff push.
3. After matching approval, verify the intended commit/branch/repo and push only that authorized change. A push may trigger Cloudflare; confirm the actual deployment result and deployed version separately. An origin/main ref is not deployment evidence.
4. A manual deployment requires explicit authorization, authenticated Cloudflare access and a verified build; then the documented command is `npx wrangler deploy`. Do not run it merely to inspect configuration. Record deployed version/URL, verify home/404/assets/noindex and mobile behavior on the live site; mark anything unavailable UNVERIFIED.

## Gotchas learned the hard way

- Private photos-originals/ must remain ignored, unchanged, uncommitted and unserved. Build uses committed processed assets and needs no originals. Review both sides before publishing a pair. Job2 in processed naming is original trabajo3; job3 is trabajo6; job4 is trabajo8. Original pair 2 is excluded for a readable house number; do not restore an old temporary exception.
- Image optimization is manual, uses existing sharp and strips metadata after applying EXIF orientation. See README for `node scripts/optimize-photos.mjs`, `--services`, `--verify-dist` and social-image generation. Do not regenerate photos for unrelated documentation tasks. Page pairs preserve matching geometry; social preview has its own intentional centered crops.
- Historical Windows npm ci reported EPERM cleanup issues; temporary-copy installation attempts also failed in an earlier task. Do not assume another directory fixes it, alter the lockfile casually or touch another project. Record the actual failure and unverified checks.
- Outdated historical Status entries mention no client scripts, five services or scaffold-only work. They describe past commits. Current source and the handoff snapshot describe four separate services and minimal form/comparison/reveal JavaScript. Owner-authorized canteros is pending implementation.
- Keep DESIGN.md decisions: no new marketing copy, no fake testimonials/jobs, no stock jobs, no prices, no public email, no coming-soon promises. Tacuara Lab credit stays honest. Preserve photo privacy and no-JavaScript/reduced-motion/keyboard behavior during performance work.
- This handoff is documentation only. Build/check/browser/Lighthouse were not rerun; diff scope/whitespace and Git checks are the relevant new checks. No push or deployment is authorized by creating the pack.
