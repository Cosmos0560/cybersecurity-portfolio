# Phase reports

## Phase 0: audit and plan (2026-12-17)

**Changed:** created `.gitignore`, `CLAUDE.md`, `PLAN.md`, `docs/AUDIT.md` and this file. Site files untouched. `graphify-out/` was generated and is git-ignored.

**Checks**
| Check | Result |
|---|---|
| Secret scan | Token at `script.js:8`, chat ID at `script.js:9`, both unused. Nothing else found. |
| HTTPS, DNS, redirects | All as expected |
| Lighthouse mobile, live site | 93 / 95 / 100 / 100 |
| Repositories | All 9 exist and are public. 7 have a release. `home-soc-lab` is nearly empty. |
| Target repo | Exists, public, empty |
| Links | Credly, certificate and GitHub return 200. LinkedIn blocks bots (999). |

**Not verified**
- Whether the Telegram token is really revoked (not tested on purpose).
- The contents of the SAL1 certificate PDF.
- The TryHackMe profile link (rate limited, 429) and LinkedIn. Check both in a browser.
- CI status of the repositories (GitHub API limit reached for most of them).

**Decided:** publish only `site/` (2026-12-17).

**Open questions:** five, listed in PLAN.md (2 to 6).

**Manual steps for you:** none yet. Answer the questions and approve the plan to start Phase 1.

## Phase 1: secure migration, local part (2026-12-17)

**Status:** local preparation done. Commit, push, Netlify relink, old repo and branch steps are still to do (owner).

**Changed**
- `script.js`: removed the unused Telegram object, its comment and one blank line (old lines 5-11). Nothing else.
- Moved `index.html`, `style.css`, `script.js` and `photos/` into `site/`. Line numbers and paths in docs/AUDIT.md refer to the files before this change.
- Added `.gitattributes`, `README.md` and `netlify.toml` (`publish = "site"`, no build command).

**Checks**
| Check | Result |
|---|---|
| Token pattern in the whole folder | CLEAN |
| `TELEGRAM` / `chatId` in `site/` | CLEAN |
| Compared with the live files | `index.html`, `style.css` and the favicon identical. `script.js` differs only by the removed block. |
| Rendering, local vs live, 375 and 1440 px | Identical size, position, colour and font for 367 elements (typewriter line and cursor excluded, because they move) |
| Console | No messages, local or live |

**Not checked yet:** anything on Netlify or GitHub, because nothing has been pushed.

**Open questions:** PLAN.md 2 to 6. None blocks the push. Question 5 (Netlify plan) is best answered before it.

**Manual steps for you:** PLAN.md, Phase 1, steps b) to f), in order. Stop if a check does not give the expected result.

## Phase 1: secure migration, owner part (done 2026-12-17)

**Status:** done. Recorded on 2026-12-19 from the owner's report.

- Clean repo Cosmos0560/cybersecurity-portfolio, `main` at f0aa6dd (one clean commit).
- Netlify project cs-portfoliosite (owner team "Student-Accaunt") deploys from it: production branch `main`, build command empty, publish directory `site`.
- Verified by the owner: yakubov.codes 200, www → apex 301, 0 secrets in the live `script.js`, every repo-only file 404, console clean.
- The old YaKuBoVO/cybersecurity-portfolio is private.
- Branch deploys: `redesign`. The preview https://redesign--cs-portfoliosite.netlify.app works.
- Netlify plan is Free legacy, so credit costs do not apply. The owner never clicks "Publish deploy" on branch deploys.

## Phase 2: data model, i18n build, skeleton, design system (2026-12-19, branch `redesign`)

**Start of session:** `/graphify .` run: 117 nodes, 164 edges, 9 communities. Its health check flagged 30 dangling-endpoint edges, so the graph is usable but incomplete. Branch `redesign`. `git status` listed one untracked file, `AGENTS.md`: a Codex copy of CLAUDE.md. The owner chose to mirror the Step 0 edits into it, then asked to delete it. **It was deleted** (it was never in git, so it cannot be restored), and `AGENTS.md` was added to `.gitignore`.

**Changed**
- Docs: CLAUDE.md (§3 hard rules, §4 Phase 1 infrastructure, legacy plan, §6 font decision, §7 replaced with the new source of truth, §8 note), PLAN.md (phases 1–3, answered questions), README.md (build + template syntax), new docs/FACTS-CHECK.md and docs/ADDING-CONTENT.md, Phase 1 entry above.
- Data: `data/projects.json` (7 released + soc-home-lab in progress), `data/certifications.json` (2 earned, 3 learning), `data/ctf.json` (CyberKent 4.0).
- Build: `src/template.html`, `locales/{en,ru,uz}.json` (RU/UZ = `TODO(phase4): …` except proper names), `scripts/build.mjs`, `scripts/build.test.mjs` (23 tests), `scripts/index.js` (lets `node --test scripts/` work on Node 24, where a folder argument resolves to its index.js).
- Site: generated `site/index.html`, `site/ru/index.html`, `site/uz/index.html`; `site/assets/css/main.css`, `site/assets/css/nojs.css` (loaded via `<noscript>`, shows the nav without JS), `site/assets/js/main.js` (menu only), `site/assets/img/favicon.svg`, `site/assets/fonts/` (5 woff2 subsets + 3 OFL licenses, from `@fontsource-variable` 5.3.x via `npm pack` into a temp folder), `site/_headers`.
- Deleted: `site/style.css`, `site/script.js`, `site/photos/`.

**Checks**
| Check | Result |
|---|---|
| `node --test scripts/` | 23/23 pass |
| `node scripts/build.mjs --check` | pass. TODO(phase4): EN 0, RU 125, UZ 125. TODO(owner) in rendered HTML: 0; in `data/` notes: 4 |
| No horizontal scroll, 375 / 768 / 1440 px, `/` `/ru/` `/uz/` | pass (scrollWidth = clientWidth on all 9) |
| Mobile menu: open, Escape (focus back to button), close on link click | pass |
| No JS (sandboxed iframes, scripts disabled, 375 px, `/` and `/ru/`) | pass: nojs.css loads, button hidden, 6 nav links + 3 language links visible, no overflow |
| Keyboard | Skip link first, visible 2px #4DA3FF focus ring on links, buttons and fields |
| Console | 0 messages on all three pages |
| CSP (local server that sends `site/_headers`) | 0 violations from our files on all three pages. A deliberate inline `<style>` was blocked and logged, so the check works. `frame-ancestors 'none'` blocked framing. |
| External requests | 0 (only same-origin CSS, JS and fonts). EN/UZ load 3 preloaded fonts, RU loads Inter Latin + Cyrillic + mono Latin, and no Space Grotesk. |
| Fonts (cmap read from each woff2) | Inter + Space Grotesk Latin have U+02BB (oʻ gʻ). Inter + JetBrains Mono Cyrillic have А–я, Ёё. **JetBrains Mono Latin lacks U+02BB**: removed from its unicode-range, so it falls back to the system mono font. → and ↗ are in none of the subsets: arrows in text fall back to a system font, and external links use an SVG icon. |
| Contrast (WCAG, bg #05080F / card #0A0F1A) | text 16.87 / 16.13; heading 18.50 / 17.69; secondary 8.96 / 8.57; muted 7.14 / 6.83 (code block 6.98); accent #4DA3FF 7.63 / 7.30; accent-light 11.05 / 10.56; amber-light 10.97 (card); hero lead 10.79; chip text 11.50; button text on accent 7.24 (hover 8.61). Non-text: field border #4F6C94 3.64, focus ring 7.63. All ≥ 4.5:1 (text) / ≥ 3:1 (non-text). |
| soc-home-lab card | 0 links and no `soc-home-lab` repo URL in any page |
| Forbidden-name grep on `site/` | NONE FOUND |
| Secret scan (whole repo) | CLEAN |
| Inline style/script/handlers in generated HTML | none |
| Lighthouse | not run (optional). Run it on the branch URL in Phase 3. |

**Facts (docs/FACTS-CHECK.md):** release dates, rule counts, model names, attack-success numbers and coverage all match the READMEs. Release dates are the tag dates in Tashkent time. Not found in any public source, so **left off the site**: SAL1 score 985/1000, SEC1 date/link, ai-security-assistant "2759 tests", web-security-lab "1987 tests" and "98.10% branch coverage". The ai-security-assistant README names the model "Claude Haiku 5.5" (`claude-haiku-5-5`), and that name is used.

**Notes**
- The contact form is markup only (`method="post"`, no action, no Netlify attributes). On the branch preview, Send posts to the page itself and nothing is delivered until Phase 6.
- Phase 7 still needs: OG image, `twitter:card` → `summary_large_image`, robots.txt, sitemap.xml, 404.html.
- If the Netlify preview toolbar ("Netlify Drawer") is injected into branch deploys, its inline code is blocked by the CSP. Those errors are not ours. To turn it off: Netlify → Project configuration → Build & deploy → Collaboration (or "Deploy Previews") → Netlify Drawer / Deploy Preview toolbar → disable (verify the label in the current UI).

**Open questions for the owner**
1. SAL1 score 985/1000: is there a public page (TryHackMe certificate or profile, Credly) that shows it? Without one it stays off.
2. SEC1: the date and a public link (TryHackMe certificate URL)?
3. "2759 tests" (ai-security-assistant v1.1.0) and "1987 tests / 98.10% branch coverage" (web-security-lab v1.0.0): where are they published? Without a source they stay off.
4. soc-log-analyzer release date: shown as 2026-11-16 (Tashkent time; UTC 2026-11-15). OK?
5. ~~Netlify login email in CLAUDE.md?~~ Removed at the owner's request (2026-12-19). CLAUDE.md now says "owner's Netlify account (email not stored in repo)".

**Manual steps for the owner:** review `git status`, commit and push `redesign` (commands in the session's final report), then check https://redesign--cs-portfoliosite.netlify.app at 375, 768 and 1440 px.

## Phase 3: smoke effect (2026-12-19, branch `redesign`)

**Start of session:** branch `redesign`. `git status` first showed two uncommitted edits from Phase 2 (Netlify email removed from CLAUDE.md and this file). The owner committed and pushed them (`d0c69ab`), and the tree was clean before work started. `/graphify .`: 216 nodes, 333 edges, 24 communities. Its health check flagged 39 dangling-endpoint edges, 3 self-loops and 11 collapsed edges, so the graph is usable but incomplete.

**Changed**
- Step 0 docs: PLAN.md and CLAUDE.md §10 have the new phase order (3 smoke · 4 English polish, CV, links, owner TODOs · 5 RU + UZ · 6 Get In Touch + Forms · 7 SEO, favicons/OG, final headers, DOMAIN.md · 8 QA and launch). Phase 8 now launches with a **squash merge** of `redesign` into `main`, then deletes `redesign` (commands in PLAN.md).
- New `site/assets/js/smoke.js`: vanilla port of the reference WebGL fluid simulation (splat → curl → vorticity → divergence → pressure ×20 → gradient subtract → advect velocity → advect dye → display), with one `SMOKE` config object at the top.
- `site/assets/js/main.js`: adds `smoke.js` after the `load` event, only for `(hover: hover) and (pointer: fine)` without reduced motion. A plain `<script defer>` in the template cost about 300 ms of simulated LCP in Lighthouse, so it was replaced by this loader. The generated HTML is unchanged from Phase 2.
- `site/assets/css/main.css`: the `.smoke` slot is also `display: none` for reduced motion, `hover: none` and coarse pointers (comment updated).
- README.md: new "Smoke effect" section (how it works, the config table, how to turn it off). CLAUDE.md §6: smoke facts (colour, loading, no fallback).

**Differences from the reference**
- The dye is a single density value drawn in one colour. In the shader, opacity is `peakAlpha × min(density, 1)`, with a hard cap of 0.25. In the reference, the dye could saturate to fully opaque and shift toward white.
- `dyeDissipation` is 1.4 instead of 1.15, so the smoke is mostly gone within 2 s (see the fade times below). Everything else uses the reference values.
- No WebGL before the first mouse move. The loop really stops when idle or hidden. Textures are freed on resize, and context loss is handled. The reference ran its loop forever.

**Checks** (headless Chrome 159 with the real GPU, ANGLE D3D11, and a local Node server that sends `site/_headers`, `upgrade-insecure-requests` omitted for plain http)
| Check | Result |
|---|---|
| Smoke follows the mouse, 1440 and 768 px, `/` `/ru/` `/uz/` | pass. WebGL2 context only after the first move. Half-faded after 0.4–0.8 s, at 10 % of peak after 1.6–1.9 s, invisible after 2.6–3.0 s |
| Before the first move | pass. No `getContext` call, canvas still 300×150, 0 frames |
| Frames while idle (2 s window after the fade) | 0 on all 6 page/width runs |
| Frames while the tab is hidden (2 s) | 0 (`visibilityState` hidden) |
| Touch emulation, 375 px (`hover: none`, `pointer: coarse`) | no context, 0 frames, slot `display: none`, and Lighthouse mobile never requests `smoke.js` |
| `prefers-reduced-motion: reduce`, desktop mouse | no context, 0 frames |
| WebGL disabled (`--disable-3d-apis`) | silent: 0 errors, 0 frames, links work |
| Resize while active | canvas 1440×900 → 1200×800. 16 textures made, 8 freed (the old set) |
| Context lost, then restored | 0 frames while lost, no errors, smoke works again after the next move |
| DPR / size caps | DPR 2 at 1440×900 → 2160×1350 (1.5×). 3000×1600 @2 → 4096×2184 |
| Console errors / CSP violations / external requests | 0 / 0 / 0 on every run |
| Clickable while smoke is active | 0 of the buttons and links in view blocked (14 at 1440 px, 8 at 768 px). Contact section: 0 of 13 fields, buttons and links blocked. A real click focused the Name field and typed into it, and a real click on the "Skills" nav link went to `#skills`. Canvas: `pointer-events: none`, `tabIndex` -1 |
| `node --test scripts/` | 23/23 pass |
| `node scripts/build.mjs --check` | pass (EN 0, RU 125, UZ 125 `TODO(phase4)`; 0 `TODO(owner)` rendered) |
| Forbidden-name grep on `site/` | NONE FOUND |
| Secret scan (token pattern, TELEGRAM/chatId, key/secret/password assignments in changed files) | CLEAN |
| No `eval`, `new Function`, blob or worker URLs, `innerHTML` or `console` in our JS | none |

**Contrast over the brightest smoke** (measured pixel: premultiplied RGBA 15, 35, 64, 64, so peak alpha 0.251; composite over #05080F = rgb 18.7, 41.0, 75.2)
| Text | plain bg | bg + peak smoke | card + peak smoke |
|---|---|---|---|
| text #E6ECF5 | 16.87 | 12.22 | 15.35 |
| heading #F3F6FB | 18.50 | 13.40 | 16.83 |
| secondary #A3AEC2 | 8.96 | 6.49 | 8.15 |
| **muted #8F9BB0** (worst) | 7.14 | **5.17** | 6.50 |
| accent #4DA3FF | 7.63 | 5.53 | 6.94 |
| section label / eyebrow #8EC5FF | 11.05 | 8.01 | 10.05 |
| amber-light #F7B955 | 11.47 | 8.31 | 10.44 |
Buttons are opaque (7.24), and the header (72 % opaque) stays ≥ 6.72 for muted text. Everything ≥ 4.5:1.

**Lighthouse mobile, `/`** (local server, 5 runs each, alternating, median): before (Phase 2 commit) **82** / 100 / 100 / 100; after **81** / 100 / 100 / 100, within 2 points. LCP 1.81 s both. TBT about 700 ms in both versions, even with almost no JS, so this machine was under load. One "before" run scored 96. The absolute score is not representative: re-measure on the branch URL (PageSpeed Insights) before Phase 8.

**Screenshot** (desktop 1440, smoke active), for the owner only and not in the repo: saved in the session scratchpad as `out/phase3-smoke-1440.png`.

**Open questions for the owner**
1. Colour: #3B8CFF (the reference default, as approved) instead of the accent #4DA3FF. Keep it?
2. Fade: `dyeDissipation` 1.4 instead of 1.15, to fade within about 2 s. Keep it, or try 1.15 (slower, about 2.5–3 s)?
3. Lighthouse here was 81–82 because this machine was under load. The Definition of done needs ≥ 90: please run PageSpeed Insights (mobile) on the branch URL after pushing and send me the four scores.
4. Still open from Phase 2 (for Phase 4): SAL1 985/1000 source, SEC1 date and link, "2759 tests" and "1987 tests / 98.10 %" sources, soc-log-analyzer date 2026-11-16.

**Manual steps for the owner:** review `git status`, commit and push `redesign` (commands in the session's final report), then try the smoke on https://redesign--cs-portfoliosite.netlify.app on your PC (mouse) and phone (no smoke expected).

## Phase 4: English copy polish, CV files, link check, owner answers (2026-12-19, branch `redesign`)

**Start of session:** branch `redesign`. `git status` showed only the new `site/cv/` folder (3 PDFs added by the owner). `/graphify .` run as an incremental update: 223 nodes, 347 edges, 25 communities. Only the 2 changed code files were re-extracted. The 11 changed docs and PDFs were not re-extracted (no semantic pass this session), so they stay queued for the next graphify run.

**Step 0: owner answers (all Phase 2/3 open questions resolved)**
| Question | Answer applied |
|---|---|
| Smoke colour / fade | Keep #3B8CFF and `dyeDissipation` 1.4 (CLAUDE.md §6) |
| SAL1 985/1000 | Stays off the site |
| Earned block | 1. SAL1 (2026-12-08, certificate link) · 2. TryHackMe SOC Level 1, learning path completed, 2026-12, no link · 3. TryHackMe Cyber Security 101, learning path completed, no date, no link. Never "SEC1"/"certified" (steps for later: docs/ADDING-CONTENT.md §6) |
| Currently learning | HTB SOC Analyst path (toward CDSA); Google Cybersecurity Professional Certificate "5 courses completed"; TryHackMe AI Security path (toward AI1) |
| CTF | Team ONE/\SHOT (Ustudy IT Academy); "The team solved 25+ challenges; I solved 10+ myself, mainly steganography, artifact and forensics work, and file analysis." The 8-challenges line is gone everywhere |
| Test counts, 98.10 % | Stay off the site |
| soc-log-analyzer 2026-11-16 | Confirmed |
| PageSpeed Insights | Deferred to Phase 8 (PLAN.md Phase 8) |
Marked resolved in docs/FACTS-CHECK.md ("Owner answers" table). 0 `TODO(owner)` left in data/, locales/en.json or the docs.

**Owner answer not applied literally:** "SOC Level 1 — learning path completed (100%)" is shown as "Learning path completed" without "(100%)", because CLAUDE.md §6 forbids percentages. Say if you want the percentage shown anyway.

**Changed**
- `scripts/build.mjs`: earned certificates get an optional localized `detail` and may use a month date (`YYYY-MM`); `$cv` items carry the language name. `scripts/build.test.mjs`: +2 tests (month date/detail, CV order with missing files) → 25 tests.
- `data/certifications.json`, `data/ctf.json`, `data/projects.json` (notes resolved; "write-ups" spelling).
- `src/template.html`: CV buttons in their own row, labelled "CV · EN · PDF" with `download`, own language first; accessible name adds "— Download CV, <language>". Earned rows show the detail line.
- `locales/en.json`: copy polish + `hero.cvLabel`. `ru.json` / `uz.json`: same keys, `TODO(phase4)` placeholders mirror the new English.
- `site/assets/css/main.css`: CV row styles; smaller top padding on `#contact` (the empty band after Languages shrank from about 192 px to about 96 px at 1440 px).
- Generated `site/index.html`, `site/ru/index.html`, `site/uz/index.html`.
- Docs: CLAUDE.md §6/§7, docs/FACTS-CHECK.md, docs/ADDING-CONTENT.md (§3, §4, new §6 SEC1, new §7 CV files), README.md (`$cv` fields), PLAN.md Phase 8 (PageSpeed, `/ru/` `/uz/` re-check), new docs/COPY-CHANGES.md and docs/LINKS.md.

**CV files (`site/cv/`)**
| File | Privacy | Shown |
|---|---|---|
| `Yakubov_Otabek_SOC_Analyst_L1_EN.pdf` (2 pages) | pass | yes |
| `Yakubov_Otabek_SOC_Analyst_L1_RU.pdf` (2 pages) | pass | yes |
| `Yakubov_Otabek_SOC_Analyst_L1_UZ.pdf` (2 pages) | pass | yes |
Checked with pypdf installed in the session scratchpad (nothing added to the repo). Metadata: Title "OTABEK YAKUBOV" (RU: "ОТАБЕК ЯКУБОВ"), Creator "Chromium", Producer "Skia/PDF m158", creation dates only. No Author, Subject or Keywords, no XMP, no embedded files, no local paths or usernames. Only email: yakubov99it@gmail.com. No phone number, no home address (city "Tashkent, Uzbekistan" only). Links inside: mailto, LinkedIn, GitHub (profile, ai-security-assistant, web-security-lab), yakubov.codes, Credly.

**CV vs site (report only, the PDFs were not changed)**
- All three CVs show the SAL1 score 985/1000 (pass mark 750, first attempt); the site does not (no public source).
- **All three CVs list "TryHackMe Cyber Security 101 (SEC1) Oct 2026", and the soft-skills line says "SEC1, SAL1 and 4 Google courses". You said the SEC1 exam is not taken yet, so the CVs claim more than the site.** Worth fixing in the CVs.
- CTF: the CVs say "Solved 25+ challenges" as your own result; the site says the team solved 25+ and you solved 10+. The CVs also mention CyberHack CTF (not on the site).
- Google: "4 of 8 courses" (older number; the site says 5 completed). Fine.
- The CVs describe the home SOC lab in detail (6 VMs, Kali Linux, Windows 10, Windows Server 2022, AD setup). The site never shows lab hosts or versions; your own document may.
- ai-security-assistant "tested on 120 alerts" is not in docs/FACTS-CHECK.md and not on the site.
- Extra CV-only items (fine): Nmap, DNS/HTTP/SMB/SSH, phishing/IOC/threat intel, LetsDefend, Blue Team Labs Online, HackNow.uz, bug bounty platforms, "ready for shift work".

**Link check:** docs/LINKS.md. 19 unique external links, the same on all three pages. 16 OK. LinkedIn 999 (blocked for bots; a real browser hits the sign-in wall): verify manually. TryHackMe serves a bot checkpoint to curl, but the profile was verified in a real browser. `yakubov.codes/ru/` and `/uz/` (canonical/hreflang) return 404 until the Phase 8 launch, as expected. GitHub: all 7 repos public, latest releases unchanged (ai-security-assistant v1.1.0 is still the newest), soc-home-lab still private. 7 anchors and 13 relative links resolve on every page.

**Checks**
| Check | Result |
|---|---|
| `node --test scripts/` | 25/25 pass |
| `node scripts/build.mjs --check` | pass. TODO(phase4): EN 0, RU 134, UZ 134 (was 125: 9 new placeholders for the new texts). TODO(owner): 0 rendered, 0 in data notes |
| No horizontal scroll, 375 / 768 / 1440 px, `/` `/ru/` `/uz/` | pass (scrollWidth = clientWidth on all 9) |
| CV buttons, order and `download` | EN: EN, RU, UZ · RU: RU, EN, UZ · UZ: UZ, EN, RU. All have `download`; all 3 files are served as `application/pdf` |
| Console errors / CSP violations (local server sending `site/_headers`) | 0 / 0 |
| Smoke on desktop (1440 px, mouse) | works: WebGL canvas starts on the first move (2138×1350), faint blue trail, no errors |
| Forbidden-name grep on `site/` | NONE FOUND |
| Secret scan (token pattern, TELEGRAM/chatId, key/secret/password assignments) | CLEAN |
| `grep -n "SEC1" site/index.html` | 0 hits (0 on all pages) |
| `grep -rn "8 challenges" site/` | 0 hits |
| `985`, `2759`, `1987`, `98.10` in generated HTML | 0 hits |
| Inline style/script/handlers in generated HTML | none |

**Open questions for the owner**
1. Show "(100%)" for SOC Level 1? Right now it is left out because of the no-percentages rule.
2. Fix the CVs: remove "(SEC1)" and "SEC1" until the exam is passed, and decide whether "Solved 25+ challenges" should say "the team solved 25+, I solved 10+".
3. Your TryHackMe profile shows "No path certificates yet". If TryHackMe lets you generate path certificates for SOC Level 1 and Cyber Security 101, they can get a public link.
4. Open LinkedIn yourself and confirm the profile URL works (bots are blocked).

**Manual steps for the owner:** review `git status`, commit and push `redesign` (commands in the session's final report), then check the branch URL.

## Phase 5: owner fixes, Russian and Uzbek pages (2026-12-19, branch `redesign`)

**Start of session:** branch `redesign`, `git status` clean. `/graphify .` run as an incremental update (`graphify update .`, code only): 237 nodes, 357 edges, 26 communities. The 12 changed docs and 3 CV PDFs were not semantically re-extracted (no LLM pass this session); they stay queued for the next full graphify run.

**Step 0: owner fixes** (details: docs/COPY-CHANGES.md "Owner fixes (Phase 5)")
- A. External links open in a new tab with `rel="noopener noreferrer"` and a hidden, translated "(opens in a new tab)" label (`a11y.newTab`). `mailto:`, CV downloads, anchors and the language switcher unchanged. New test in `scripts/build.test.mjs` (mutation-checked: removing one `target` makes it fail).
- B. "(entry level)" removed from `hero.role`, `meta.title`, `meta.description` (so also OG), CLAUDE.md §7 and README.md.
- C. SOC Level 1 row has no date (`date: null`), CLAUDE.md §7 updated.

**Step 1: translations**
- `locales/ru.json`, `locales/uz.json`: all values translated (0 `TODO(phase4)`); same keys as `en.json`.
- `data/projects.json`, `data/certifications.json`, `data/ctf.json`: all `ru`/`uz` fields translated. The two learning items whose name contained the English word "path" now have a localized `name` (`{en, ru, uz}`, already allowed by the schema): RU "SOC Analyst (учебный путь)", UZ "SOC Analyst yoʻli"; same for AI Security.
- Wording for job titles and SOC terms taken from the owner's RU/UZ CVs (text extracted with pypdf installed in the session scratchpad; nothing added to the repo). Facts only from the English locale and data.
- Uzbek: oʻ/gʻ use U+02BB, tutuq U+02BC, checked by script (45 / 5, 0 plain apostrophes or backticks). Suffixes after Latin product names were phrased without apostrophes ("GitHub orqali", "Credly sahifasidagi").
- Review file for the owner: `docs/translation-review.md` (EN | RU | UZ per section, 16 ⚠ rows).

**Owner update: new About text** (given during the session, applied before the translations were finished)
- `locales/en.json`: `about.p1`–`about.p3` replaced with the owner's text word for word; the bold closing line moved to the new key `about.closing` (`src/template.html`: three paragraphs + bold line). Translated into RU and UZ with the same rules. CLAUDE.md §7 About and docs/COPY-CHANGES.md updated.
- ⚠ P2 names the lab OS (Kali, Windows 10, Windows Server). Until now the site never listed lab hosts, and CLAUDE.md §7 bans hostnames/IPs/versions on the soc-home-lab card. Applied unchanged because it is the owner's own text; flagged in the review file.
- Layout: About fits at 375 / 768 / 1440 on all three pages, no overflow. Section height 375 px: EN 1012, RU 1148, UZ 1175 px; 1440 px: 649 / 703 / 730 px; line length capped by `.prose` max-width 68ch (729 px).

**CSS** (`site/assets/css/main.css`)
- `html:lang(uz)`: JetBrains Mono has no ʻ/ʼ, so the mono stack falls back to Inter (already loaded) for those glyphs. Verified on "04 / KOʻNIKMALAR", "06 / TAʼLIM", "HOZIR OʻRGANAYAPMAN" and the CTF badge "230 ta jamoa orasida 19-oʻrin": no missing-glyph boxes.
- `.stats__label`: `hyphens: auto; overflow-wrap: break-word`. At 375 px the RU label "GPA, кибербезопасность в ITPU" overflowed its column by 5 px; it now hyphenates.

**Checks** (local Node server sending `site/_headers`, `upgrade-insecure-requests` omitted for plain http; built-in browser)
| Check | Result |
|---|---|
| `node --test scripts/` | 26/26 pass (new external-link test included) |
| `node scripts/build.mjs --check` | pass. TODO(phase4) 0 / TODO(owner) 0 on all three pages, 0 in data notes |
| `grep -rn "TODO(phase4)" site/ locales/ data/` | 0 hits |
| `grep -rn "entry level" site/ locales/` | 0 hits |
| Overflow, `/` `/ru/` `/uz/` at 375 / 768 / 1440 px | pass after the `.stats__label` fix: scrollWidth = clientWidth, no text box outside the viewport on all 9 |
| Header | one row (73 px) everywhere; at 900 px (narrowest desktop nav) RU and UZ nav fit in one line next to the language switcher |
| Buttons / badges | wrap cleanly; at 375 px the UZ CV buttons stack one per row |
| CV order | EN: EN, RU, UZ · RU: RU, EN, UZ · UZ: UZ, EN, RU |
| External links | 16 per page, all `target="_blank"` + `noopener` + hidden label; `mailto:`, CV, anchors and switcher have no `target` |
| title / description / OG | translated per page; canonical and hreflang (en, ru, uz, x-default) unchanged and identical on all three pages |
| Console errors / CSP violations | 0 from the site. The only logged error was my own test iframe blocked by `frame-ancestors 'none'`, which shows the header works |
| Missing-glyph boxes | none (see CSS above) |
| Smoke on desktop | works: `smoke.js` loaded after `load`, canvas starts on mouse move (1514×1152) |
| Forbidden-name grep (`site/ locales/ data/ src/`) | NONE FOUND |
| Secret scan | CLEAN |
| SEC1, 985, 2759, 1987, 98.10 in generated HTML | 0 hits |

**Open questions for the owner**
1. Review every row of `docs/translation-review.md`, starting with the 16 ⚠ rows.
2. RU page: keep the name in Latin script, or use "Отабек Якубов" as in your RU CV?
3. CV button label: "Резюме" / "Rezyume", or "CV" in all languages?
4. Still open from Phase 4: SEC1 in the CVs, "(100%)" for SOC Level 1, LinkedIn URL check in a real browser.

**Manual steps for the owner:** review `git status` (no `graphify-out/` or `.claude/`), commit and push `redesign` (commands in the session's final report), then check https://redesign--cs-portfoliosite.netlify.app, `/ru/` and `/uz/`.

## Phase 6: owner answers, Get In Touch form with Netlify Forms (2026-12-19, branch `redesign`)

**Start of session:** branch `redesign`, `git status` clean. `/graphify .` run as an incremental update: 8 code files re-parsed (AST), 16 changed docs and CV PDFs semantically re-extracted (one subagent, cached). Re-extraction replaced 147 old nodes, so the graph shrank from 237 to 227 nodes (351 edges, 25 communities). The shrink guard was overridden for that reason only.

**Step 0: owner answers to the Phase 5 TODOs**
- Lab OS names in About approved as public. CLAUDE.md §7 now allows generic product/OS names (Kali, Windows 10, Windows Server, Wazuh, Splunk, Elastic); hostnames, IPs, versions and screenshots stay banned.
- CV label: EN "CV", RU "Резюме", UZ "Rezyume" (already so; recorded in CLAUDE.md §7).
- /ru/: "Отабек Якубов" in `hero.name` and `meta.title` (so also `<title>`, og:title); logo stays "yakubov.codes". `footer.copyright` left in Latin script, because the answer named only the hero, title and meta (question below).
- Russian plurals: "инструментов … выпущено" (7) and "участников" (5) are already correct. Added translator notes as `"//hero.statToolsLabel"` and `"//ctf.members"` keys in `locales/ru.json`. The build now treats `//` keys as notes: never rendered, ignored by the key-parity checks, not usable in templates. A new test (`Intl.PluralRules('ru')`) fails if the released count or team size moves to another plural form (mutation-checked: teamSize 3 → fails).
- Uzbek: `hero.role` is exactly "SOC tahlilchisi (L1) · TryHackMe SAL1 sertifikatlangan"; `meta.description` and `about.p1` use "sertifikatlangan" too. `grep -n "egasi" locales/uz.json site/uz/index.html` → 0 hits (also a test).
- `docs/translation-review.md`: 6 ⚠ rows marked ✅ (meta.title, hero.name, hero.cvLabel, hero.statToolsLabel, ctf.members, about.p2), the 3 UZ rows updated, and a new table with the 13 new form/thank-you strings for review.

**Step 1: Netlify Forms**
- `src/template.html`: `<form name="contact" method="POST" action="/thanks/" data-netlify="true" netlify-honeypot="bot-field">` (action `/ru/thanks/`, `/uz/thanks/` on the other pages), hidden `form-name` and `lang`, honeypot `bot-field` in a `.sr-only`, `aria-hidden`, `tabindex="-1"` box. Fields `name` (required, 100), `email` (required, type=email, named `email` for Reply-To), `subject` (optional, 150), `message` (required, 10–3000). Real labels, visible `*`, "Fields marked * are required.", `aria-describedby` to the hint and error elements. Success and error blocks are static and `hidden`.
- `src/thanks.html` (new) → `site/thanks/`, `site/ru/thanks/`, `site/uz/thanks/`: same header, fonts, smoke and footer, `noindex`, no canonical/hreflang/OG, link back to the page's own home. `scripts/build.mjs` now renders a list of page templates (`PAGES`), with new variables `$home` and `$thanksPath`. The unused-key check spans both templates. README "Build" documents the new template, the variables and the `//` notes.
- `site/assets/js/form.js` (new, `defer`, no inline code): validation with translated messages from `data-msg-*`, `aria-invalid`, focus on the first wrong field, live re-check while typing; sending state (button disabled, "Sending…" + CSS spinner, `aria-busy`); `fetch("/")` urlencoded with a 20 s timeout; success replaces the form and focuses its heading; error shows the translated text and a `mailto:` with the subject filled in, keeps the typed text and announces it through a `role="status"` region. No console output, no field values logged.
- `site/assets/css/main.css`: field note/hint/error styles (error text #FF9B9B, invalid border #FF6B6B), alert, success box, spinner (stopped by the existing reduced-motion rule), thank-you page layout. `.contact__panel` replaces `.contact-form` as the flex column.
- `docs/FORMS.md` (new): how it works, the Netlify UI steps (labels checked against docs.netlify.com today), the legacy Free limit (100 submissions/site/month; at 100% all sites on the account are paused), spam (Akismet, **Spam submissions** list), the 5-step end-to-end test, the fallback if branch-deploy entries do not appear, and the open question about the visible `subject` field setting the email subject.
- `_headers` unchanged: `form-action 'self'`, `connect-src 'self'`, no `unsafe-inline`.

**Checks** (local Node server in the session scratchpad: serves `site/` with the `_headers` values, without `upgrade-insecure-requests` on http; mocks Netlify: `POST /` → 200 after 600 ms, or 500 or no answer on demand; `POST /…/thanks/` → 303 to the page; it reports only field names, form-name and lang)
| Check | Result |
|---|---|
| `node --test scripts/` | 34/34 pass. New: form attributes/fields/honeypot/lang/action on all 3 pages (same field list everywhere), thank-you pages noindex + no canonical, no inline script/style/handlers in all 6 pages, Russian plural guard, no "egasi", `//` notes, missing `src/thanks.html` fails. Mutation-checked: removing `data-netlify`, adding a `style=` attribute, teamSize 3 each make one test fail |
| `node scripts/build.mjs --check` | pass, 6 pages, TODO(phase4) 0 / TODO(owner) 0 |
| Validation (EN) | empty submit: 3 translated errors, `aria-invalid` on name/email/message, focus on Name, 0 requests. Bad email + 4-character message: the two right messages, focus on Email; errors clear while typing |
| Sending → success (EN) | button disabled, "Sending…", `aria-busy=true`; then the form is hidden, "Message sent" shown and focused. Body urlencoded with `form-name=contact`, `lang=en`, `bot-field` empty, 7 fields |
| Error (RU, HTTP 500) | translated error + `mailto:…?subject=TEST%20RU%2001`, button re-enabled, text kept, live region filled, `lang=ru` |
| Timeout (UZ, no answer) | error after 20 s, mailto with the default subject "yakubov.codes saytidan xabar" |
| No-JS path (RU) | native `form.submit()` (bypasses form.js) → POST `/ru/thanks/` → Russian thank-you page, `noindex`, styled, back link `/ru/`. JavaScript itself was not switched off in the pane; owner step 4 covers that on Netlify |
| Keyboard | Tab order Name → Email → Subject → Message → Send; the honeypot is never reached; Enter submits |
| Labels | every field has `<label for>`; the `*` is `aria-hidden` (the `required` attribute carries "required"). Checked in the accessibility tree, not with a real screen reader |
| Layout 375 / 768 / 1440 | `/`, `/ru/`, `/uz/` and the thank-you pages: scrollWidth = clientWidth, no element outside the viewport. At 1440 the contact links and the form sit side by side |
| Console / CSP | 0 CSP violations; the only console error was the intended 500 from the mock |
| Smoke | `smoke.js` loaded after `load`, canvas starts on mouse move (2138×1350) |
| Forbidden-name grep (`site/ locales/ data/ src/`) | NONE FOUND |
| Secret scans (Telegram token pattern, `TELEGRAM\|chatId` in site/, key/token patterns) | CLEAN |
| `grep -n "egasi" locales/uz.json site/uz/index.html` | 0 hits |

**Open questions for the owner**
1. RU footer: keep "© 2026 Otabek Yakubov" in Latin, or "© 2026 Отабек Якубов"?
2. Review the 13 new form strings at the end of `docs/translation-review.md` (RU/UZ).
3. Still open from Phase 4: SEC1 in the CVs, "(100%)" for SOC Level 1, LinkedIn URL check in a real browser.

**Manual steps for the owner:** see docs/FORMS.md "What you do in the Netlify UI" and "End-to-end test". Commit and push commands are in the session's final report.

## Phase 7: SEO, social previews, favicons, final security headers, DOMAIN.md (2026-12-19, branch `redesign`)

**Start of session:** branch `redesign`, `git status` clean. `/graphify .`: code re-parsed (AST), 13 changed docs/pages semantically re-extracted by one subagent (14 cached). Graph: 242 nodes, 394 edges, 29 communities. The health check listed a few collapsed duplicate edges inside `scripts/build.mjs` (a call and a containment between the same two functions); harmless.

**Step 1: social previews**
- `site/assets/img/og.png`: 1200×630, 51 KB. Dark #05080F card with a thin #1C2738 frame, the "OY" monogram (same paths as `favicon.svg`), the mono label "SOC · Blue Team · Tashkent", "Otabek Yakubov" (Space Grotesk 96 px), "**SOC Analyst L1** · TryHackMe SAL1 certified" (Inter, the role in #8EC5FF), a #4DA3FF bar + "yakubov.codes" and the footer motto "triage · investigate · report" (JetBrains Mono). Editable source `src/og/og.html` (site fonts, not published), rendered with the installed Chrome in headless mode (command at the top of the file).
- `src/template.html` head: `og:type`, `og:site_name`, `og:title`, `og:description` (translated), `og:url` (= canonical), `og:image` (absolute `https://yakubov.codes/assets/img/og.png`) + `og:image:type/width/height/alt`, `og:locale` + two `og:locale:alternate`; `twitter:card=summary_large_image`, `twitter:title/description/image/image:alt`. New locale key `meta.ogImageAlt` (EN/RU/UZ; the quoted image text stays English).
- JSON-LD `Person` on each home page: `name` (hero name: "Отабек Якубов" on /ru/), `jobTitle` "SOC Analyst L1", `url`, `sameAs` [GitHub, LinkedIn, Credly, TryHackMe, Hack The Box], `address` Tashkent/UZ, `affiliation` IT Park University (ITPU) and Ustudy IT Academy (`affiliation`, not `alumniOf`, because both are current studies), `knowsLanguage` uz/ru/en. No email, no phone. Rendered by the new template output `{{@personLd}}` (JSON with `<` escaped by `safeJson()`). **0 CSP violations**: the browser's console reader caught a deliberately injected inline script, but nothing from the JSON-LD block (a data block is never executed).

**Step 2: favicons and manifest** (`node src/icons/render-icons.mjs`, zero dependencies, headless Chrome)
- `site/favicon.ico` (16/32/48, PNG entries, 4.7 KB), `site/apple-touch-icon.png` (180×180, full-bleed variant `src/icons/apple-touch-icon.svg`, because iOS rounds corners itself), `site/assets/img/icon-192.png`, `icon-512.png` (from `favicon.svg`).
- `site/site.webmanifest`: name, `short_name` "OY", `theme_color`/`background_color` #05080F, `display` "browser", relative `start_url`/icons (work on both hosts). Linked from all pages (home, thank-you, 404). `manifest-src 'self'` added to the CSP.

**Step 3: crawling files and 404**
- `site/sitemap.xml` (generated by `build.mjs`): `/`, `/ru/`, `/uz/` only, each with `xhtml:link` hreflang en/ru/uz/x-default and `<lastmod>` = `SITEMAP_LASTMOD` (2026-12-19). Thank-you and 404 pages excluded.
- `site/robots.txt`: `Allow: /`, `Sitemap: https://yakubov.codes/sitemap.xml`, no `Disallow` (the thank-you pages are `noindex` instead).
- `site/404.html` (generated from `src/404.html`, rendered once): header/footer/smoke like the other pages, big "404" and three side-by-side blocks EN / RU / UZ (`lang` set per block; the RU heading uses Inter) with buttons to `/`, `/ru/`, `/uz/`. Every path root-absolute (`$root` = "/"), `noindex`, no canonical/hreflang/OG/JSON-LD. New keys `notFound.title/text/link` (all three locales, read through the new `$notFound` list).
- `scripts/build.mjs`: `PAGES` entry with `once: true`, `OG_IMAGE`, `SITEMAP_LASTMOD`, `PROFILES`, `personLd()`, `safeJson()`, `renderSitemap()`, variables `$ogImage`, `$ogImageWidth`, `$ogImageHeight`, lists `$ogAlternates`, `$notFound`. `--check` now also covers `site/404.html` and `site/sitemap.xml`.

**Step 4: final headers** (`site/_headers`, explained in the new `docs/SECURITY-HEADERS.md`)
- Added `Strict-Transport-Security: max-age=31536000; includeSubDomains` (no preload), `X-Frame-Options: DENY`, `Cross-Origin-Opener-Policy: same-origin`, `manifest-src 'self'`; kept `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`. CSP still without `unsafe-inline`/`unsafe-eval`; `img-src` tightened from `'self' data:` to `'self'` (no page uses data URLs).
- Cache: `/assets/fonts/*`, `/assets/img/*`, `/favicon.ico`, `/apple-touch-icon.png` → `public, max-age=31536000, immutable`. HTML, CSS, JS, manifest, sitemap, robots, CVs keep Netlify's default (revalidate). Rule documented: a changed image/font gets a new file name.

**Step 5: `docs/DOMAIN.md`**: registrar Name.com (no login stored), DNS records, Netlify setup, HTTPS (Let's Encrypt, both names, auto-renew before 2027-03-17), renewal 2027-06-08 at $94.99/yr with auto-renew OFF and a decision before 2027-05-01, the move-to-a-cheaper-domain procedure (add domain in Netlify, make it primary, 301s in `site/_redirects`, update `SITE_URL` → canonical/og:url/sitemap/JSON-LD, keep the old domain ~1 year), and the checklist of every place the URL appears.

**Extra fix: focus ring after a successful form submit.** In the session's Chrome a mouse submit already gave no ring (`:focus-visible` false), so the ring the owner saw comes from a browser that treats any script focus as `:focus-visible`. A CSS-only rule cannot fix that, so `form.js` now records whether the last interaction with the form was a pointer or the keyboard and adds `is-pointer-focus` to the success heading after a pointer submit; `main.css` hides the outline for that class, plus `.form-success [tabindex="-1"]:focus:not(:focus-visible) { outline: none }`. `tabindex="-1"` and the programmatic focus stay (screen readers still announce "Message sent"). Verified: mouse submit → heading focused, class set, outline none; keyboard submit (Enter in Subject) → heading focused, `:focus-visible` true, 2 px #4DA3FF ring visible; with the class forced while `:focus-visible` matched → outline none.

**Docs updated:** README (structure, build outputs, `{{@…}}` syntax, new variables), ADDING-CONTENT §8 (sitemap date, OG image, icons), FORMS.md (CSP pointer, focus behaviour, sitemap/robots), translation-review.md (4 new strings for review).

**Checks** (local Node server in the session scratchpad applying `site/_headers` like Netlify, `upgrade-insecure-requests` omitted on http, unknown paths → `site/404.html` with status 404, Netlify Forms POST mocked; built-in browser)
| Check | Result |
|---|---|
| `node --test scripts/` | 47/47 pass (13 new: canonical + 4 hreflang, OG incl. absolute og:image and 1200×630 + alt + locales, Twitter card, og.png size ≤ 300 KB, JSON-LD facts/no email, `safeJson`, unknown `@json`, icon links on every page + ico/png sizes, manifest, sitemap exactly 3 URLs + hreflang, robots, 404 root-absolute/noindex/trilingual, missing `notFound` keys). Mutation-checked: `twitter:card` → `summary` makes one test fail |
| `node scripts/build.mjs --check` | pass, 8 outputs (6 pages + 404 + sitemap), TODO(phase4) 0 / TODO(owner) 0 |
| Headers (curl) | all new headers on `/`, `/ru/`, `/does-not-exist`, assets; `immutable` only on fonts, images, favicon.ico, apple-touch-icon; manifest served as `application/manifest+json` |
| CSP | 0 violations on `/`, `/ru/`, `/uz/`, `/ru/thanks/`, 404 at depth, with smoke running (mouse moves) and the form sent twice (mouse + keyboard) |
| og.png | 1200×630, 51,623 bytes, fetched 200 `image/png` |
| Favicons / manifest | favicon.ico, favicon.svg, apple-touch-icon.png, site.webmanifest all 200 with the right type; manifest parses, 3 icons, sizes match |
| `/does-not-exist`, `/deep/a/b` | status **404** with our page; assets load from root-absolute paths; 375 px: no overflow, the three blocks stack |
| HTML validation `npx html-validate@9` | `--preset standard`: **0 errors**. Default `recommended` preset: 116 style findings, none a spec error: `no-redundant-role` 46 (`role="list"` kept on purpose for Safari/VoiceOver), `no-trailing-whitespace` 43 (indentation in generated output), `aria-label-misuse` 24 (labels on the project tag lists), `prefer-native-element` 3 (`<ol role="list">` playbook) |
| Lighthouse mobile `/` (local, Lighthouse 12) | **With COOP: no score**: every run fails with `NO_NAVSTART` (the trace loses the navigation when COOP makes Chrome swap processes). Same server without only that header: 92 / 100 / 100 / 100, then 95, 95 → **median 95 / 100 / 100 / 100** (FCP 0.9 s, LCP 2.1 s, TBT 240 ms, CLS 0). Local-only misses: no gzip on the test server (Netlify compresses), cache TTL on CSS/JS (by design) |
| Forbidden-name grep (`site/ locales/ data/ src/`) | NONE FOUND |
| Secret scans (Telegram token pattern, `TELEGRAM\|chatId` in site/, key/token/private-key patterns, stray emails) | CLEAN |
| SEC1 / 985 in pages, `egasi` | 0 |

**Open questions for the owner**
1. Lighthouse and COOP: after the push, run PageSpeed Insights on https://redesign--cs-portfoliosite.netlify.app/. If it also fails with `NO_NAVSTART`, should COOP be dropped (or relaxed to `same-origin-allow-popups`)? The Phase 8 Lighthouse ≥ 90 goal needs a score.
2. Review the 4 new RU/UZ strings in `docs/translation-review.md` (OG alt text, 404 texts).
3. HSTS: Netlify may already send its own HSTS header; check with the `curl -sI` command in docs/SECURITY-HEADERS.md that there is exactly one.
4. Still open: RU footer name (Latin or Cyrillic), SEC1 in the CVs, "(100%)" for SOC Level 1, LinkedIn URL check.

**Manual steps for the owner:** review `git status` (no `graphify-out/`, no `.claude/`), commit and push `redesign` (commands in the session's final report), then send https://redesign--cs-portfoliosite.netlify.app/ to yourself in Telegram and check the link card (image, title, description). Note: social cards point at `https://yakubov.codes/assets/img/og.png`, which exists only after the launch merge, so a branch-link card may show no image until Phase 8 (see TODO in the final report).
