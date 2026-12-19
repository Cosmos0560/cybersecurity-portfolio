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
  "date": "2027-02-01",
  "score": null,
  "url": "https://public-verification-link",
  "visible": true
}
```

- `date` (`YYYY-MM-DD`), `score` and `url` may be `null`. A null value is simply not shown.
- Set `score` (e.g. `"985/1000"`) only if the certificate PDF or the badge page shows it.
- `url` must start with `https://`.

## 4. Move an item from "learning" to "earned"

1. Cut the object out of `"learning"` and paste it into `"earned"`.
2. Delete its `"detail"` field (earned items have no detail).
3. Fill `date` and `url` from the certificate or the badge page, and `score` only if a source shows it.
4. Rebuild and check.

Example: the HTB CDSA exam is passed → in `"earned"` add `{"id": "htb-cdsa", "name": "Certified Defensive Security Analyst (CDSA)", "issuer": "Hack The Box", "date": "…", "score": null, "url": "…", "visible": true}`, and remove or keep the `htb-soc-analyst` learning item as you prefer.

## 5. Hide something without deleting it

Set `"visible": false`. Hidden items are not rendered at all (not even in the HTML source).

## Page texts

Texts that are not in `data/` live in `locales/en.json`, `ru.json` and `uz.json`. All three must have exactly the same keys. When you add a key to `en.json`, add it to `ru.json` and `uz.json` too (as `"TODO(phase4): …"` until it is translated) and use it in `src/template.html`, or the build fails.
