# Domain, DNS, Netlify and HTTPS

State verified by the owner on 2026-12-17 (CLAUDE.md §4). Every click path below says what to look for: **verify the label in the current UI**, because Name.com and Netlify change their screens.

## Registrar: Name.com

| Item | Value |
|---|---|
| Domain | `yakubov.codes` |
| Registrar | Name.com (sign in with your Name.com account; the login is not stored in this repo) |
| Nameservers | Name.com's own nameservers (DNS is managed at Name.com, not at Netlify) |
| Paid until | **2027-06-08** |
| Auto-renew | **OFF** |
| Renewal price | **$94.99 per year** |
| Decision needed | **before 2027-05-01**: renew `yakubov.codes`, or move to a cheaper domain (section "Moving to a cheaper domain") |

Put a reminder in your calendar for 2027-04-15, so there is time to decide and, if you move, to keep both domains running during the switch.

**If you renew:** Name.com → **My Domains** → `yakubov.codes` → **Renew** (or turn **Auto-renew** on). Renew before 2027-06-08: after that date the site goes offline, and an expired domain can be lost.

## DNS records (at Name.com)

| Type | Host | Answer | Purpose |
|---|---|---|---|
| `A` | `@` (yakubov.codes) | `75.2.60.5` | Netlify's load balancer for apex domains |
| `CNAME` | `www` | `cs-portfoliosite.netlify.app` | `www.yakubov.codes` → Netlify |

Netlify also shows an unused DNS zone for the domain. It is harmless, because the nameservers point to Name.com; do not delete or use it without a reason.

Check from Git Bash (Windows has `nslookup`):

```bash
nslookup yakubov.codes
```
```bash
nslookup www.yakubov.codes
```
Expected: `75.2.60.5`, and `www` as an alias of `cs-portfoliosite.netlify.app`.

## Netlify

| Item | Value |
|---|---|
| Plan | Free **legacy** plan (no credit costs) |
| Team | "Student-Accaunt" |
| Project | `cs-portfoliosite` |
| Production branch | `main` (changes only at the Phase 8 launch merge) |
| Build command | empty (the site is static, see `netlify.toml`) |
| Publish directory | `site` |
| Fallback URL | https://cs-portfoliosite.netlify.app |
| Branch deploys | `redesign` only → https://redesign--cs-portfoliosite.netlify.app (never click **Publish deploy** on a branch deploy) |
| Domains | `yakubov.codes` (primary) and `www.yakubov.codes` (redirects to the apex with 301) |
| Forms | `contact` (docs/FORMS.md) |
| Headers | from `site/_headers` (docs/SECURITY-HEADERS.md) |

## HTTPS

- Certificate: **Let's Encrypt**, issued and renewed by Netlify. It covers both names (`yakubov.codes` and `www.yakubov.codes` in the certificate's SAN list).
- Auto-renewal before **2027-03-17** (Netlify renews by itself; nothing to do). Check: Netlify → **Domain management** → **HTTPS** (verify the label) shows the certificate and its expiry.
- `www` → apex is a 301 redirect, done by Netlify because `yakubov.codes` is the primary domain.
- HSTS is sent by `site/_headers` (`max-age=31536000; includeSubDomains`, no preload).

## Every place the URL appears

Update all of these if the domain ever changes. ✅ = in this repository, changed by Claude Code; 👤 = you change it.

| Where | What | Who |
|---|---|---|
| `scripts/build.mjs` | `SITE_URL` (canonical, hreflang, og:url, og:image, JSON-LD `url`, sitemap) | ✅ |
| `site/robots.txt` | `Sitemap:` line | ✅ |
| `src/og/og.html` + `site/assets/img/og.png` | the domain printed on the social image (render again, save under a new name) | ✅ |
| `site/assets/img/…`, `site/site.webmanifest` | no domain (relative paths), nothing to change | – |
| `README.md`, `CLAUDE.md`, `docs/*.md` | text mentions | ✅ |
| CV PDFs (`site/cv/…_EN.pdf`, `_RU.pdf`, `_UZ.pdf`) | the portfolio link in all three CVs | 👤 then copy the new PDFs into `site/cv/` |
| LinkedIn | profile **Contact info** → website, and any post or Featured link | 👤 |
| GitHub | profile **Website** field (Cosmos0560) and the **About → Website** of the `cybersecurity-portfolio` repo | 👤 |
| Credly | profile website link, if set | 👤 |
| TryHackMe / Hack The Box | profile website or social links, if set | 👤 |
| Telegram | channel `@yakubov_portfolio` description and pinned post | 👤 |
| hh.uz | resume → portfolio / website link | 👤 |
| Netlify | the new domain added to `cs-portfoliosite` (below) | 👤 |
| Google Search Console (if you add it later) | add the new domain as a property and use **Change of address** | 👤 |

## Moving to a cheaper domain later

Do this only after deciding, ideally in April 2027, while `yakubov.codes` is still paid. The old domain must stay registered for about **one more year** after the move, so its 301 redirects keep sending visitors, search engines and old CV links to the new address.

1. **Buy the new domain** (any registrar). Keep auto-renew in mind.
2. **Netlify** → project `cs-portfoliosite` → **Domain management** → **Add a domain** (verify the label) → enter the new domain. Netlify shows the DNS records to create: an `A` record for the apex (`75.2.60.5` today, but copy what Netlify shows) and a `CNAME` for `www` → `cs-portfoliosite.netlify.app`. Create them at the new registrar.
3. Wait until Netlify shows the new domain as verified and has issued its Let's Encrypt certificate (HTTPS section).
4. In Netlify, **make the new domain primary**. Keep `yakubov.codes` on the project as a domain alias, so Netlify still answers and serves HTTPS for it.
5. Ask Claude Code to prepare the code change on a branch (one commit):
   - `SITE_URL` in `scripts/build.mjs`, the `Sitemap:` line in `site/robots.txt`, then `node scripts/build.mjs` (canonical, hreflang, og:url, og:image, JSON-LD and sitemap follow automatically);
   - `site/_redirects` with forced 301s from the old domain, path kept, for example:
     ```
     https://yakubov.codes/*      https://NEW-DOMAIN/:splat  301!
     https://www.yakubov.codes/*  https://NEW-DOMAIN/:splat  301!
     ```
   - a new social image (`og-2.png`) with the new domain printed on it, and the docs above.
6. You push and check the redirects:
   ```bash
   curl -sI https://yakubov.codes/ru/ | grep -iE "^HTTP|^location"
   ```
   Expected: `301` and `location: https://NEW-DOMAIN/ru/`.
7. Update every 👤 row in the table above (CVs first).
8. Keep `yakubov.codes` registered (auto-renew on) for about a year, then let it expire and remove it from Netlify and from `site/_redirects`.
