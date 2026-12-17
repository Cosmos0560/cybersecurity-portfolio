# Phase 0 audit: yakubov.codes

Audited 2026-12-17. Source: ZIP export of `YaKuBoVO/cybersecurity-portfolio` (main, 768bad5).
No site file was changed. Secrets are shown as `<redacted>`.

## 1. Findings by severity

| # | Severity | Finding | Where | Fixed in |
|---|---|---|---|---|
| 1 | Critical | Telegram bot token and chat ID in client-side code. Unused. Must go before the first commit. | `script.js:8`, `script.js:9` | Phase 1 |
| 2 | Critical | The same token and chat ID are still public in three places: the live `script.js`, the public old repo and its history, and every old Netlify deploy permalink. | see section 2 | Phase 1, then cleanup after launch |
| 3 | High | The contact form never delivers anything by itself. | `index.html:158-176`, `script.js:138-150` | Phase 6 |
| 4 | High | `home-soc-lab` holds only a 384-byte README that is a personal profile. It is planned as a flagship card. | GitHub | Question 2 |
| 5 | Medium | Planned form notifications only work if the recipient is a Netlify team member or has confirmed a Netlify email. | Netlify docs | Phase 6 |
| 6 | Medium | Space Grotesk has no Cyrillic, so Russian headings would fall back to a system font. | design reference | Phase 2 |
| 7 | Medium | Text contrast failures (as low as 2.04:1). | `style.css` | Redesign |
| 8 | Medium | No `prefers-reduced-motion` support, while several animations run forever or on scroll. | `style.css`, `script.js` | Redesign |
| 9 | Low | No canonical tag, no `og:image`, no Twitter card, no `robots.txt`, `sitemap.xml` or custom 404 page. | `index.html:12` | Phase 7 |
| 10 | Low | No CSP, `X-Content-Type-Options`, `Referrer-Policy` or `Permissions-Policy` headers. | live headers | Phases 2 and 7 |

## 2. Secrets

Command run (case-insensitive, output masked):
`grep -rnE "[0-9]{8,10}:AA[0-9A-Za-z_-]{30,}|chat_?id|api[_-]?key|secret|token" --exclude-dir=graphify-out .`

| Match | Verdict |
|---|---|
| `script.js:6` | Comment that mentions a token. Remove with the object. |
| `script.js:8` | **Telegram bot token `<redacted>`** |
| `script.js:9` | **Telegram chat ID `<redacted>`** |
| `script.js:135` | Comment claiming no secret is stored in the browser. This is false today, and becomes true once the object is gone. |
| `Main.dc.html:199, 203, 204` | The project name `secret-scanner`. Harmless. |
| `.gitignore:18` | Comment. Harmless. |

- The object is `const TELEGRAM = {…}` at `script.js:7-10`. Its introducing comment is at lines 5-6.
- **Nothing uses it.** `TELEGRAM` appears once, at its definition, and `chatId` once, at line 9.
- The exact token and chat ID values appear in no other file, including `graphify-out/`.
- Extra patterns also came back empty: AWS, GitHub, Google, Slack, OpenAI/Anthropic-style keys, JWTs, private keys, webhook URLs.
- No phone number was found.
- I did not test whether the token is really dead, because that would mean using it. You stated it is revoked.

**Where it is still public**
1. `https://yakubov.codes/script.js`, until the Phase 1 deploy.
2. `YaKuBoVO/cybersecurity-portfolio`, which is public, until you make it private.
3. Old Netlify deploy permalinks (`<deploy-id>--cs-portfoliosite.netlify.app`). Netlify says their content never changes, so they survive Phase 1. Delete them after launch, once you no longer need them for rollback.

**Problem in the draft Phase 1 check.** The draft greps the whole folder for `TELEGRAM` and expects `CLEAN`. CLAUDE.md, PLAN.md and this file contain that word, so it could never print `CLEAN`. PLAN.md uses two checks instead: the token pattern everywhere, and the object name in site files only.

## 3. File inventory

| File | Size | Purpose | Notes |
|---|---|---|---|
| `index.html` | 20.9 KB | The whole one-page site | Very long single-line sections, broken markup below |
| `style.css` | 28.9 KB | All styling | 17 unused classes |
| `script.js` | 5.6 KB | Cursor, nav, typewriter, reveal, bars, form | Contains the secret |
| `photos/logo-favicon.svg` | 0.6 KB | "OY" favicon | Cyan/purple/red gradient. Text uses a font the file cannot load. |
| `docs/design-reference/Main.dc.html` | 44.3 KB | Approved design | Not runnable and not deployed today |

The live files are byte-identical to this folder (SHA-256 compared for all four site files). All files are UTF-8 with LF line endings.

### Dead code
- CSS classes never used: `blog-cta`, `blog-date`, `btn-ghost`, `featured-post`, `footer-subscribe`, `hero-stats`, `highlight-red`, `in-progress`, `purple-fill`, `stat`, `stat-divider`, `stat-label`, `stat-num`, `subscribe-msg`, `subscribe-row`, `subscribe-sub`, `subscribe-title`.
- `.team-card h4` and `.tl-content h4` (`style.css:461`, `588`) match nothing, because the HTML uses `h3`.
- `highlight-blue` is used in the HTML but has no CSS rule, so those words are not highlighted.
- Eight empty section comments sit after `</main>` (`index.html:179-193`).

### Broken or weak markup
- `index.html:22`: the logo is a `<div href="#hero">`. A div cannot be a link, so it does nothing.
- `index.html:139`: empty `target=""`.
- `index.html:9`: preconnects to `fonts.googleapis.com` but not to `fonts.gstatic.com`, which serves the font files.
- `index.html:155-156`: the HackNow link lands on a login page, and the PortSwigger link is the general lab list. Neither shows your profile.
- Seven inline `style` attributes. A strict CSP would block them.

### Accessibility
- Contrast failures in 12 elements. Worst: `#4a5070` on `#1c2035` at 2.04:1. Purple badges reach 4.09:1. AA needs 4.5:1.
- `body { cursor: none }` hides the mouse pointer on desktop. If the script fails, there is no moving pointer at all.
- The hamburger label always says "Open navigation menu", and there is no `aria-controls`.
- The typewriter rewrites text constantly, and is empty without JavaScript.
- Good: skip link, `:focus-visible` outline, form labels, `lang="en"`.

### Performance
- Render-blocking: Google Fonts CSS, `style.css`, and `script.js` (flagged by Lighthouse).
- Two separate scroll listeners. One queries the DOM on every scroll event.
- Constant animation: three rings, three orbit dots, glitch, pulse, blink.

### External requests
`fonts.googleapis.com` (1 CSS file) and `fonts.gstatic.com` (5 woff2 files). No analytics or trackers. Self-hosting fonts removes both.

## 4. Why the contact form does not deliver

1. The `<form>` has no `data-netlify`, no `name`, no `action` and no `method`, so Netlify never registers it.
2. No field has a `name` attribute. Even a normal submit would send nothing.
3. `script.js:141` cancels the submit and opens a `mailto:` link. The message is sent only if the visitor has a mail app set up and presses Send there.
4. There is no success or error message, so a visitor without a mail app sees nothing happen.

## 5. Live site verification

### HTTP
| URL | Result |
|---|---|
| `https://yakubov.codes` | 200 |
| `https://www.yakubov.codes` | 301 → `https://yakubov.codes/` |
| `http://yakubov.codes` | 301 → `https://yakubov.codes/` |
| `http://www.yakubov.codes` | 301 → https www → 301 → apex (two hops, fine) |
| `https://cs-portfoliosite.netlify.app` | 200, with a `Link: <https://yakubov.codes/>; rel="canonical"` header |

The only security header is `Strict-Transport-Security: max-age=31536000`. `robots.txt`, `sitemap.xml` and `favicon.ico` return 404. The redesign branch URL returns 404, as expected at this stage.

### TLS: as expected
Let's Encrypt, SAN covers `yakubov.codes` and `www.yakubov.codes`, valid 2026-12-17 to 2027-03-17.

### DNS: as expected
- A `yakubov.codes` → `75.2.60.5`
- CNAME `www` → `cs-portfoliosite.netlify.app`
- NS: four `name.com` servers. No CAA record.
- The default resolver on this PC refused the queries, so these results come from 1.1.1.1 and 8.8.8.8. To repeat: `nslookup yakubov.codes 1.1.1.1`

### Lighthouse baseline (mobile, current live site)
Lighthouse 13.9.0, 2026-12-17, one run. The report file was deleted.

| Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|
| **93** | **95** | **100** | **100** |

FCP 2.5 s, LCP 2.5 s, TBT 10 ms, CLS 0.006, Speed Index 3.2 s, 89 KiB total.
The old site already passes 90 in all four categories, so the redesign should match or beat these numbers.

## 6. Facts checked

### Repositories (github.com/Cosmos0560)
| Name | Public | Release | Pushed | Topics | Description on GitHub |
|---|---|---|---|---|---|
| ai-security-assistant | yes | v1.1.0 | 2026-11-26 | 15 | LLM triage for SOC alerts hardened against indirect prompt injection. Runs locally on Ollama (qwen3:8b) or Claude Haiku 5.5. Defenses cut attack success 17/60→3/60 (local) and 8/60→0/60 (Haiku). |
| mini-siem | yes | v1.0.0 | 2026-10-06 | none | Self-hosted mini SIEM for home labs and CTFs: log collection, YAML detection rules with MITRE ATT&CK mapping, alerting, search and an offline dashboard. Python, SQLite, tested. |
| web-security-lab | yes | v1.0.0 | 2026-11-28 | 10 | Blue-team writeups for 6 web vulnerability classes: synthetic logs, Python detectors + Sigma rules, vulnerable vs fixed code, fixes proven by tests. |
| home-soc-lab | yes | none | 2026-07-10 | none | Building a Home SOC Lab using Wazuh, Sysmon, Kali Linux and Windows. |
| soc-log-analyzer | yes | v1.0.0 | 2026-12-13 | 7 | Stdlib-only SOC log analyzer: parses auth.log and Apache/Nginx logs, runs 6 detection rules incl. cross-source correlation, versioned JSON output. |
| network-scanner | yes | v1.0.0 | 2026-10-08 | none | Defensive asyncio TCP connect scanner with scope policy, banner/TLS fingerprinting, exposure findings and baseline drift — for networks you are authorized to test. |
| file-integrity-monitor | yes | v1.0.0 | 2026-10-12 | 9 | Defensive file integrity monitor: HMAC-signed baselines with rollback protection, TOCTOU-aware hashing, watch mode and mini-siem compatible JSONL — for systems you own. |
| secret-scanner | yes | v1.0.0 | 2026-11-10 | 9 | Secret scanner for files and git history: redacted findings, SARIF 2.1.0, JSONL for SIEM, hardened git runner |
| telegram-portfolio-bot | yes | none | 2026-09-27 | none | Security-first Telegram bot that automates posting to my cybersecurity portfolio channel — scheduling, reminders, CLI integration. |

- All nine use `main` as the default branch. Homepage is `https://yakubov.codes`, except `soc-log-analyzer` (`yakubov.codes`, no https) and `home-soc-lab` and `telegram-portfolio-bot` (empty).
- `Cosmos0560/cybersecurity-portfolio`: exists, public, **empty** (no commits).
- `YaKuBoVO/cybersecurity-portfolio`: still public.
- Other public repos: `arkanoid_pygame`, `intern_ai_assistant`, `QA-practice`, **`wazuh-soc-detection-lab`**.
- `wazuh-soc-detection-lab` (pushed 2026-10-24, no release) holds Wazuh rules, Sysmon config, two attack simulations, two playbooks, sample telemetry and a CI workflow. It looks like the real SOC lab. `home-soc-lab` contains none of this.

### Links
| Link | Result |
|---|---|
| Credly profile | 200. Public badge list shows "Security Analyst Level 1 (SAL1)", issued 2026-12-08. |
| TryHackMe SAL1 certificate PDF | 200, `application/pdf`. Contents not opened, so the 985/1000 score is as you stated it. |
| GitHub profile | 200 |
| LinkedIn | 999, its normal answer to bots. Check it in a browser. |
| `tryhackme.com/p/cosmosspace59` (on the current site) | 429, rate limited. Not verified. |

### Where the design reference disagrees with your facts
Your facts win in every row.

| Design reference says | Use instead |
|---|---|
| SOC Level 1 path "In progress, final modules" | 100%, Dec 2026 |
| Google certificate "Course 1 done" | 4 courses done |
| Headline stat "SEC1 TryHackMe certified" | SAL1, 985/1000 |
| "Bachelor's, Cyber Security — AI Security" | Cyber Security (AI & Cloud Security), 2025–2029 |
| `soc-home-lab`, "goes public on release" | See question 2 |
| Every tool "tagged v1.0.0 with CI passing" | Not true for all: one is v1.1.0, some have no release |
| "CyberKent Hacker CTF" | CyberKent 4.0 (Red Team) |
| LetsDefend, Atomic Red Team, Burp Suite, Nmap, "remote", "I reply within a day" | Not in your facts. Leave out. |
| `[LINK]`, `[NEW CERTIFICATE]` and similar holes | Never ship |

## 7. Risks found in the design reference

**Smoke effect** (`Main.dc.html:312-629`)
- The animation loop never stops. After 360 idle frames it skips drawing but still runs every frame.
- Starts immediately, with no touch, hidden-tab or WebGL-context-loss handling. Reduced motion is respected.
- Each resize creates new GPU textures without freeing the old ones (`init()` at lines 528 and 609), which leaks memory.
- Dye fades at 1.15 per second, so about 10% remains after 2 s. Your 1–2 s target needs roughly 2.5–3.
- Smoke brightness is not capped. Muted text `#8F9BB0` drops below 4.5:1 once smoke opacity passes about 0.30, and is unreadable at full brightness (1.17:1). Cap it at **0.25**, where muted text stays at 5.18:1.

**Layout**
- Grids use `minmax(340px, 1fr)` and `minmax(320px, 1fr)`. A 375 px phone has 311 px available, so they overflow.
- The header has no mobile menu.

**Colours.** All text tokens pass AA on the background and on cards (lowest: muted, 6.83:1). The border `#1C2738` is only 1.27:1, which is fine for decoration but not for form fields, which need 3:1. Use about `#4F6C94` (3.56:1) for input borders.

**Fonts.** Inter and JetBrains Mono include Cyrillic. Space Grotesk does not. All three list the Uzbek Latin letters oʻ and gʻ (U+02BB) in their Latin subset.

## 8. Netlify facts that affect the plan

Read from docs.netlify.com on 2026-12-17.

- Accounts created since 2025-09-04 use credits. Free is 300 credits a month, and **each production deploy costs 15**, so about 20 a month before traffic. At zero credits, all projects on the team are paused. Branch deploys, rollbacks and failed deploys cost nothing. Older accounts stay on a legacy plan.
- Forms are free and unlimited on credit plans. Legacy free plans have a submission limit.
- The latest deploy of a branch is **not** marked `noindex`, so `redesign--…` can be indexed by search engines.
- Only files in the publish directory are deployed. `netlify.toml` overrides the UI settings.
- Repository settings are now under Project configuration → **Developer settings** → Continuous deployment.
- A field named `email` sets Reply-To on notification emails.
