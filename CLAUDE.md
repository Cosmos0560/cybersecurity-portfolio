# CLAUDE.md: yakubov.codes

Read this file and PLAN.md before doing anything. Evidence behind the facts is in docs/AUDIT.md and docs/FACTS-CHECK.md.

## 1. Purpose
SOC Analyst L1 portfolio for recruiters. Owner: Otabek Yakubov.

## 2. Environment
Windows, VS Code, Git Bash. **Every command is bash, never PowerShell.** Claude Code desktop, running locally.

## 3. Hard rules
- The owner does all git, GitHub, Netlify and Name.com actions. Give exact bash commands and click paths. Say "verify the label in the current UI" where unsure.
- Never touch `main`. Never commit, push, or click anything in GitHub or Netlify.
- Never invent facts. Missing or contradictory fact → `TODO(owner): …` value + a question to the owner.
- Never print, log or copy a secret. Write `<redacted>` with file:line.
- One phase per session, then stop for approval.

## 4. Infrastructure (verified 2026-12-17, do not re-guess)
- **Domain:** yakubov.codes at Name.com, with Name.com nameservers. Paid until 2027-06-08, auto-renew OFF, renewal $94.99/yr. Decide on renewing or a cheaper domain before May 2027.
- **DNS:** A @ → 75.2.60.5. CNAME www → cs-portfoliosite.netlify.app. Netlify's unused DNS zone is harmless.
- **HTTPS:** Netlify (Let's Encrypt) covers yakubov.codes and www.yakubov.codes, auto-renews before 2027-03-17. www → apex 301 works.
- **Netlify:** Free **legacy** plan, project cs-portfoliosite, owner team "Student-Accaunt" (Netlify login: owner's Netlify account (email not stored in repo)). Production branch `main`, build command empty, publish directory `site`. Fallback URL https://cs-portfoliosite.netlify.app.
- **Branch deploys:** `redesign` only, preview https://redesign--cs-portfoliosite.netlify.app. The owner never clicks "Publish deploy" on a branch deploy.
- **Plan costs:** the legacy Free plan has no credit costs. Still keep pushes to `main` rare.
- **Source repo:** Cosmos0560/cybersecurity-portfolio (public). Phase 1 left `main` at f0aa6dd, one clean commit. The old YaKuBoVO/cybersecurity-portfolio is **private**.
- DigitalOcean is unused. Ignore it.
- **Git identity (local config only):** user.name "Otabek Yakubov", user.email "294788703+Cosmos0560@users.noreply.github.com". Cosmos0560 blocks pushes that expose a private email.

## 5. Tech decisions
- Static HTML, CSS and vanilla JS. No framework. Netlify build command EMPTY.
- The site must work on both yakubov.codes and cs-portfoliosite.netlify.app. Use relative paths and never hard-code the domain, except in canonical, hreflang, OG and sitemap URLs. Two exceptions need root-absolute paths (`/…`): `404.html`, which is shown at any depth, and the form `action`.
- Self-hosted woff2 fonts. No inline scripts or styles (strict CSP). LF line endings via .gitattributes.
- **Publish directory: `site/`** (approved by owner 2026-12-17). All public files live in `site/`, with `publish = "site"` in netlify.toml. Everything outside it is never deployed, so no 404 rules are needed for repo-only files.

### i18n
- English at `/` (default), Russian at `/ru/`, Uzbek at `/uz/`. Separate static pages, each with its own `<html lang>`, title, description and OG tags, plus hreflang alternates, x-default and a language switcher.
- One template + `locales/en.json`, `ru.json`, `uz.json` + `data/*.json` + `scripts/build.mjs` (Node ≥ 18, zero dependencies). The owner runs it locally and the generated HTML is committed. How-to: README.md and docs/ADDING-CONTENT.md.
- **Never edit generated HTML by hand.** Edit the template, locales or data, then rebuild.
- RU and UZ texts are drafts the owner reviews. Never add facts in translation. Uzbek uses Latin script.

## 6. Design direction (approved: docs/design-reference/Main.dc.html)
- The reference is a NON-RUNNABLE design-canvas file. Ignore `<x-dc>`, `<helmet>`, `{{ }}` holes and the DCLogic wrapper. Port layout, spacing, colours, typography and the WebGL simulation to clean vanilla code. Its **text** is outdated: section 7 below wins.
- **Colours:** bg #05080F, surface rgba(11,17,28,.82), border #1C2738, text #E6ECF5, secondary #A3AEC2, muted #8F9BB0, accent #4DA3FF (button text #04111F), accent-light #8EC5FF, "in progress" amber #F5A524 / #F7B955. Form field borders need 3:1, so use about #4F6C94.
- **Fonts:** Space Grotesk (headings), Inter (body), JetBrains Mono (labels, code). **Decided:** Space Grotesk is used only for Latin headings (EN, UZ). Russian (Cyrillic) headings use Inter.
- Numbered mono section labels ("01 / DETECTION STACK"). Brand is the "OY" monogram. No personal photo anywhere.
- **Never:** gradient washes, emoji icons, glitch/typewriter/fake hacking animations, skill bars, "coming soon" placeholders, custom cursor, percentages/XP/rank/streaks.
- **Smoke** (`site/assets/js/smoke.js`, built in Phase 3): blue WebGL fluid that appears ONLY while the cursor moves and fades within about 1–2 s. Behind content, `pointer-events: none`. Tuning lives in the `SMOKE` object at the top of the file; how-to in README.md "Smoke effect".
  - Colour #3B8CFF (the reference default), one hue, brightness jitter only. `dyeDissipation` 1.4. Both confirmed by the owner 2026-12-19.
  - `main.js` adds `smoke.js` only after the `load` event and only for `(hover: hover) and (pointer: fine)` without reduced motion, so phones never download it. No WebGL work before the first mouse move. The loop stops completely about 4 s after the last move and while the tab is hidden.
  - Off on touch/coarse pointers, `hover: none` and prefers-reduced-motion.
  - If WebGL or half-float render targets are unavailable: nothing, plain background (decided 2026-12-19, no Canvas2D fallback).
  - Opacity is capped at 0.25 in the shader so text stays AA. Must not cost Lighthouse points.
- Subtle SOC touches are OK, e.g. the `triage.playbook` card. Any sample detection is labelled "example".
- **Must add:** a full "Get In Touch" section with contact links on the left and a working form on the right (Name, Email, Subject, Message, Send).

## 7. Content: the source of truth (updated 2026-12-19, owner answers from Phase 4 included)
**Golden rule:** the site shows ONLY things that are ready and public, plus exactly one in-progress project (soc-home-lab). Everything else is added later, one by one, when the owner says so. Never invent. A missing fact becomes `TODO(owner): …` plus a question to the owner. Translate for RU/UZ, never extend.

**Audience and order.** An SOC L1 recruiter must see projects, certifications and the CTF within the first screens. Page order: Hero → Projects → Certifications → CTF → Skills → About → Education → Languages → Get In Touch → Footer.

**Hero.** Otabek Yakubov (on /ru/ only: "Отабек Якубов" in the hero, <title> and meta; the logo text stays "yakubov.codes"; owner decision 2026-12-19, Phase 6) — SOC Analyst L1 · TryHackMe SAL1 certified (no "entry level" anywhere: owner decision 2026-12-19, Phase 5) · Open to SOC / Blue Team junior roles, Tashkent. The SAL1 score 985/1000 stays OFF the site (no public source; owner decision 2026-12-19). Buttons: View projects, Contact, and one "CV · XX · PDF" button per existing CV file (label: EN "CV", RU "Резюме", UZ "Rezyume"; owner decision 2026-12-19). Uzbek never uses the word "egasi": "TryHackMe SAL1 certified" is "TryHackMe SAL1 sertifikatlangan" (owner decision 2026-12-19).

**GitHub inventory** (Cosmos0560, as of 2026-12-19).
- Public: cybersecurity-portfolio, soc-log-analyzer, web-security-lab, ai-security-assistant, secret-scanner, file-integrity-monitor, network-scanner, mini-siem, telegram-portfolio-bot, intern_ai_assistant.
- Private: soc-home-lab, wazuh-soc-detection-lab. home-soc-lab was deleted.

**Projects.** Card text comes from each repo's README + GitHub API (verified in docs/FACTS-CHECK.md), never from numbers in a prompt alone. Data lives in `data/projects.json`.
- Featured, in this order:
  1. mini-siem — v1.0.0 (2026-10-06). Detection rules mapped to MITRE ATT&CK (exact count: README, see FACTS-CHECK).
  2. soc-log-analyzer — v1.0.0, CI and CodeQL (status checked through the API). Detection rules incl. cross-source correlation (exact count: README).
  3. ai-security-assistant — v1.1.0 (2026-11-26). CLI that triages SOC alerts with an LLM, hardened against (indirect) prompt injection. Pipeline: sanitize → detector → LLM → validator (fail closed). Mock provider, optional Anthropic Claude Haiku and local Ollama (qwen3:8b), named exactly as the README does. Attack success: qwen3:8b 17/60 → 3/60, Haiku 8/60 → 0/60. 100% coverage, CI Python 3.11–3.14. The test count stays OFF the site (owner decision 2026-12-19). Describe ONLY v1.1.0, never a later version.
  4. web-security-lab — v1.0.0 (2026-11-28). Blue-team write-ups for 6 vulnerability classes (SQLi, XSS, brute force, IDOR, path traversal, command injection), Python detectors and Sigma rules, 0 runtime dependencies. Test count and branch coverage stay OFF the site (owner decision 2026-12-19).
- More projects: 5. file-integrity-monitor — v1.0.0 (2026-10-12). 6. secret-scanner — v1.0.0 (2026-11-11). 7. network-scanner — v1.0.0 (2026-10-08).
- **The ONE in-progress card: soc-home-lab.** The repo is PRIVATE → `repoUrl: null`, no link, no "View on GitHub", only an "In progress" badge. Text (EN): "Detection-as-code home lab: Atomic Red Team techniques → Sigma rules → Splunk, Elastic and Wazuh detections, documented as incident write-ups." Tags: Sigma, Splunk, Elastic, Wazuh, Sysmon, MITRE ATT&CK, Atomic Red Team. Never show hostnames, IPs, versions, screenshots, technique counts or release dates for it.
- **NEVER on the site** (not in data, HTML, links or text): cybersec-toolkit, ctf-writeups, web-security-lab v1.1, any ai-security-assistant version after v1.1.0, home-soc-lab (deleted), wazuh-soc-detection-lab (private), telegram-portfolio-bot, intern_ai_assistant, any private repo link, internal hostnames/IPs/paths, lab screenshots.
- Never show a placeholder card, and never claim a release or passing CI without checking.

**Certifications.** Data lives in `data/certifications.json`.
- Earned, in this order (owner answers 2026-12-19):
  1. TryHackMe Security Analyst Level 1 (SAL1) — 2026-12-08 (Credly) — certificate link. No score on the site.
  2. TryHackMe SOC Level 1 — learning path completed — no date (owner decision 2026-12-19, Phase 5), no link.
  3. TryHackMe Cyber Security 101 — learning path completed — no date, no link. NEVER label it "SEC1" or "certified": the SEC1 exam is not taken yet. How to update it later: docs/ADDING-CONTENT.md section 6.
  Credly profile: https://www.credly.com/users/otabek-yakubov-soc
  SAL1 certificate PDF: https://assets.tryhackme.com/certification-certificate/6b17ddf17b45d31b62a47084.pdf
- Currently learning (separate block, NO percentages/XP/rank/streaks): HTB Academy — SOC Analyst path (toward CDSA). Google Cybersecurity Professional Certificate (Coursera) — 5 courses completed (no total, no percentage). TryHackMe — AI Security path (toward AI1). Never call CDSA or AI1 "earned".
- The old beginner courses are removed. Do not include them anywhere.

**CTF** (one card, `data/ctf.json`). CyberKent 4.0 Red Team Qualifier — 2026-09-22, 10:00–18:00 (Tashkent time). Team ONE/\SHOT (Ustudy IT Academy), 5 members. Role: team captain, steganography/forensics. Result: 19th of 230 teams. The team solved 25+ challenges; the owner solved 10+ personally, mainly steganography, artifact/forensics and file analysis (owner answer 2026-12-19). Framed for SOC L1: forensics, artifact analysis, teamwork, working under time pressure. Never: estimated score, teammates' nicknames, unsolved challenges. CyberHack CTF is NOT on the site until the owner gives details.

**Education.**
- IT Park University (ITPU), Tashkent — Bachelor's in Cyber Security (AI & Cloud Security), 2025–2029 (expected), 2nd year, GPA 5.0/5.0.
- Ustudy IT Academy (training centre opened by Uzinfocom) — Defensive & Offensive Security: Blue Team & SOC, Windows Server & Active Directory (Kerberos, NTLM), Linux/Windows privilege escalation, web pentest. 2025–2027.

**Skills** (grouped, no bars).
- SIEM: Splunk, Elastic, Wazuh
- Log analysis: Windows Event Logs, Sysmon, Linux, web logs
- Network: Wireshark, Snort, Suricata, TCP/IP
- Frameworks: MITRE ATT&CK, Cyber Kill Chain, Pyramid of Pain, Sigma
- Systems: Windows, Active Directory, Linux, VMware, Docker
- Scripting: Python, PowerShell, SQL, regex, Git

**Languages.** Uzbek native, Russian B1, English B2. Never mention IELTS.

**About** (owner text 2026-12-19, use exactly this; do not add to it). P1: Cyber Security student at IT Park University (AI & Cloud Security, GPA 5.0/5.0) and TryHackMe SAL1 certified; completing the Defensive & Offensive Security program at Ustudy IT Academy. P2: hands-on learning in a VMware home SOC lab (Kali, Windows 10, Windows Server, Wazuh, Splunk, Elastic): Windows Event Logs and Sysmon forwarded to the SIEM, attacks simulated with Atomic Red Team, detections written as code with Sigma; alert triage in Splunk (SPL), Elastic (KQL) and Wazuh (true/false positives, escalation, incident documentation); the same workflow practised in the TryHackMe SOC Simulator and Hack The Box Academy, theory from the Google Cybersecurity Certificate on Coursera. P3: an Active Directory lab (Kerberos, NTLM, GPOs) and Linux/Windows privilege escalation practice, so attacker activity in the logs is familiar. Closing line (bold): "Open to SOC / Blue Team junior roles." **Generic product and OS names are allowed on the site** (e.g. Kali, Windows 10, Windows Server, Wazuh, Splunk, Elastic; approved by the owner 2026-12-19, Phase 6). Hostnames, IPs, versions and screenshots stay banned everywhere, including the soc-home-lab card.

**Links.** GitHub https://github.com/Cosmos0560 · LinkedIn https://www.linkedin.com/in/otabek-yakubov-a68007197 (no utm params) · Portfolio https://yakubov.codes · TryHackMe https://tryhackme.com/p/SOCAnalystL2 · Hack The Box (@SOCAnalystL2) https://profile.hackthebox.com/profile/019fb127-c67a-730c-b2f4-bac44bf84b92 (no utm params) · Credly https://www.credly.com/users/otabek-yakubov-soc · Telegram portfolio channel https://t.me/yakubov_portfolio (labs, certificates and course work as proof) · Email yakubov99it@gmail.com · Telegram (personal) @YaKuBoV06_99. No phone number.

**CV.** /cv/Yakubov_Otabek_SOC_Analyst_L1_EN.pdf, _RU.pdf, _UZ.pdf. The owner adds the files. Each language page highlights its own CV first. A CV button renders only if its file exists in `site/cv/`.

## 8. Contact form (Phase 6)
- Netlify Forms only. No backend, no key or token ever in the repo. Notifications go to yakubov99it@gmail.com, which must be a Netlify team member's address or a confirmed recipient (it is not the Netlify login address).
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

**Phase order (changed by the owner 2026-12-19):** 3 smoke effect · 4 English copy polish, CV files, full link check, owner TODO answers · 5 Russian + Uzbek pages · 6 Get In Touch + Netlify Forms · 7 SEO, favicons/OG, final security headers, DOMAIN.md · 8 QA and launch. Details: PLAN.md.

**Launch merge:** `redesign` goes into `main` as a **squash merge** (one clean commit on `main`), then the `redesign` branch is deleted, so its history never reaches `main`. The owner runs it (commands in PLAN.md, Phase 8).

## 11. Definition of done
- Lighthouse mobile ≥ 90 in all four categories on /, /ru/ and /uz/. Old-site baseline: 93 / 95 / 100 / 100.
- Zero console errors. All links checked.
- Form tested end to end, with a real email arriving at yakubov99it@gmail.com.
- Correct at 375, 768 and 1440 px. Keyboard navigable. WCAG AA contrast.
- No secret anywhere in the repo.
