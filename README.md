# yakubov.codes

Source of my portfolio: [yakubov.codes](https://yakubov.codes)

**Otabek Yakubov**, SOC Analyst L1 (entry level), Tashkent.

## Stack

Static HTML, CSS and vanilla JavaScript. No framework and no build step on the server. Hosted on Netlify.
The three language pages are generated locally by a small Node script (zero dependencies) and committed.

## Structure

| Path | Contents |
|---|---|
| `site/` | The website. This is the only folder that gets published. `site/index.html`, `site/ru/index.html` and `site/uz/index.html` are **generated**. |
| `src/template.html` | The one page template for all languages |
| `locales/` | `en.json`, `ru.json`, `uz.json`: every text on the page, by key |
| `data/` | `projects.json`, `certifications.json`, `ctf.json`: the content lists ([docs/ADDING-CONTENT.md](docs/ADDING-CONTENT.md)) |
| `scripts/` | `build.mjs` (the build) and `build.test.mjs` (its tests) |
| `docs/` | Audit, facts check, phase reports, how-tos and the design reference |
| `CLAUDE.md`, `PLAN.md` | Project notes and the redesign plan |
| `netlify.toml` | Netlify settings |

## Build

Needs Node 18 or newer (`node -v`). All commands are for Git Bash, from the repo root.

```bash
node scripts/build.mjs
```
Validates everything and writes the three pages.

```bash
node scripts/build.mjs --check
```
Fails if the committed pages are not what a fresh build would produce. It also prints how many `TODO(phase4)` and `TODO(owner)` markers are left.

```bash
node --test scripts/
```
Runs the tests.

The build stops with a list of errors if:
- a locale is missing a key of `en.json`, has an extra key, or uses a list where `en.json` has text (or the other way round);
- `en.json` has a key the template never uses, or the template uses a key, variable or field that does not exist;
- a data file breaks its schema (see [docs/ADDING-CONTENT.md](docs/ADDING-CONTENT.md)), for example an unknown `status`, a missing field, a duplicate `id`, a `repoUrl` outside `https://github.com/Cosmos0560/`, or an `"in-progress"` project with a `repoUrl`;
- data or locales contain a name that must never be on the site (list in `FORBIDDEN_NAMES` in `scripts/build.mjs`).

Never edit the generated pages by hand: `--check` will fail.

### Template syntax (`src/template.html`)

| Syntax | Meaning |
|---|---|
| `{{nav.projects}}` | Text from the current locale file, HTML-escaped. Every `{{…}}` output is escaped, so `<script>` becomes `&lt;script&gt;`. |
| `{{$lang}}` | A per-language variable (below) |
| `{{#each projects.featured}} … {{/each}}` | Repeat for every item of a list. Lists: `projects.featured`, `projects.more`, `certs.earned`, `certs.learning`, `ctf`, any locale key whose value is a list (e.g. `skills.siem`), and the variables `$languages`, `$alternates`, `$cv`, `$preloads`. |
| `{{.name}}` | A field of the current item. Localized fields (`{"en":…,"ru":…,"uz":…}`) give the current language. |
| `{{.}}` | The current item of a list of strings (e.g. inside `{{#each .tags}}`) |
| `{{#if .repoUrl}} … {{else}} … {{/if}}` | Only if the value is set (not null, false, empty text or an empty list). `{{#unless X}}` is the opposite. |
| `{{! comment }}` | Removed from the output |

Only `visible: true` items reach the page. Projects are sorted by `order`.

**Per-language variables:** `$lang` (en, ru, uz), `$root` (`""` on `/`, `"../"` on `/ru/` and `/uz/`, put in front of every asset path), `$canonical` (absolute page URL), `$ogLocale`, `$langName`, `$releasedCount` (number of visible released projects), `$hasCv`, `$hasEarned`, `$hasLearning`, `$hasCtf`, `$hasProjectsMore`.
**Per-language lists:** `$languages` (switcher: `.code .label .name .href .current`), `$alternates` (hreflang links incl. `x-default`), `$cv` (CV buttons, own language first, only for PDFs that exist in `site/cv/`), `$preloads` (first-screen fonts).

## Run it locally

```bash
python -m http.server 8000 -d site
```

Then open http://localhost:8000, http://localhost:8000/ru/ and http://localhost:8000/uz/.
This server does not send the headers in `site/_headers`; Netlify does.
