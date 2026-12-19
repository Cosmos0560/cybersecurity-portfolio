# Link check (Phase 4, 2026-12-19)

Scope: every external link in the generated `site/index.html`, `site/ru/index.html` and `site/uz/index.html`. All three pages carry the same 19 unique external links (16 in the page body, 3 in `<head>`: canonical and hreflang).

Method: `curl -s -L` (follow redirects, 25 s timeout) with a desktop Chrome User-Agent and normal `Accept` headers. Sites that answer bots with 200 for any name (Telegram) or block bots (TryHackMe, LinkedIn) were checked by content or in a real browser too.

## External links

| Link | Where | Status | Result |
|---|---|---|---|
| https://github.com/Cosmos0560 | Contact | 200 | OK |
| https://github.com/Cosmos0560/mini-siem | Project card | 200 | OK. API: public, latest release v1.0.0 (2026-10-06) |
| https://github.com/Cosmos0560/soc-log-analyzer | Project card | 200 | OK. API: public, latest release v1.0.0 (published 2026-11-15 19:20 UTC = 2026-11-16 Tashkent) |
| https://github.com/Cosmos0560/ai-security-assistant | Project card | 200 | OK. API: public, latest release v1.1.0 (2026-11-26), nothing later |
| https://github.com/Cosmos0560/web-security-lab | Project card | 200 | OK. API: public, latest release v1.0.0 (tag 2026-11-28, published 2026-11-29 UTC) |
| https://github.com/Cosmos0560/file-integrity-monitor | Project card | 200 | OK. API: public, latest release v1.0.0 (2026-10-12) |
| https://github.com/Cosmos0560/secret-scanner | Project card | 200 | OK. `releases/latest` → v1.0.0 (2026-11-11). API rate limit was reached, so checked on the web page |
| https://github.com/Cosmos0560/network-scanner | Project card | 200 | OK. `releases/latest` → v1.0.0 (2026-10-08), checked on the web page |
| https://assets.tryhackme.com/certification-certificate/6b17ddf17b45d31b62a47084.pdf | SAL1 "Certificate" | 200 `application/pdf` | OK (file starts with `%PDF-1.4`) |
| https://www.credly.com/users/otabek-yakubov-soc | "All badges on Credly", Contact | 200 | OK. `badges.json` lists "Security Analyst Level 1 (SAL1)" |
| https://tryhackme.com/p/SOCAnalystL2 | Contact | 200 to curl, but a "Vercel Security Checkpoint" page | **Blocked for bots, verified manually** in a real browser: profile "SOCAnalystL2" loads and shows "SAL1 Certified" |
| https://profile.hackthebox.com/profile/019fb127-c67a-730c-b2f4-bac44bf84b92 | Contact | 200 | OK. Page title "SOCAnalystL2 \| Hack The Box" |
| https://www.linkedin.com/in/otabek-yakubov-a68007197 | Contact | **999** | **Blocked for bots, verify manually.** A real browser without login is sent to LinkedIn's sign-up wall, so the profile could not be seen. Not broken |
| https://t.me/yakubov_portfolio | Contact | 200 | OK. The page has a Telegram title block (a made-up name returns 200 without it) |
| https://t.me/YaKuBoV06_99 | Contact | 200 | OK, same content check |
| mailto:yakubov99it@gmail.com | Contact | n/a | Correct address and syntax. Not sent (sending mail is the owner's Phase 6 test) |
| https://yakubov.codes/ | canonical / hreflang en, x-default | 200 | OK |
| https://yakubov.codes/ru/ | canonical / hreflang ru | **404 today** | Expected: production `main` is still the old one-page site. Becomes 200 after the Phase 8 launch merge. Re-check then |
| https://yakubov.codes/uz/ | canonical / hreflang uz | **404 today** | Same as above |

**Not linked anywhere (by rule):** soc-home-lab (private; `github.com/Cosmos0560/soc-home-lab` returns 404 to visitors, and the card has no link).

## Both hosts

| URL | Status |
|---|---|
| https://redesign--cs-portfoliosite.netlify.app/ , `/ru/` , `/uz/` | 200, 200, 200 (the last pushed commit, before this phase) |
| https://cs-portfoliosite.netlify.app/ | 200 (production) |

All page-internal paths are relative (CLAUDE.md §5), so the same files work on yakubov.codes and on the netlify.app hosts.

## Internal links (all three pages)

- 7 in-page anchors (`#main`, `#projects`, `#certifications`, `#ctf`, `#skills`, `#about`, `#contact`): all resolve to an element with that `id`.
- 13 relative links and sources (CSS, JS, fonts, favicon, language switcher, 3 CV files): all exist in `site/`.

## Re-run

```bash
cd /c/Studies/Portfolio-Website
```
```bash
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36"; for u in $(grep -ohE 'href="https?:[^"]+"' site/index.html site/ru/index.html site/uz/index.html | sed 's/href="//;s/"$//' | sort -u); do echo "$u -> $(curl -s -o /dev/null -L --max-time 25 -A "$UA" -w '%{http_code}' "$u")"; done
```
