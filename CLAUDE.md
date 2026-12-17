# CLAUDE.md: yakubov.codes

Read this file and PLAN.md before doing anything. Evidence behind the facts is in docs/AUDIT.md.

## 1. Purpose
SOC Analyst L1 portfolio for recruiters. Owner: Otabek Yakubov.

## 2. Environment
Windows, VS Code, Git Bash. **Every command is bash, never PowerShell.** Claude Code desktop, running locally.

## 3. Hard rules
- The owner does all git, GitHub, Netlify and Name.com actions. Give exact bash commands and click paths. Say "verify the label in the current UI" where unsure.
- Never invent facts. Missing or contradictory fact → ask.
- Never print, log or copy a secret. Write `<redacted>` with file:line.
- One phase per session, then stop for approval.

## 4. Infrastructure (verified 2026-12-17, do not re-guess)
- **Domain:** yakubov.codes at Name.com, with Name.com nameservers. Paid until 2027-06-08, auto-renew OFF, renewal $94.99/yr. Decide on renewing or a cheaper domain before May 2027.
- **DNS:** A @ → 75.2.60.5. CNAME www → cs-portfoliosite.netlify.app. Netlify's unused DNS zone is harmless.
- **HTTPS:** Netlify (Let's Encrypt) covers yakubov.codes and www.yakubov.codes, auto-renews before 2027-03-17. www → apex 301 works.
- **Netlify:** free plan, project cs-portfoliosite, team CosmosRed. Fallback URL https://cs-portfoliosite.netlify.app.
- **Source repo:** currently YaKuBoVO/cybersecurity-portfolio (main). Target: Cosmos0560/cybersecurity-portfolio (public, empty, fresh history). The old repo then goes private.
- **Credits:** on credit-based plans a production deploy costs 15 of 300 monthly credits, and zero credits pauses the site. Branch deploys are free. Keep pushes to main rare.
- DigitalOcean is unused. Ignore it.
- **Git identity (local config only):** user.name "Otabek Yakubov", user.email "294788703+Cosmos0560@users.noreply.github.com". Cosmos0560 blocks pushes that expose a private email.

## 5. Tech decisions
- Static HTML, CSS and vanilla JS. No framework. Netlify build command EMPTY.
- The site must work on both yakubov.codes and cs-portfoliosite.netlify.app. Use relative paths and never hard-code the domain, except in canonical, hreflang, OG and sitemap URLs. Two exceptions need root-absolute paths (`/…`): `404.html`, which is shown at any depth, and the form `action`.
- Self-hosted woff2 fonts. No inline scripts or styles (strict CSP). LF line endings via .gitattributes.
- **Publish directory: `site/`** (approved by owner 2026-12-17). All public files live in `site/`, with `publish = "site"` in netlify.toml. Everything outside it is never deployed, so no 404 rules are needed for repo-only files.

### i18n
- English at `/` (default), Russian at `/ru/`, Uzbek at `/uz/`. Separate static pages, each with its own `<html lang>`, title, description and OG tags, plus hreflang alternates, x-default and a language switcher.
- One template + `locales/en.json`, `ru.json`, `uz.json` + `scripts/build.mjs` (Node, zero dependencies). The owner runs it locally and the generated HTML is committed.
- **Never edit generated HTML by hand.** Edit the template or locales, then rebuild.
- RU and UZ texts are drafts the owner reviews. Never add facts in translation. Uzbek uses Latin script.

## 6. Design direction (approved: docs/design-reference/Main.dc.html)
- The reference is a NON-RUNNABLE design-canvas file. Ignore `<x-dc>`, `<helmet>`, `{{ }}` holes and the DCLogic wrapper. Port layout, spacing, colours, typography and the WebGL simulation to clean vanilla code. Its **text** is outdated: section 7 below wins.
- **Colours:** bg #05080F, surface rgba(11,17,28,.82), border #1C2738, text #E6ECF5, secondary #A3AEC2, muted #8F9BB0, accent #4DA3FF (button text #04111F), accent-light #8EC5FF, "in progress" amber #F5A524 / #F7B955. Form field borders need 3:1, so use about #4F6C94.
- **Fonts:** Space Grotesk (headings), Inter (body), JetBrains Mono (labels, code). Space Grotesk has no Cyrillic, so Russian headings use Inter.
- Numbered mono section labels ("01 / DETECTION STACK"). Brand is the "OY" monogram. No personal photo anywhere.
- **Never:** gradient washes, emoji icons, glitch/typewriter/fake hacking animations, skill bars, "coming soon" placeholders, custom cursor.
- **Smoke:** blue WebGL fluid that appears ONLY while the cursor moves and fades within about 1–2 s. Behind content, `pointer-events: none`.
  - Lazy-init after load/idle. Pause when the tab is hidden and when idle.
  - Disabled on touch/coarse pointers and prefers-reduced-motion.
  - If WebGL or half-float is unavailable: subtle CSS/Canvas2D glow or nothing.
  - Cap smoke opacity at 0.25 so text stays AA. Must not cost Lighthouse points.
- Subtle SOC touches are OK, e.g. the `triage.playbook` card. Any sample detection is labelled "example".
- **Must add:** a full "Get In Touch" section with contact links on the left and a working form on the right (Name, Email, Subject, Message, Send).

## 7. Content: the ONLY allowed facts
Translate for RU/UZ. Never extend.

**Hero.** Otabek Yakubov — SOC Analyst L1 (entry level) | TryHackMe SAL1 certified (985/1000) | Open to work: SOC L1 / SOC internship, Tashkent. Buttons: View projects, Download CV, Contact.

**About.** Cyber Security student at IT Park University (GPA 5.0/5.0). Hands-on SIEM alert triage (Splunk SPL, Elastic KQL, Wazuh), true/false positive analysis, escalation and incident documentation in my home SOC lab and TryHackMe SOC Simulator.

**Education.**
- IT Park University (ITPU), Tashkent — Bachelor's in Cyber Security (AI & Cloud Security), 2025–2029 (expected), 2nd year, GPA 5.0/5.0.
- Ustudy IT Academy (training centre opened by Uzinfocom) — Defensive & Offensive Security: Blue Team & SOC, Windows Server & Active Directory (Kerberos, NTLM), Linux/Windows privilege escalation, web pentest. 2025–2027.

**Certifications** (SAL1 first).
- TryHackMe SAL1 — Dec 2026 — 985/1000 (pass 750), first attempt, 80 questions + 2 SOC Simulator scenarios.
  Credly: https://www.credly.com/users/otabek-yakubov-soc
  Certificate: https://assets.tryhackme.com/certification-certificate/6b17ddf17b45d31b62a47084.pdf
- TryHackMe SOC Level 1 path — 100%, Dec 2026.
- TryHackMe Cyber Security 101 (SEC1) — Oct 2026.
- Google Cybersecurity Professional Certificate (Coursera) — 4 courses done: Foundations of Cybersecurity; Play It Safe; Connect and Protect: Networks and Network Security; Tools of the Trade: Linux and SQL (97.5%).
- In progress: full Google certificate, HTB Academy SOC Analyst path (CDSA), TryHackMe SOC Level 2.
- Small collapsed "Other courses" list: Python basics (Mohirdev), Programming Foundations: Databases (LinkedIn Learning), Terminal Fundamentals (Coddy). Ask before deleting.

**Projects** (github.com/Cosmos0560, descriptions from the GitHub API).
- Flagship: ai-security-assistant, mini-siem, web-security-lab, home-soc-lab (**PENDING:** it is nearly empty. See PLAN.md, question 2).
- Smaller: soc-log-analyzer, network-scanner, file-integrity-monitor, secret-scanner, telegram-portfolio-bot.
- Never show a placeholder card, and never claim a release or passing CI without checking.

**CTF.**
- CyberKent 4.0 (Red Team) — captain of the 5-person Ustudy IT Academy team, solved 25+ challenges incl. steganography and digital forensics.
- CyberHack CTF — web, crypto, OSINT, reverse engineering, forensics.

**Skills** (grouped, no bars).
- SIEM: Splunk, Elastic, Wazuh
- Log analysis: Windows Event Logs, Sysmon, Linux, web logs
- Network: Wireshark, Snort, Suricata, TCP/IP
- Frameworks: MITRE ATT&CK, Cyber Kill Chain, Pyramid of Pain, Sigma
- Systems: Windows, Active Directory, Linux, VMware, Docker
- Scripting: Python, PowerShell, SQL, regex, Git

**Languages.** Uzbek native, Russian B1, English B2. Never mention IELTS.

**Contacts.** yakubov99it@gmail.com · Telegram @YaKuBoV06_99 · LinkedIn https://www.linkedin.com/in/otabek-yakubov-a68007197 · GitHub https://github.com/Cosmos0560 · Credly. No phone number.
Pending from owner: TryHackMe profile, HTB profile and Telegram channel links.

**CV.** /cv/Yakubov_Otabek_SOC_Analyst_L1_EN.pdf, _RU.pdf, _UZ.pdf. The owner adds the files. Each language page highlights its own CV first.

## 8. Contact form
- Netlify Forms only. No backend, no secrets. Notifications go to yakubov99it@gmail.com, which must be a Netlify team member's address or a confirmed recipient.
- One form name, `contact`, on all three pages, plus a hidden `lang` field.
- Static and detectable at deploy: `name`, `data-netlify="true"`, hidden `form-name`, `netlify-honeypot="bot-field"`.
- JS fetch POST to "/" (application/x-www-form-urlencoded) with loading, success and error states.
- Works without JS: `action` → per-language thank-you page. On error, offer mailto:yakubov99it@gmail.com.
- The owner enables form detection and notifications in the Netlify UI.

## 9. SEO and security
- Title, description and canonical per language, hreflang, Open Graph, Twitter card. 1200×630 OG image with the "OY" monogram, name and "SOC Analyst L1". Favicon set from the monogram.
- sitemap.xml (3 languages), robots.txt, 404.html.
- `_headers`: CSP without unsafe-inline (allows the canvas, form POST to 'self', self-hosted fonts), X-Content-Type-Options, Referrer-Policy, Permissions-Policy, frame-ancestors 'none'.
- docs/DOMAIN.md: registrar, DNS, Netlify setup, HTTPS, renewal 2027-06-08 at $94.99/yr, how to move to a cheaper domain with 301s via _redirects, and every place the URL appears (CV ×3, LinkedIn, GitHub profile, Credly, Telegram, hh.uz).

## 10. Workflow
1. Run `/graphify .` (output is git-ignored), then read CLAUDE.md and PLAN.md.
2. Do one phase and run its checks.
3. Append to docs/phase-reports.md: what changed, checks and results, open questions, exact manual steps.
4. Stop.

From Phase 2 on, work goes to the `redesign` branch, reviewed at https://redesign--cs-portfoliosite.netlify.app. Production main changes only at the final merge.

## 11. Definition of done
- Lighthouse mobile ≥ 90 in all four categories on /, /ru/ and /uz/. Old-site baseline: 93 / 95 / 100 / 100.
- Zero console errors. All links checked.
- Form tested end to end, with a real email arriving at yakubov99it@gmail.com.
- Correct at 375, 768 and 1440 px. Keyboard navigable. WCAG AA contrast.
- No secret anywhere in the repo.
