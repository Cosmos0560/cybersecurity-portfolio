# English copy changes (Phase 4, 2026-12-19)

Every English string in `locales/en.json` and the EN fields of `data/*.json` was read as an SOC L1 recruiter would. No fact was added or changed by the polish. The RU/UZ `TODO(phase4)` placeholders were updated to mirror the new English, so Phase 5 translates the final text.

## Copy polish

| Key / field | Old | New | Why |
|---|---|---|---|
| `hero.eyebrow` | SOC Analyst L1 · Blue Team · Tashkent | Blue Team · Tashkent | "SOC Analyst L1" was repeated right below in `hero.role` |
| `hero.lead` | Hands-on SIEM alert triage with Splunk SPL, Elastic KQL and Wazuh: … | Hands-on SIEM alert triage in Splunk (SPL), Elastic (KQL) and Wazuh: … | Tool and query language read clearly as a pair |
| `about.p2` | Hands-on SIEM alert triage with Splunk SPL, Elastic KQL and Wazuh: true/false positive analysis, escalation and incident documentation in my home SOC lab and the TryHackMe SOC Simulator. | I practise alert triage in my home SOC lab and the TryHackMe SOC Simulator: separating true from false positives in Splunk, Elastic and Wazuh, escalating, and documenting each incident. | It repeated the hero lead word for word. Same facts, different wording |
| `contact.intro` | Open to SOC / Blue Team junior roles in Tashkent. Write by email, LinkedIn or Telegram, or use the form. | Write by email, LinkedIn or Telegram, or use the form. | The first sentence was the third copy of the hero/About line |
| `certs.title` | Earned, and currently learning | Earned and currently learning | Comma removed |
| `ctf.title` | Competition | Capture the Flag | Says what the section is; the label above already reads "CTF" |
| `skills.logs` | Windows Event Logs, Sysmon, Linux, web logs | Windows Event Logs, Sysmon, Linux logs, Web server logs | Consistent capitalisation; "Linux" alone read as an OS, not a log source (the Systems group already has Linux) |
| `education.ustudyDetail` | … web pentest. | … web penetration testing. | No slang in a formal line |
| `data/projects.json` soc-home-lab tagline | … documented as incident writeups. | … documented as incident write-ups. | Same spelling as the web-security-lab card ("write-ups"); CLAUDE.md §7 updated to match |

## New strings (owner answers and CV buttons)

| Key / field | Text | Source |
|---|---|---|
| `hero.cvLabel` | CV | Button label "CV · EN · PDF" (owner brief, Phase 4). `hero.ctaCv` ("Download CV") is now the screen-reader part of the name: "CV · EN · PDF — Download CV, English" |
| `data/certifications.json` thm-soc-level-1 | SOC Level 1 · TryHackMe · Learning path completed · 2026-12 | Owner answer 2026-12-19 |
| `data/certifications.json` thm-cyber-security-101 | Cyber Security 101 (SEC1) → Cyber Security 101 · TryHackMe · Learning path completed | Owner answer 2026-12-19: the SEC1 exam is not taken yet |
| `data/certifications.json` google-cybersecurity detail | 4 courses completed, 5th in progress → 5 courses completed | Owner answer 2026-12-19 |
| `data/ctf.json` team | ONE/\SHOT → ONE/\SHOT (Ustudy IT Academy) | Owner answer 2026-12-19 |
| `data/ctf.json` challenges | 8 challenges: 6 fully solved, 2 partially, mainly steganography, artifact and forensics work, and file analysis. → The team solved 25+ challenges; I solved 10+ myself, mainly steganography, artifact and forensics work, and file analysis. | Owner answer 2026-12-19 |

## Checked and left unchanged

`meta.title`, `meta.description`, `hero.role`, the playbook card, project taglines (capitalisation of Splunk, Elastic, Wazuh, Sysmon, MITRE ATT&CK, Sigma, Claude Haiku 5.5 and qwen3:8b already correct), education, languages and footer. "home SOC lab" and "TryHackMe SOC Simulator" are used consistently.

## Layout fix (not copy)

The empty band between Languages and the Contact card was 144 px of section padding plus 48 px of card padding. `#contact` now has a smaller top padding (8–24 px), so the card starts about 96 px below Languages at 1440 px (`site/assets/css/main.css`, Contact block).
