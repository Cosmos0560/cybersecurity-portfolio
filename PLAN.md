# PLAN.md: portfolio redesign

One phase per session. Each session starts with `/graphify .`, CLAUDE.md and this file, and ends with a report in docs/phase-reports.md and a stop.
All commands are for Git Bash. Netlify labels were checked against its docs on 2026-12-17. Netlify is rolling out a new UI, so verify each label on screen.

| Phase | Goal | Branch |
|---|---|---|
| 0 | Audit and plan (done) | none |
| 1 | Secure migration, site looks identical (done 2026-12-17) | main |
| 2 | Data model, i18n build, page skeleton, design system, verified English data (done 2026-12-19) | redesign |
| 3 | Smoke effect | redesign |
| 4 | English copy polish, CV files, full link check, owner TODO answers | redesign |
| 5 | Russian and Uzbek pages | redesign |
| 6 | Get In Touch and Netlify Forms | redesign |
| 7 | SEO, favicons and OG image, final security headers, DOMAIN.md | redesign |
| 8 | QA and launch: squash-merge into main, then delete `redesign` | redesign → main |

**Order changed 2026-12-19 (owner):** the smoke effect moved forward from Phase 5 to Phase 3. English polish is now Phase 4 and Russian/Uzbek Phase 5. The locale marker `TODO(phase4)` in `ru.json` and `uz.json` keeps its old name for now; it means "translate in the RU/UZ phase" (now Phase 5).

## Decision: publish only `site/` (approved 2026-12-17)

The site moves into `site/` in Phase 1, and only that folder is published. Why:

| | `site/` (chosen) | "." + `_redirects` 404 rules |
|---|---|---|
| Model | Only listed things are public | Everything is public unless blocked |
| A new private file added later | Private automatically | Public until someone adds a rule |
| Work now | Move 4 files once | Write about 10 rules |
| Public URLs | Unchanged | Unchanged |

Files outside the publish directory are never uploaded, so nothing depends on remembering a rule.

## Questions to answer before Phase 1 (all answered by 2026-12-19)

1. ~~Approve `site/` as the publish folder?~~ Yes, 2026-12-17.
2. ~~Which SOC lab should be the flagship card?~~ home-soc-lab was deleted and wazuh-soc-detection-lab is private. The only in-progress card is the private soc-home-lab, with no link (CLAUDE.md §7).
3. ~~TryHackMe, HTB and Telegram channel links?~~ Given 2026-12-19 (CLAUDE.md §7 "Links").
4. ~~CyberHack CTF?~~ Not on the site until the owner gives details.
5. ~~Netlify plan?~~ Free legacy, no credit costs. The Netlify login is not `yakubov99it@gmail.com`, so that address must be confirmed as a notification recipient in Phase 6.
6. ~~Inter for Russian headings?~~ Yes: Space Grotesk only for Latin (EN/UZ) headings.

## Changes from your draft
- The `CLEAN` check is split in two, because the docs themselves contain the word it searched for.
- The remote URL includes the username, so Git does not push as YaKuBoVO by mistake.
- The strict CSP starts in Phase 2 instead of Phase 7, so inline code can never creep in.
- Added cleanup of old Netlify deploys, which still serve the revoked token.
- Branch previews can be indexed by Google, so canonical tags arrive in Phase 2 and the branch is removed after launch.

---

## Phase 1: secure migration (done 2026-12-17)

**Goal:** new repo, no secret, site looks identical.

### a) Claude Code (done 2026-12-17)
- Delete the `TELEGRAM` object and its comment (`script.js:5-10`). Nothing else in the site changes.
- Move `index.html`, `style.css`, `script.js` and `photos/` into `site/`.
- Add `.gitattributes` (`* text=auto eol=lf`, with pdf, woff2, png and ico marked binary), `README.md`, and `netlify.toml` (`publish = "site"`, no build command).
- Run both secret checks. Serve `site/` locally and compare it with the live site at 375 and 1440 px.

**Acceptance:** both checks print CLEAN. Only `script.js` differs from the original files, by SHA-256. No console errors.

### b) You: commit and push
```bash
cd /c/Studies/Portfolio-Website
```
```bash
git init -b main
```
```bash
git config user.name "Otabek Yakubov"
```
```bash
git config user.email "294788703+Cosmos0560@users.noreply.github.com"
```
Both of these must print `CLEAN`. Stop if either one does not.
```bash
grep -rnE "[0-9]{8,10}:AA[0-9A-Za-z_-]{30,}" --exclude-dir=graphify-out --exclude-dir=.git . || echo "CLEAN"
```
```bash
grep -rnE "TELEGRAM|chatId" site/ || echo "CLEAN"
```
`graphify-out/` must NOT appear in this list:
```bash
git add -A && git status
```
```bash
git commit -m "Initial commit: portfolio source (clean history, secrets removed)"
```
The email shown must be the noreply address:
```bash
git log -1 --format='%an <%ae>'
```
```bash
git remote add origin https://Cosmos0560@github.com/Cosmos0560/cybersecurity-portfolio.git
```
```bash
git push -u origin main
```

**Signing in.** Git Credential Manager is installed and already has a Cosmos0560 account, so the push may just work. If a window opens, choose "Sign in with your browser" and check that the browser is logged in to GitHub as **Cosmos0560**.
If you get 403 or "denied to YaKuBoVO", sign in again and repeat the push:
```bash
git credential-manager github login --username Cosmos0560
```

**Check on GitHub:** open the repo, confirm there is 1 commit and no `graphify-out/`, then open `site/script.js` and confirm there is no token near the top: line 5 should be the "Portfolio interactions" comment. The history is new, so one clean commit means a clean repo.

### c) You: relink Netlify
1. Log in to GitHub as Cosmos0560 in the same browser.
2. Netlify → project **cs-portfoliosite** → **Project configuration** → **Developer settings** → **Continuous deployment** → **Repository** → **Manage repository** → **Link to a different repository**.
   Do not choose "Unlink": it deletes settings.
3. Choose **GitHub**. If Cosmos0560 or the repo is missing, choose **Configure Netlify on GitHub**, install the app on **Cosmos0560**, and allow **Only select repositories → cybersecurity-portfolio**.
4. Select `Cosmos0560/cybersecurity-portfolio`. Branch `main`, build command empty, publish directory `site`.
5. If no deploy starts: **Deploys** → **Trigger deploy** → **Deploy site**.

**Why there is no downtime:** every Netlify deploy is a separate full copy. The current one stays live until the new one succeeds. A failed deploy changes nothing.
**Rollback:** **Deploys** → last good deploy → **Publish deploy**. It is instant and free. That old copy contains the dead token, so treat it as an emergency step only.

### d) You: verify
```bash
curl -sI https://yakubov.codes | head -1
```
```bash
curl -sI https://www.yakubov.codes | grep -iE "^HTTP|^location"
```
```bash
curl -s https://yakubov.codes/script.js | grep -cE "[0-9]{8,10}:AA|TELEGRAM"
```
```bash
for p in CLAUDE.md PLAN.md README.md netlify.toml .gitignore docs/AUDIT.md docs/design-reference/Main.dc.html; do echo "$p $(curl -s -o /dev/null -w '%{http_code}' https://yakubov.codes/$p)"; done
```
Expected: 200, then 301 to the apex, then `0`, then 404 for every file. In the browser, also check the favicon, cs-portfoliosite.netlify.app, and F12 → Console for errors.

### e) You: make the old repo private, only after d) passes
Log in as YaKuBoVO → `cybersecurity-portfolio` → **Settings** → **General** → **Danger Zone** → **Change repository visibility** → private. Then reload yakubov.codes to confirm it still works.

### f) You: create the redesign branch
```bash
git switch -c redesign
```
```bash
git push -u origin redesign
```
Netlify → **Project configuration** → **Developer settings** → **Continuous deployment** → **Branches and deploy contexts** → **Configure** → **Let me add individual branches** → `redesign` → **Save**.
If https://redesign--cs-portfoliosite.netlify.app does not load, the branch was pushed before the setting existed. Push once more:
```bash
git commit --allow-empty -m "Trigger branch deploy" && git push
```

---

## Phase 2: data model, i18n build, skeleton, design system
**Goal:** one template + data files build three pages in the new design, with verified English data and TODO placeholders for RU/UZ.

**Files:** `docs/FACTS-CHECK.md`, `data/{projects,certifications,ctf}.json`, `docs/ADDING-CONTENT.md`, `src/template.html`, `locales/{en,ru,uz}.json`, `scripts/build.mjs`, `scripts/build.test.mjs`, `site/index.html`, `site/ru/index.html`, `site/uz/index.html`, `site/assets/{css,js,fonts,img}/`, `site/_headers`, removal of the old `style.css`, `script.js` and `photos/`.

- Facts verified through the GitHub API and READMEs first (docs/FACTS-CHECK.md).
- The build validates the data schema and fails if a locale key is missing or extra, or a template key is unknown. `--check` fails if the committed HTML is out of date and counts TODOs.
- All sections as semantic HTML in the CLAUDE.md §7 order, CSS tokens, header with mobile menu, language switcher that works without JS. Form markup only (Netlify attributes and JS come in Phase 6).
- Fonts subset to Latin and Cyrillic, preloading only what the first screen needs.
- Grids use `minmax(min(100%, 320px), 1fr)` to avoid the overflow in the reference.
- First strict CSP. Canonical and hreflang tags.

**Acceptance:** `node --test scripts/` and `node scripts/build.mjs --check` pass. No horizontal scroll at 375, 768 and 1440 px. Full keyboard navigation. No external requests. No CSP errors from our own files. Forbidden-name and secret checks print nothing.
**You:** commit and push the branch (exact commands in the Phase 2 report), then review the branch URL. Netlify may inject its own toolbar into branch previews, and CSP errors from that are not ours.

## Phase 3: smoke effect (moved forward 2026-12-19)
**Goal:** the approved fluid effect with no performance or readability cost.

**Files:** `site/assets/js/smoke.js`, `site/assets/js/main.js` (loads it after `load`), CSS, README.md "Smoke effect".
- Port the reference simulation (splat → curl → vorticity → divergence → pressure → gradient subtract → advect velocity → advect dye → display) with its tuning as the start. One config object at the top of smoke.js.
- No WebGL work before the `load` event AND the first mouse move. Really stop the loop when faded (about 4 s after the last move) or hidden.
- Free textures on resize, handle WebGL context loss, cap opacity at 0.25, fade within 1–2 s. Blue only.
- Never start on touch, coarse pointers, reduced motion, or without WebGL half-float render targets. No fallback in that case: plain background.

**Acceptance:** zero animation frames when idle or hidden. Muted text stays ≥ 4.5:1 at peak smoke. Lighthouse performance within 2 points of the page without smoke (Phase 2 state). Content fully usable with WebGL disabled.
**You:** try it on your own PC and phone, then push.

## Phase 4: English copy polish
**Goal:** the English page is final.

**Files:** `locales/en.json`, `data/*.json`, template, `site/cv/` (your PDFs).
- Answer the `TODO(owner)` questions from the Phase 2 report, then re-check every repo and release through the GitHub API.
- Polish the English copy. Every statement traces to CLAUDE.md §7 or docs/FACTS-CHECK.md.
- CV buttons appear only for files that exist.
- Full link check (every external link, both hosts).

**Acceptance:** no `TODO(owner)` left in English, no `[LINK]`, "coming soon" or empty links. All links checked.
**You:** add the CV PDFs to `site/cv/`. Check them for a phone number, home address and document metadata first, because they become public. Proofread the page, then commit and push.

## Phase 5: Russian and Uzbek
**Goal:** complete `/ru/` and `/uz/`.

**Files:** `locales/ru.json`, `locales/uz.json`, generated pages, `docs/translation-review.md`.
- Product names, certificate names and repo names stay in English.
- The review file lists EN, RU and UZ side by side for you to correct.

**Acceptance:** same keys in all locales, no added facts, longer Russian text fits at 375 px, hreflang is reciprocal, own-language CV comes first.
**You:** review every line of `docs/translation-review.md`. This phase is not done until you approve it.

## Phase 6: Get In Touch and Netlify Forms
**Goal:** a real message arrives in your inbox.

**Files:** template, locales, `site/assets/js/form.js`, thank-you pages for the three languages.

**You, in this order:**
1. Netlify → project → **Forms** → **Enable form detection**. It only applies to later deploys, so do this before pushing.
2. Push the branch, then check that **Forms** lists `contact`.
3. **Forms** → **Submission notifications** → add an email notification to `yakubov99it@gmail.com`.
   The address must belong to a Netlify team member or be confirmed. If Netlify sends a confirmation email, open it and choose **Confirm**. Until then nothing is delivered.

**End-to-end test** (repeat on `/`, `/ru/` and `/uz/`):
1. Send a message with a unique subject, e.g. `TEST EN 01`, from an address you can read.
2. See the success message, then the entry in Netlify → **Forms** → `contact`, with the correct `lang`.
3. Find the email in yakubov99it@gmail.com. Check spam too. Reply must go to the sender.
4. Turn JavaScript off and send again. The thank-you page in the right language must appear.
5. DevTools → Network → Offline, then send. The error and the mailto link must appear.

**Acceptance:** all five steps pass. If an entry is missing, look in the form's spam list.

## Phase 7: SEO and security headers
**Goal:** correct previews, indexing and headers.

**Files:** `site/_headers`, `robots.txt`, `sitemap.xml`, `404.html`, favicon set, OG image, `docs/DOMAIN.md`.
- `404.html` uses root-absolute paths, because it is shown at any URL depth.
- Final CSP tested with the smoke effect and the form.

**Acceptance:** all headers present, zero CSP errors with smoke and form working, OG image is 1200×630, sitemap lists three languages, an unknown URL shows our page with status 404.
**You:** push, then send the branch link to yourself in Telegram and check the preview card.

## Phase 8: QA and launch
**Goal:** go live and confirm the definition of done.

**Claude Code, before merge:** Lighthouse mobile on all three pages (median of 3 runs), PageSpeed Insights scores from the owner for the branch URL (deferred here from Phase 3/4 on 2026-12-19), re-check of `yakubov.codes/ru/` and `/uz/` (404 until launch, see docs/LINKS.md), link check, 375/768/1440 px, keyboard, contrast, console, secret scan of files and git history, `build.mjs --check`.

**You, when everything passes.** A **squash merge** puts all of `redesign` on `main` as one clean commit, so the branch's history never reaches `main`. Then the branch is deleted.
```bash
git switch main
```
```bash
git pull
```
```bash
git merge --squash redesign
```
```bash
git commit -m "Launch redesigned portfolio"
```
```bash
git push
```
`-D` is needed because after a squash Git does not see `redesign` as merged:
```bash
git branch -D redesign
```
```bash
git push origin --delete redesign
```

**After launch:**
1. Repeat the Phase 1 d) checks, and run Lighthouse on the live site.
2. Send one real form message from yakubov.codes and confirm the email arrives.
3. Add the site to Google Search Console and submit the sitemap.
4. Update the URL where needed: LinkedIn, GitHub profile, Credly, Telegram, hh.uz.
5. Turn off the `redesign` branch deploy in Netlify (Branches and deploy contexts), so no preview can come back. The branch itself was deleted above.
6. After about a week without problems, delete the old Netlify deploys made from the YaKuBoVO repo, because they still contain the dead token. This removes them as rollback targets.
7. Put a reminder in your calendar for 2027-05-01: renew the domain or move to a cheaper one.
