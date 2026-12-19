# Security and cache headers (`site/_headers`)

Netlify reads `site/_headers` at deploy and sends these headers (docs.netlify.com: "Custom headers"). The file applies to both hosts, https://yakubov.codes and https://cs-portfoliosite.netlify.app, and to branch deploys. Nothing here needs a Netlify UI setting.

Checked locally in Phase 7 (2026-12-19) with a Node server that applies `_headers` the way Netlify does: every header present, 0 CSP violations on `/`, `/ru/`, `/uz/`, the thank-you pages and `/404.html` with the smoke effect running and the contact form sent. After each deploy, check the real response once:

```bash
curl -sI https://redesign--cs-portfoliosite.netlify.app/ | grep -iE "content-security|strict-transport|x-frame|cross-origin|x-content|referrer|permissions"
```

## Headers on every path (`/*`)

| Header | Value | Why |
|---|---|---|
| `Content-Security-Policy` | see below | Stops injected scripts, styles and frames. The strongest protection here, because the page has a form and external links. |
| `Strict-Transport-Security` | `max-age=31536000; includeSubDomains` | Browsers that have visited once use HTTPS only, for one year, also on `www.yakubov.codes`. **No `preload`**: preload is hard to undo and would bind every future subdomain to HTTPS. Netlify may already send its own HSTS header on custom domains: after the deploy, check that the response has exactly one HSTS line with this value. |
| `X-Frame-Options` | `DENY` | Old-browser twin of `frame-ancestors 'none'`: nobody can put the site in a frame (clickjacking). |
| `Cross-Origin-Opener-Policy` | `same-origin` | A page this site opens, or that opens it, gets no `window.opener` handle across origins. External links also use `rel="noopener noreferrer"`. |
| `X-Content-Type-Options` | `nosniff` | The browser trusts the declared content type, so a file cannot be run as a script by guessing. |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Other sites see only `https://yakubov.codes`, never the full path; nothing over plain HTTP. |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=()` | The site never needs these, so no script can ask for them. |

### Content-Security-Policy, directive by directive

```
default-src 'self'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self'; connect-src 'self';
manifest-src 'self'; form-action 'self'; frame-ancestors 'none'; base-uri 'self'; object-src 'none'; upgrade-insecure-requests
```

| Directive | What it allows | Needed by |
|---|---|---|
| `default-src 'self'` | Anything not listed below: only this site | fallback |
| `script-src 'self'` | Only `assets/js/*.js` files. **No `unsafe-inline`, no `unsafe-eval`.** | `main.js`, `form.js`, `smoke.js` (WebGL needs no CSP permission: the shaders are strings compiled by WebGL, not JavaScript eval) |
| `style-src 'self'` | Only `assets/css/*.css`. No inline `style` attributes or `<style>` (a test checks every generated page). | `main.css`, `nojs.css` |
| `font-src 'self'` | Self-hosted woff2 fonts | `assets/fonts/` |
| `img-src 'self'` | Images from this site only. `data:` was removed in Phase 7: no page uses a data URL. | favicons, `og.png` is only read by social networks |
| `connect-src 'self'` | `fetch()` to this site only | the contact form POST to `/` (Netlify Forms) |
| `manifest-src 'self'` | `site.webmanifest` | added in Phase 7 (it would also fall back to `default-src`) |
| `form-action 'self'` | Forms may post only to this site | the no-JS form post to `/thanks/`, `/ru/thanks/`, `/uz/thanks/` |
| `frame-ancestors 'none'` | No site may frame this one | clickjacking protection |
| `base-uri 'self'` | No injected `<base>` can redirect relative links | hardening |
| `object-src 'none'` | No plugins (`<object>`, `<embed>`) | hardening |
| `upgrade-insecure-requests` | Any `http://` sub-resource is loaded over HTTPS | hardening (the local test server leaves it out, because it runs on plain http) |

**JSON-LD.** Each home page has one `<script type="application/ld+json">` block (structured data for search engines). Browsers treat a script with a non-JavaScript type as a data block and never execute it, so `script-src` does not apply: the check in Phase 7 showed 0 CSP violations. The build writes it with `safeJson()` (`<` escaped), so its text can never close the `<script>` element.

**Netlify Drawer / preview toolbar.** Branch deploys may show Netlify's collaboration toolbar, which loads its own scripts. Our CSP blocks it on purpose; console messages that come only from that toolbar are not site errors.

## Cache headers

| Path | `Cache-Control` | Why |
|---|---|---|
| `/assets/fonts/*` | `public, max-age=31536000, immutable` | Fonts never change under the same name. |
| `/assets/img/*`, `/favicon.ico`, `/apple-touch-icon.png` | `public, max-age=31536000, immutable` | Same for images and icons. |
| HTML, CSS, JS, `site.webmanifest`, `sitemap.xml`, `robots.txt`, CV PDFs | Netlify default (`public, max-age=0, must-revalidate`) | Their file names have no content hash, so a long cache would keep old versions in browsers after a deploy. Netlify's CDN still serves them fast and revalidates cheaply (ETag). |

**Rule for later changes:** a changed image, icon or font must get a **new file name** (for example `og-2.png`), and every reference must be updated (`OG_IMAGE` in `scripts/build.mjs`, the templates, `site.webmanifest`). Otherwise browsers and social networks keep the old file for up to a year.

## What is deliberately not set

- `Cross-Origin-Embedder-Policy` / `Cross-Origin-Resource-Policy`: not needed (no shared memory, nothing to protect from embedding beyond `frame-ancestors`), and COEP could break future third-party embeds.
- `X-XSS-Protection`: deprecated; modern browsers ignore it, and the CSP covers XSS.
- HSTS `preload`: see above. Can be added later, when every subdomain is sure to stay on HTTPS (then submit at hstspreload.org).
