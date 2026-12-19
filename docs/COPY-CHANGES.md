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

# Owner fixes (Phase 5, 2026-12-19)

| Fix | What changed | Where |
|---|---|---|
| A. External links open in a new tab | Every link to another site (contact list except `mailto:`, project repo links, the SAL1 certificate link, "All badges on Credly") now has `target="_blank" rel="noopener noreferrer"` and a visually hidden label: EN "(opens in a new tab)", RU "(открывается в новой вкладке)", UZ "(yangi varaqda ochiladi)" (new locale key `a11y.newTab`). Not changed: `mailto:`, CV downloads, `#…` anchors, the EN/RU/UZ switcher. New test in `scripts/build.test.mjs` fails if any generated `<a href="https://…">` lacks `target="_blank"` and `rel` with `noopener`, or if any other link gets a `target` | `src/template.html`, `locales/*.json`, `scripts/build.test.mjs` |
| B. "(entry level)" removed | `hero.role`: "SOC Analyst L1 (entry level) · TryHackMe SAL1 certified" → "SOC Analyst L1 · TryHackMe SAL1 certified". `meta.title`: "Otabek Yakubov — SOC Analyst L1 (entry level), Tashkent" → "Otabek Yakubov — SOC Analyst L1, Tashkent". `meta.description`: "SOC Analyst L1 (entry level) in Tashkent, …" → "SOC Analyst L1 in Tashkent, …". Open Graph title/description use the same keys. Also removed from CLAUDE.md §7 Hero and README.md line 5 | `locales/en.json`, CLAUDE.md, README.md |
| C. SOC Level 1 without a date | Earned row: "TryHackMe · Learning path completed · 2026-12" → "TryHackMe · Learning path completed". `date` set to `null`, note updated | `data/certifications.json`, CLAUDE.md §7 |

# About section, owner text (Phase 5, 2026-12-19)

The whole About text was replaced with the owner's own wording, used exactly as written. Structure kept: plain paragraphs plus a bold closing line. There are now three paragraphs, so the closing line moved to a new key `about.closing` (`src/template.html`). CLAUDE.md §7 "About" now holds the new facts.

| Key | Old | New |
|---|---|---|
| `about.p1` | Cyber Security student at IT Park University, GPA 5.0/5.0. | Cyber Security student at IT Park University (AI & Cloud Security, GPA 5.0/5.0) and TryHackMe SAL1 certified. I'm also completing the Defensive & Offensive Security program at Ustudy IT Academy. |
| `about.p2` | I practise alert triage in my home SOC lab and the TryHackMe SOC Simulator: separating true from false positives in Splunk, Elastic and Wazuh, escalating, and documenting each incident. | Most of my learning is hands-on. In my VMware home SOC lab (Kali, Windows 10, Windows Server, Wazuh, Splunk, Elastic) I forward Windows Event Logs and Sysmon to the SIEM, simulate attacks with Atomic Red Team and write detections as code with Sigma. I triage alerts in Splunk (SPL), Elastic (KQL) and Wazuh, separating true from false positives, escalating and documenting each incident. I practise the same workflow in the TryHackMe SOC Simulator and Hack The Box Academy, and build the theory behind it with the Google Cybersecurity Certificate on Coursera. |
| `about.p3` | Open to SOC / Blue Team junior roles. (bold) | I've also built an Active Directory lab (Kerberos, NTLM, GPOs) and practise Linux/Windows privilege escalation, so I know what attacker activity looks like in the logs. |
| `about.closing` (new) | | Open to SOC / Blue Team junior roles. (bold) |

Note: P2 names the lab's operating systems (Kali, Windows 10, Windows Server). Until now the site never listed lab hosts, and CLAUDE.md §7 bans hostnames, IPs and versions on the soc-home-lab card. This is the owner's own text for About, so it was applied unchanged and flagged ⚠ in docs/translation-review.md.
