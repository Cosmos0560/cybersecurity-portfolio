# Facts check (Phase 2, 2026-12-19)

Sources: unauthenticated GitHub REST API (`/repos/Cosmos0560/<repo>`, `/releases`, `/actions/runs`, `/readme` raw), the tagged `README.md` and `CHANGELOG.md` at each release tag (raw.githubusercontent.com), the SAL1 certificate PDF and the public Credly badge list (`/users/otabek-yakubov-soc/badges.json`). All read on 2026-12-19.

**Release dates.** The dates below are the tag's `created_at` in Tashkent time (UTC+5). The owner's dates match the GitHub data only when it is read this way. UTC is shown where the day differs.

## Repositories

| Repo | Public | Latest release + date | CI / CodeQL (latest run on `main`) | README claim checked | Value used on site | Mismatch? |
|---|---|---|---|---|---|---|
| mini-siem | yes | v1.0.0, 2026-10-06 | CI success (2026-10-06). No CodeQL workflow. | "detects with 16 readable YAML rules mapped to MITRE ATT&CK". The generated rules table and ATT&CK coverage table are in the README. | 16 YAML detection rules mapped to MITRE ATT&CK | No. The HTB bio's "16 rules mapped to ATT&CK" matches. |
| soc-log-analyzer | yes | v1.0.0, 2026-11-16 (UTC 2026-11-15 19:06) | CI success (2026-11-15, push). CodeQL success (2026-12-15, scheduled). The failing runs are on Dependabot branches only, not on `main`. | "Six detection rules covering authentication abuse, privilege escalation, web recon, and cross-source correlation" (Recon-to-Intrusion rule). Stdlib only. | 6 detection rules incl. cross-source correlation, standard library only | No. 2026-11-16 is the Tashkent date (see the note above), confirmed by the owner 2026-12-19. |
| ai-security-assistant | yes | v1.1.0, 2026-11-26 (also v1.0.0, 2026-11-19; nothing later) | CI success on `main` and on tag v1.1.0 (2026-11-26). Weekly "Scheduled" runs pass (last 2026-12-17). | Pipeline sanitize → detector → provider → fail-closed validator: yes. Providers `mock`, `mock-naive`, `ollama`, `anthropic`. Model names in the README: **`qwen3:8b`** (Ollama) and **Claude Haiku 5.5** (`claude-haiku-5-5`). Attack success none → all: qwen3:8b 17/60 → 3/60, Haiku 8/60 → 0/60: yes. Coverage "currently 100%": yes. CI on Windows and Ubuntu, Python 3.11 to 3.14: yes. | All of these | **Yes: "2759 tests" is not in the README, the v1.1.0 release notes or the v1.1.0 CHANGELOG** (v1.0.0 notes say 1751 tests). Left off the site (owner decision 2026-12-19). |
| web-security-lab | yes | v1.0.0, 2026-11-28 (published 2026-11-29 UTC) | CI success (2026-11-28). No CodeQL workflow. | 6 classes (SQLi, XSS, brute force, IDOR, path traversal, command injection): yes. Python detectors + Sigma rules: yes. Vulnerable vs fixed code, fixes proven by tests: yes. "The package has no runtime dependencies": yes. | All of these | **Yes: "1987 tests" and "98.10% branch coverage" are not in the README, the v1.0.0 release notes or the v1.0.0 CHANGELOG.** Left off the site (owner decision 2026-12-19). The v1.0.0 CHANGELOG says CI runs Python 3.11 to 3.13. |
| file-integrity-monitor | yes | v1.0.0, 2026-10-12 | CI success (2026-10-11, last CI run). Later runs on `main` are dependency-graph updates. | HMAC-signed baselines with rollback protection, TOCTOU-aware hashing, watch mode, mini-siem-compatible JSONL, read-only on monitored files. One runtime dependency (PyYAML). | Same | No |
| secret-scanner | yes | v1.0.0, 2026-11-11 (UTC 2026-11-10 20:32) | ci success (2026-11-10, last ci run) | Files and git history, redacted findings, SARIF 2.1.0, JSONL for SIEM, offline, read-only, CI exit codes | Same | No (docs/AUDIT.md had the UTC date 2026-11-10) |
| network-scanner | yes | v1.0.0, 2026-10-08 | CI success (2026-10-08) | asyncio TCP connect scanner, scope policy, banner/TLS fingerprinting, exposure findings, baseline drift | Same | No |
| soc-home-lab | **no (API 404 = private)** | n/a | n/a | Not readable (private), as expected | Owner's text only. No link, version or date. | No |

### Not used on the site (by rule)
cybersec-toolkit, ctf-writeups, web-security-lab v1.1, ai-security-assistant after v1.1.0, home-soc-lab, wazuh-soc-detection-lab, telegram-portfolio-bot, intern_ai_assistant. The build fails if any of these names appears in data or locales.

## Certifications

| Item | Source checked | Result | Value used |
|---|---|---|---|
| TryHackMe SAL1, issue date | Credly badge list: "Security Analyst Level 1 (SAL1)", issuer TryHackMe, issued 2026-12-08. Certificate PDF: "Issued by TryHackMe 08/12/2026", ID THM-6b17ddf17b45d31b62a47084. | Confirmed | 2026-12-08 |
| TryHackMe SAL1, score 985/1000 | Certificate PDF text and image, Credly badge description and evidence (empty) | **Not shown in either source** | **Resolved 2026-12-19:** stays off the site (owner decision, no public source) |
| TryHackMe SOC Level 1 | Owner statement 2026-12-19: learning path completed (100 %), Dec 2026 | Not independently checked (no public link) | **Resolved:** "SOC Level 1 · Learning path completed · 2026-12", no link, no percentage shown |
| TryHackMe Cyber Security 101 | Owner statement 2026-12-19: the learning path is completed, the SEC1 exam is **not taken yet** | Not independently checked | **Resolved:** "Cyber Security 101 · Learning path completed", no date, no link, never "SEC1" or "certified". Later steps: docs/ADDING-CONTENT.md section 6 |
| Learning: HTB Academy SOC Analyst path (toward CDSA), Google Cybersecurity Professional Certificate (**5 courses completed**, updated 2026-12-19), TryHackMe AI Security path (toward AI1) | Owner statement (2026-12-19) | Not independently checked | Shown as "currently learning", no percentages, no total |

## CTF
CyberKent 4.0 Red Team Qualifier (2026-09-22, 10:00–18:00 Tashkent time, team ONE/\SHOT (Ustudy IT Academy), 5 members, captain, 19th of 230): owner statement only, no public source checked. Used as given.
**Updated 2026-12-19 (owner):** the team solved 25+ challenges and the owner solved 10+ personally, mainly steganography, artifact/forensics and file analysis. The old line "8 challenges (6 fully solved, 2 partially)" is removed everywhere.

## Owner answers (Phase 4, 2026-12-19): all open questions resolved

| Question | Answer | Where applied |
|---|---|---|
| Smoke colour #3B8CFF and `dyeDissipation` 1.4 | Keep both | CLAUDE.md §6 (no code change) |
| SAL1 score 985/1000 | Stays off the site | data/certifications.json note, CLAUDE.md §7 |
| SEC1 date and link | The exam is not taken yet: show "Cyber Security 101 · Learning path completed" only | data/certifications.json, docs/ADDING-CONTENT.md §6 |
| SOC Level 1 | Add to "Earned": learning path completed, Dec 2026, no link | data/certifications.json |
| Google certificate progress | "5 courses completed" | data/certifications.json |
| CTF challenge line | Team 25+, owner 10+ | data/ctf.json |
| ai-security-assistant "2759 tests", web-security-lab "1987 tests" and "98.10 %" | Stay off the site | data/projects.json notes, CLAUDE.md §7 |
| soc-log-analyzer release date 2026-11-16 | Confirmed | data/projects.json note |
| PageSpeed Insights scores | Deferred to Phase 8 | PLAN.md Phase 8 |
