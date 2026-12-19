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
