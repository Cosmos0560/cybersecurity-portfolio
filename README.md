# yakubov.codes

Source of my portfolio: [yakubov.codes](https://yakubov.codes)

**Otabek Yakubov**, SOC Analyst L1, Tashkent.

## Stack

Static HTML, CSS and vanilla JavaScript. No framework and no build step on the server. Hosted on Netlify.
The three language pages are generated locally by a small Node script (zero dependencies) and committed.

## Structure

| Path | Contents |
|---|---|
| `site/` | The website. This is the only folder that gets published. The home pages (`site/index.html`, `site/ru/index.html`, `site/uz/index.html`), the thank-you pages, `site/404.html` and `site/sitemap.xml` are **generated**. Hand-written: `_headers` ([docs/SECURITY-HEADERS.md](docs/SECURITY-HEADERS.md)), `robots.txt`, `site.webmanifest`, assets. |
| `src/template.html` | The one page template for all languages. `src/thanks.html`: contact-form thank-you page. `src/404.html`: the trilingual 404 page |
| `src/og/`, `src/icons/` | Editable sources of the social preview image and the icons (not published; how to render them: [docs/ADDING-CONTENT.md](docs/ADDING-CONTENT.md) section 8) |
| `locales/` | `en.json`, `ru.json`, `uz.json`: every text on the page, by key |
| `data/` | `projects.json`, `certifications.json`, `ctf.json`: the content lists ([docs/ADDING-CONTENT.md](docs/ADDING-CONTENT.md)) |
| `scripts/` | `build.mjs` (the build) and `build.test.mjs` (its tests) |
| `docs/` | Audit, facts check, phase reports, how-tos, the design reference, [DOMAIN.md](docs/DOMAIN.md) (domain, DNS, HTTPS, renewal) and [SECURITY-HEADERS.md](docs/SECURITY-HEADERS.md) |
| `CLAUDE.md`, `PLAN.md` | Project notes and the redesign plan |
| `netlify.toml` | Netlify settings |

## Build

Needs Node 18 or newer (`node -v`). All commands are for Git Bash, from the repo root.

```bash
node scripts/build.mjs
```
Validates everything and writes the three home pages (`site/index.html`, `site/ru/index.html`, `site/uz/index.html`) and the three contact-form thank-you pages (`site/thanks/`, `site/ru/thanks/`, `site/uz/thanks/`, from `src/thanks.html`), the trilingual `site/404.html` (from `src/404.html`, rendered once, all paths root-absolute) and `site/sitemap.xml` (the three home pages with hreflang alternates; `<lastmod>` is `SITEMAP_LASTMOD` in `scripts/build.mjs`). How the form works: [docs/FORMS.md](docs/FORMS.md).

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
- `en.json` has a key that neither template uses, or a template uses a key, variable or field that does not exist;
- a data file breaks its schema (see [docs/ADDING-CONTENT.md](docs/ADDING-CONTENT.md)), for example an unknown `status`, a missing field, a duplicate `id`, a `repoUrl` outside `https://github.com/Cosmos0560/`, or an `"in-progress"` project with a `repoUrl`;
- data or locales contain a name that must never be on the site (list in `FORBIDDEN_NAMES` in `scripts/build.mjs`).

Never edit the generated pages by hand: `--check` will fail.

**Translator notes.** A locale key that starts with `//` (for example `"//ctf.members"` in `ru.json`) is a note: it is never rendered, needs no match in `en.json` and cannot be used in a template. The two notes in `ru.json` explain the Russian plural forms; a test fails if a number changes so that the form no longer fits.

### Template syntax (`src/template.html`, `src/thanks.html`, `src/404.html`)

| Syntax | Meaning |
|---|---|
| `{{nav.projects}}` | Text from the current locale file, HTML-escaped. Every `{{…}}` output is escaped, so `<script>` becomes `&lt;script&gt;`. |
| `{{$lang}}` | A per-language variable (below) |
| `{{@personLd}}` | A value written as JSON, not HTML-escaped (`<` becomes `\u003c`). Only for the `<script type="application/ld+json">` block; the only value is `@personLd` (schema.org Person built by `personLd()` in `scripts/build.mjs`). |
| `{{#each projects.featured}} … {{/each}}` | Repeat for every item of a list. Lists: `projects.featured`, `projects.more`, `certs.earned`, `certs.learning`, `ctf`, any locale key whose value is a list (e.g. `skills.siem`), and the variables `$languages`, `$alternates`, `$ogAlternates`, `$cv`, `$preloads`, `$notFound`. |
| `{{.name}}` | A field of the current item. Localized fields (`{"en":…,"ru":…,"uz":…}`) give the current language. |
| `{{.}}` | The current item of a list of strings (e.g. inside `{{#each .tags}}`) |
| `{{#if .repoUrl}} … {{else}} … {{/if}}` | Only if the value is set (not null, false, empty text or an empty list). `{{#unless X}}` is the opposite. |
| `{{! comment }}` | Removed from the output |

Only `visible: true` items reach the page. Projects are sorted by `order`.

**Per-language variables:** `$lang` (en, ru, uz), `$root` (`"/"` on the 404 page, `""` on `/`, `"../"` on `/ru/` and `/uz/` and `/thanks/`, `"../../"` on `/ru/thanks/` and `/uz/thanks/`; put in front of every asset path), `$home` (link to the page's own home page: `"./"`, or `"../"` on a thank-you page), `$thanksPath` (root-absolute form action: `/thanks/`, `/ru/thanks/`, `/uz/thanks/`), `$canonical` (absolute page URL), `$ogLocale`, `$ogImage` (absolute URL of the social image), `$ogImageWidth`, `$ogImageHeight`, `$langName`, `$releasedCount` (number of visible released projects), `$hasCv`, `$hasEarned`, `$hasLearning`, `$hasCtf`, `$hasProjectsMore`.
**Per-language lists:** `$languages` (switcher: `.code .label .name .href .current`), `$alternates` (hreflang links incl. `x-default`), `$cv` (CV buttons: `.lang .label .name .href`, own language first, only for PDFs that exist in `site/cv/`), `$preloads` (first-screen fonts), `$ogAlternates` (`.locale`: the two other og:locale values), `$notFound` (404 page only: one entry per language with `.lang .href .title .text .link`, from the `notFound.*` keys of all three locales).

## Smoke effect

The blue smoke behind the page is a small WebGL fluid simulation in `site/assets/js/smoke.js`, ported from the approved design (`docs/design-reference/Main.dc.html`). It appears only while the mouse moves and fades out in about 1–2 seconds.

**How it works**
- `main.js` adds `smoke.js` after the page has finished loading, and only for a mouse or trackpad (`hover: hover`, `pointer: fine`) without "reduce motion". Phones and tablets never download it.
- No WebGL is created until the first mouse move. Each move adds a small puff of "dye" and a push of velocity. Every frame runs: splat → curl → vorticity → divergence → pressure (20 iterations) → gradient subtract → advect velocity → advect dye → display.
- The canvas (`#smoke-canvas`) sits behind all content (`position: fixed`, `z-index: 0`, `pointer-events: none`, `aria-hidden`). It never takes focus or clicks.
- The animation loop stops completely about 4 s after the last mouse move, and whenever the tab is hidden. It restarts on the next move.
- On resize it rebuilds its textures and frees the old ones. It survives a lost WebGL context (the browser restores it, and the next move rebuilds the simulation).
- It switches itself off, without any console message, if: "reduce motion" is on, there is no hover or only a coarse pointer, WebGL or half-float render targets are missing, or anything fails. **There is no fallback**: the page simply has its plain background.

**Tuning:** the `SMOKE` object at the top of `smoke.js`.

| Setting | Default | Meaning |
|---|---|---|
| `color` | `#3B8CFF` | The only hue (the design reference default). Puffs vary in brightness only. |
| `intensity` | `1` | How much smoke one mouse move adds |
| `jitter` | `0.3` | Brightness variation per puff (70–130 %) |
| `peakAlpha` | `0.25` | Maximum opacity anywhere. Text contrast was measured at this value: **do not raise it.** |
| `radiusPx` | `64` | Puff size in CSS pixels |
| `dyeDissipation` | `1.4` | How fast the smoke fades (reference 1.15; higher is faster) |
| `velocityDissipation` | `0.25` | How fast the motion calms down |
| `curl` | `22` | Swirl strength |
| `idleStopMs` | `4000` | When the loop stops after the last move |

The other values (pressure, resolutions, DPR cap 1.5, size cap 4096 px) rarely need changing.

**Turn it off**
- For one visitor: the OS or browser "reduce motion" setting.
- For everyone: delete the first block in `site/assets/js/main.js` (the one that loads `smoke.js`). The empty canvas stays harmless. To remove it completely, also delete `site/assets/js/smoke.js`, the `.smoke` lines in `site/assets/css/main.css` and the `<div class="smoke">` line in `src/template.html`, then run `node scripts/build.mjs`.

## Run it locally

```bash
python -m http.server 8000 -d site
```

Then open http://localhost:8000, http://localhost:8000/ru/ and http://localhost:8000/uz/.
This server does not send the headers in `site/_headers` and shows no 404 page; Netlify does both.
