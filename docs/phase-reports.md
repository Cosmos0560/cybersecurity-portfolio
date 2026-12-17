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
