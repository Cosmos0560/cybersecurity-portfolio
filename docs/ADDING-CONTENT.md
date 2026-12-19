# Adding content

Everything below is done in `data/*.json` (and `locales/` for page texts). Never edit `site/**/index.html` by hand.
All commands are Git Bash, run from the repo root (`cd /c/Studies/Portfolio-Website`).

**Golden rule (CLAUDE.md §7):** only things that are ready and public go on the site. Every number must come from the repo's README, its release page or the GitHub API. Write a new check into docs/FACTS-CHECK.md.

## After every change: rebuild and check

```bash
node scripts/build.mjs
```
```bash
node scripts/build.mjs --check && node --test scripts/
```
```bash
grep -rnoE "home-soc-lab|wazuh-soc-detection-lab|telegram-portfolio-bot|intern_ai_assistant|cybersec-toolkit|ctf-writeups|v1\.2" site/ || echo "NONE FOUND"
```
```bash
python -m http.server 8000 -d site
```
Open http://localhost:8000 (and `/ru/`, `/uz/`), look at the changed card, then stop the server with Ctrl+C. Then review `git status` and commit as usual.

If the build prints errors, fix them in the file and line it names. Nothing is written until the build passes.

## 1. Add a new project

1. Check the repo is public and has a release:
   ```bash
   curl -s https://api.github.com/repos/Cosmos0560/REPO | grep -E '"private"|"description"'
   ```
   ```bash
   curl -s https://api.github.com/repos/Cosmos0560/REPO/releases | grep -E '"tag_name"|"created_at"' | head -4
   ```
2. Add an object to `data/projects.json` (inside the `[ … ]`, with a comma between objects):
   ```json
   {
     "id": "repo-name",
     "name": "repo-name",
     "tagline": {
       "en": "One or two sentences from the README, SOC-relevant.",
       "ru": "TODO(phase4): One or two sentences from the README, SOC-relevant.",
       "uz": "TODO(phase4): One or two sentences from the README, SOC-relevant."
     },
     "tags": ["Python", "Sigma"],
     "repoUrl": "https://github.com/Cosmos0560/repo-name",
     "version": "v1.0.0",
     "releaseDate": "2027-01-15",
     "status": "released",
     "featured": false,
     "visible": true,
     "order": 9
   }
   ```
   - `id`: lowercase letters, digits and dashes, unique.
   - `status`: `"released"` (needs `repoUrl`, `version` and `releaseDate`) or `"in-progress"` (all three must be `null`).
   - `repoUrl` must start with `https://github.com/Cosmos0560/`.
   - `featured: true` puts it in the top grid. `order` sets the position (lower comes first).
   - `releaseDate` is `YYYY-MM-DD`: the release tag's date in Tashkent time.
   - Optional `"note": "…"` is for you only and never shown.
3. Rebuild and check (above).

## 2. Flip soc-home-lab to released

Only when the repo is public and has a release. Change **only** these fields of the `soc-home-lab` object:

```json
"status": "released",
"repoUrl": "https://github.com/Cosmos0560/soc-home-lab",
"version": "v1.0.0",
"releaseDate": "YYYY-MM-DD"
```

`version` and `releaseDate` must match the GitHub release (the build requires both for a released project). Update the `note` line or delete it. Keep the tagline unless the README says something different. Then rebuild and check: the card loses the amber "In progress" badge and gets a version badge and a GitHub link.

## 3. Add a certificate

Add an object to `"earned"` in `data/certifications.json`:

```json
{
  "id": "issuer-short-name",
  "name": "Full certificate name",
  "issuer": "Issuer",
  "detail": null,
  "date": "2027-02-01",
  "score": null,
  "url": "https://public-verification-link",
  "visible": true
}
```

- `date` is `YYYY-MM-DD`, or `YYYY-MM` when the source gives only a month (e.g. `"2026-12"` for Dec 2026).
- `detail` is an optional short line after the issuer, e.g. a completed learning path: `{"en": "Learning path completed", "ru": "TODO(phase4): Learning path completed", "uz": "TODO(phase4): Learning path completed"}`. Use `null` for a normal certificate.
- `date`, `detail`, `score` and `url` may be `null`. A null value is simply not shown.
- Set `score` (e.g. `"985/1000"`) only if the certificate PDF or the badge page shows it.
- `url` must start with `https://`.

## 4. Move an item from "learning" to "earned"

1. Cut the object out of `"learning"` and paste it into `"earned"`.
2. Set its `"detail"` to `null` (or keep a short localized line, see section 3).
3. Fill `date` and `url` from the certificate or the badge page, and `score` only if a source shows it.
4. Rebuild and check.

Example: the HTB CDSA exam is passed → in `"earned"` add `{"id": "htb-cdsa", "name": "Certified Defensive Security Analyst (CDSA)", "issuer": "Hack The Box", "detail": null, "date": "…", "score": null, "url": "…", "visible": true}`, and remove or keep the `htb-soc-analyst` learning item as you prefer.

## 5. Hide something without deleting it

Set `"visible": false`. Hidden items are not rendered at all (not even in the HTML source).

## 6. After passing the SEC1 exam: update Cyber Security 101

Today the site shows "Cyber Security 101 · Learning path completed" with no date and no link, because the SEC1 exam is not taken yet. Never write "SEC1" or "certified" before the certificate exists.

When TryHackMe issues the SEC1 certificate:

1. Open the certificate (TryHackMe → your profile → Certificates, or the PDF link in the email) and note the issue date and the public certificate URL (it starts with `https://`). If Credly lists it, use the Credly date.
2. In `data/certifications.json`, find the object with `"id": "thm-cyber-security-101"` and change only these fields:
   ```json
   "name": "Cyber Security 101 (SEC1)",
   "detail": null,
   "date": "YYYY-MM-DD",
   "url": "https://…the public certificate link…",
   ```
   Leave `"score": null` unless the certificate itself shows a score. Update or delete the `note` line.
3. Keep it as the third item in `"earned"` (after SAL1 and SOC Level 1), unless you want a different order.
4. Rebuild and check (top of this file). In the browser, the row must read "Cyber Security 101 (SEC1) · TryHackMe · <date>" with a "Certificate" link that opens the right PDF.
5. Record the source in docs/FACTS-CHECK.md (Certifications table).

## 7. CV files

The hero shows one "CV · EN · PDF" button per file that exists in `site/cv/`, with the page's own language first (EN page: EN, RU, UZ; RU page: RU, EN, UZ; UZ page: UZ, EN, RU). The names must be exactly:
`Yakubov_Otabek_SOC_Analyst_L1_EN.pdf`, `Yakubov_Otabek_SOC_Analyst_L1_RU.pdf`, `Yakubov_Otabek_SOC_Analyst_L1_UZ.pdf`.

To replace a CV, overwrite the file with the same name and rebuild (the build only checks that the file exists). Before committing a new CV, check it for a phone number, a home address and its document properties (Title, Author, Creator, Producer), because it becomes public.

## 8. Sitemap date, social image and icons

- **Sitemap `<lastmod>`:** after a real content change on the pages (a new project, certificate, text), set `SITEMAP_LASTMOD` in `scripts/build.mjs` to today's date (`YYYY-MM-DD`) and rebuild. `site/sitemap.xml` is generated: never edit it by hand.
- **Social preview image** (`site/assets/img/og.png`, 1200×630): edit `src/og/og.html`, render it again with the command at the top of that file, and save it under a **new name** (e.g. `og-2.png`), because images are cached for a year. Then set `OG_IMAGE.path` in `scripts/build.mjs` and rebuild. If the text on the image changes, update `meta.ogImageAlt` in all three locales.
- **Icons** (`favicon.ico`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`): generated from `site/assets/img/favicon.svg` and `src/icons/apple-touch-icon.svg` by `node src/icons/render-icons.mjs` (needs Chrome or Edge). Same caching rule: rename the PNGs after a design change and update their links.

## Page texts

Texts that are not in `data/` live in `locales/en.json`, `ru.json` and `uz.json`. All three must have exactly the same keys. When you add a key to `en.json`, add it to `ru.json` and `uz.json` too (as `"TODO(phase4): …"` until it is translated) and use it in `src/template.html` (or `src/thanks.html`, `src/404.html`), or the build fails.
