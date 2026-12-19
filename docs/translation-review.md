# Translation review (Phase 5, 2026-12-19)

Generated from `locales/*.json` and `data/*.json` at the end of Phase 5, so it shows exactly what the pages render. Please read every row. Correct a line by editing the RU/UZ value in the locale or data file (or tell me the fix), then run `node scripts/build.mjs`. This phase is not done until you approve it.

**Rules followed.** Same facts and numbers in all three languages, nothing added or left out. Tool, product, repo, certificate and path names, the team and event names, numbers, dates, versions, URLs, email and handles are unchanged. Russian: neutral formal style (forms of address use "вы"). Uzbek: Latin script, oʻ/gʻ with U+02BB (ʻ), tutuq belgisi with U+02BC (ʼ); checked by script: 45 oʻ/gʻ, 5 tutuq, 0 plain apostrophes or backticks. Wording for job titles and SOC terms follows your RU and UZ CVs (for example "Аналитик SOC (L1)", "триаж алертов", "эскалация", "учебный путь"; "SOC tahlilchisi (L1)", "alertlar triaji", "eskalatsiya", "oʻquv yoʻli"). The CVs were used only for wording, never for facts.

**Fonts.** Russian headings use Inter. JetBrains Mono has no ʻ or ʼ, so on `/uz/` those two characters in mono text (section labels such as "04 / KOʻNIKMALAR", the CTF badge "19-oʻrin", the "HOZIR OʻRGANAYAPMAN" label) now fall back to Inter (`site/assets/css/main.css`, `html:lang(uz)`). No missing-glyph boxes.

Rows marked ⚠ have a one-line reason in the last column.

## Page meta (title, description; Open Graph and Twitter use the same text)

| key | EN | RU | UZ | ⚠ note |
|---|---|---|---|---|
| `meta.title` ✅ | Otabek Yakubov — SOC Analyst L1, Tashkent | Отабек Якубов — аналитик SOC (L1), Ташкент | Otabek Yakubov — SOC tahlilchisi (L1), Toshkent | ✅ Resolved (owner, Phase 6): RU page uses Cyrillic "Отабек Якубов" in the hero, <title> and meta; EN/UZ unchanged. |
| `meta.description` | SOC Analyst L1 in Tashkent, TryHackMe SAL1 certified. Open-source detection and security tools, certifications, CTF results and contact details. | Аналитик SOC (L1) в Ташкенте, сертифицирован TryHackMe SAL1. Open-source инструменты для обнаружения угроз и информационной безопасности, сертификаты, результаты CTF и контакты. | Toshkentdagi SOC tahlilchisi (L1), TryHackMe SAL1 sertifikatlangan. Tahdidlarni aniqlash va axborot xavfsizligi uchun ochiq manbali vositalar, sertifikatlar, CTF natijalari va aloqa maʼlumotlari. | UZ updated (owner, Phase 6): "sertifikatlangan" instead of "sertifikati egasi". |

## Accessibility labels (screen readers only)

| key | EN | RU | UZ | ⚠ note |
|---|---|---|---|---|
| `a11y.skip` | Skip to content | Перейти к содержимому | Asosiy mazmunga oʻtish | |
| `a11y.home` | Home | Главная | Bosh sahifa | |
| `a11y.mainNav` | Main | Основное меню | Asosiy menyu | |
| `a11y.langNav` | Language | Язык | Til | |
| `a11y.newTab` ⚠ | (opens in a new tab) | (открывается в новой вкладке) | (yangi varaqda ochiladi) | UZ: "varaq" for a browser tab; some Uzbek browser UIs say "ichki oyna". Screen readers only. |

## Navigation

| key | EN | RU | UZ | ⚠ note |
|---|---|---|---|---|
| `nav.menu` | Menu | Меню | Menyu | |
| `nav.projects` | Projects | Проекты | Loyihalar | |
| `nav.certifications` | Certifications | Сертификаты | Sertifikatlar | |
| `nav.ctf` | CTF | CTF | CTF | |
| `nav.skills` | Skills | Навыки | Koʻnikmalar | |
| `nav.about` | About | Обо мне | Men haqimda | |
| `nav.contact` | Contact | Контакты | Aloqa | |

## Hero

| key | EN | RU | UZ | ⚠ note |
|---|---|---|---|---|
| `hero.eyebrow` | Blue Team · Tashkent | Blue Team · Ташкент | Blue Team · Toshkent | |
| `hero.name` ✅ | Otabek Yakubov | Отабек Якубов | Otabek Yakubov | ✅ Resolved (owner, Phase 6): Cyrillic on /ru/ only. The logo text stays "yakubov.codes". |
| `hero.role` | SOC Analyst L1 · TryHackMe SAL1 certified | Аналитик SOC (L1) · сертифицирован TryHackMe SAL1 | SOC tahlilchisi (L1) · TryHackMe SAL1 sertifikatlangan | UZ updated (owner, Phase 6): "sertifikatlangan" instead of "sertifikati egasi". |
| `hero.lead` | Hands-on SIEM alert triage in Splunk (SPL), Elastic (KQL) and Wazuh: true/false positive analysis, escalation and incident documentation. Open to SOC / Blue Team junior roles in Tashkent. | Практический триаж алертов в SIEM — Splunk (SPL), Elastic (KQL) и Wazuh: разбор true/false positive, эскалация и документирование инцидентов. Открыт к junior-позициям в SOC / Blue Team в Ташкенте. | Splunk (SPL), Elastic (KQL) va Wazuh SIEM tizimlarida alertlar triaji boʻyicha amaliy tajriba: true/false positive tahlili, eskalatsiya va hodisalarni hujjatlashtirish. Toshkentda SOC / Blue Team yoʻnalishidagi junior lavozimlarga ochiqman. | |
| `hero.ctaProjects` | View projects | Смотреть проекты | Loyihalarni koʻrish | |
| `hero.ctaCv` | Download CV | Скачать резюме | Rezyumeni yuklab olish | |
| `hero.cvLabel` ✅ | CV | Резюме | Rezyume | ✅ Resolved (owner, Phase 6): EN "CV", RU "Резюме", UZ "Rezyume" (already so). |
| `hero.ctaContact` | Contact | Связаться | Bogʻlanish | |
| `hero.statCertLabel` | TryHackMe certified | сертификат TryHackMe | TryHackMe sertifikati | |
| `hero.statToolsLabel` ✅ | open-source security tools released on GitHub | open-source инструментов ИБ выпущено на GitHub | GitHub orqali chiqarilgan ochiq manbali xavfsizlik vositalari | ✅ Resolved (owner, Phase 6): correct for the current 7. A "//" note in ru.json explains the other forms, and a test fails if the number moves to another plural form. |
| `hero.statGpaLabel` | GPA, Cyber Security at ITPU | GPA, кибербезопасность в ITPU | GPA, ITPU — kiberxavfsizlik yoʻnalishi | |

## triage.playbook card

| key | EN | RU | UZ | ⚠ note |
|---|---|---|---|---|
| `playbook.hint` | how I work an alert | как я отрабатываю алерт | alertni qanday tahlil qilaman | |
| `playbook.step1Title` | Triage | Триаж | Triaj | |
| `playbook.step1Text` | Validate the alert, check the context, rule out a false positive. | Проверить алерт, изучить контекст, исключить false positive. | Alertni tasdiqlash, kontekstni tekshirish, false positive ehtimolini istisno qilish. | |
| `playbook.step2Title` | Investigate | Расследование | Tekshirish | |
| `playbook.step2Text` ⚠ | Pivot on host, user and process; build the timeline. | Сделать пивот по хосту, пользователю и процессу; построить таймлайн. | Xost, foydalanuvchi va jarayon boʻyicha pivot qilish; voqealar xronologiyasini tuzish. | RU "Сделать пивот" is SOC jargon (pivot). Plainer option: "Проверить связи по хосту, пользователю и процессу". |
| `playbook.step3Title` ⚠ | Enrich & map | Обогащение и маппинг | Boyitish va bogʻlash | RU "маппинг" is jargon. Plainer option: "Обогащение и сопоставление". |
| `playbook.step3Text` | Check indicators, map the behaviour to MITRE ATT&CK. | Проверить индикаторы, сопоставить поведение с MITRE ATT&CK. | Indikatorlarni tekshirish, xatti-harakatni MITRE ATT&CK bilan bogʻlash. | |
| `playbook.step4Title` | Report & escalate | Отчёт и эскалация | Hisobot va eskalatsiya | |
| `playbook.step4Text` | Write a clear incident report and escalate to L2. | Написать понятный отчёт об инциденте и эскалировать на L2. | Aniq hodisa hisobotini yozish va L2 darajasiga eskalatsiya qilish. | |
| `playbook.exampleLabel` | example detection | пример правила обнаружения | aniqlash qoidasi namunasi | |
| `playbook.exampleRule` | Failed logons → success | Неудачные входы → успешный вход | Muvaffaqiyatsiz kirishlar → muvaffaqiyatli kirish | |
| `playbook.exampleAction` | triage → enrich → escalate | триаж → обогащение → эскалация | triaj → boyitish → eskalatsiya | |

## Projects (labels)

| key | EN | RU | UZ | ⚠ note |
|---|---|---|---|---|
| `projects.label` | Projects | Проекты | Loyihalar | |
| `projects.title` | Built, tested, released | Разработано, протестировано, выпущено | Yaratilgan, sinovdan oʻtgan, chiqarilgan | |
| `projects.intro` | Open-source defensive security tools, each with a tagged release on GitHub, and one lab in progress. | Open-source инструменты для защиты, у каждого есть релиз с тегом на GitHub, и одна лаборатория в работе. | Himoyaviy xavfsizlik uchun ochiq manbali vositalar (har birining GitHub repozitoriyasida teg bilan belgilangan relizi bor) va jarayondagi bitta laboratoriya. | |
| `projects.inProgress` | In progress | В работе | Jarayonda | |
| `projects.tagsLabel` | Technologies | Технологии | Texnologiyalar | |
| `projects.released` | Released | Релиз | Reliz | |
| `projects.moreTitle` | More projects | Другие проекты | Boshqa loyihalar | |

## Certifications (labels)

| key | EN | RU | UZ | ⚠ note |
|---|---|---|---|---|
| `certs.label` | Certifications | Сертификаты | Sertifikatlar | |
| `certs.title` | Earned and currently learning | Получено и в процессе изучения | Olingan va hozir oʻrganilayotganlar | |
| `certs.earnedTitle` | Earned | Получено | Olingan | |
| `certs.view` | Certificate | Сертификат | Sertifikat | |
| `certs.credly` ⚠ | All badges on Credly | Все бейджи на Credly | Credly sahifasidagi barcha beyjlar | UZ "beyjlar" (badges). Alternative: "nishonlar". |
| `certs.learningTitle` | Currently learning | Изучаю сейчас | Hozir oʻrganayapman | |

## CTF (labels)

| key | EN | RU | UZ | ⚠ note |
|---|---|---|---|---|
| `ctf.label` | CTF | CTF | CTF | |
| `ctf.title` | Capture the Flag | Capture the Flag | Capture the Flag | |
| `ctf.dateLabel` | Date | Дата | Sana | |
| `ctf.teamLabel` | Team | Команда | Jamoa | |
| `ctf.members` ✅ | members | участников | aʼzo | ✅ Resolved (owner, Phase 6): correct for 5. A "//" note in ru.json explains the other forms, and a test fails if teamSize moves to another plural form. |
| `ctf.roleLabel` | Role | Роль | Rol | |

## Skills

| key | EN | RU | UZ | ⚠ note |
|---|---|---|---|---|
| `skills.label` | Skills | Навыки | Koʻnikmalar | |
| `skills.title` | Detection stack | Стек обнаружения угроз | Tahdidlarni aniqlash steki | |
| `skills.siemTitle` | SIEM | SIEM | SIEM | |
| `skills.siem` | Splunk · Elastic · Wazuh | Splunk · Elastic · Wazuh | Splunk · Elastic · Wazuh | |
| `skills.logsTitle` | Log analysis | Анализ логов | Log tahlili | |
| `skills.logs` ⚠ | Windows Event Logs · Sysmon · Linux logs · Web server logs | Windows Event Logs · Sysmon · Логи Linux · Логи веб-серверов | Windows Event Logs · Sysmon · Linux loglari · Veb-server loglari | RU/UZ keep "Windows Event Logs" as a product name. Your CVs say "журналы событий Windows" / "Windows Event Log". Easy to change. |
| `skills.networkTitle` | Network | Сети | Tarmoq | |
| `skills.network` | Wireshark · Snort · Suricata · TCP/IP | Wireshark · Snort · Suricata · TCP/IP | Wireshark · Snort · Suricata · TCP/IP | |
| `skills.frameworksTitle` | Frameworks | Фреймворки | Freymvorklar | |
| `skills.frameworks` | MITRE ATT&CK · Cyber Kill Chain · Pyramid of Pain · Sigma | MITRE ATT&CK · Cyber Kill Chain · Pyramid of Pain · Sigma | MITRE ATT&CK · Cyber Kill Chain · Pyramid of Pain · Sigma | |
| `skills.systemsTitle` | Systems | Системы | Tizimlar | |
| `skills.systems` | Windows · Active Directory · Linux · VMware · Docker | Windows · Active Directory · Linux · VMware · Docker | Windows · Active Directory · Linux · VMware · Docker | |
| `skills.scriptingTitle` | Scripting | Скрипты | Skriptlar | |
| `skills.scripting` | Python · PowerShell · SQL · regex · Git | Python · PowerShell · SQL · regex · Git | Python · PowerShell · SQL · regex · Git | |

## About

| key | EN | RU | UZ | ⚠ note |
|---|---|---|---|---|
| `about.label` | About | О себе | Haqimda | |
| `about.title` | About me | Обо мне | Men haqimda | |
| `about.p1` ⚠ | Cyber Security student at IT Park University (AI & Cloud Security, GPA 5.0/5.0) and TryHackMe SAL1 certified. I'm also completing the Defensive & Offensive Security program at Ustudy IT Academy. | Студент по направлению «Кибербезопасность» в IT Park University (AI & Cloud Security, GPA 5.0/5.0), сертифицирован TryHackMe SAL1. Также прохожу программу Defensive & Offensive Security в Ustudy IT Academy. | Kiberxavfsizlik yoʻnalishi talabasi (IT Park University, AI & Cloud Security, GPA 5.0/5.0), TryHackMe SAL1 sertifikatlangan. Shuningdek, Ustudy IT Academy taʼlim markazida Defensive & Offensive Security dasturi boʻyicha oʻqiyapman. | RU/UZ: "completing" rendered as "прохожу" / "oʻqiyapman" (I am taking the programme, 2025–2027), not "finishing soon". UZ updated (owner, Phase 6): "sertifikatlangan" instead of "sertifikati egasi". |
| `about.p2` ✅ | Most of my learning is hands-on. In my VMware home SOC lab (Kali, Windows 10, Windows Server, Wazuh, Splunk, Elastic) I forward Windows Event Logs and Sysmon to the SIEM, simulate attacks with Atomic Red Team and write detections as code with Sigma. I triage alerts in Splunk (SPL), Elastic (KQL) and Wazuh, separating true from false positives, escalating and documenting each incident. I practise the same workflow in the TryHackMe SOC Simulator and Hack The Box Academy, and build the theory behind it with the Google Cybersecurity Certificate on Coursera. | Большую часть знаний я получаю на практике. В домашней SOC-лаборатории на VMware (Kali, Windows 10, Windows Server, Wazuh, Splunk, Elastic) пересылаю Windows Event Logs и Sysmon в SIEM, моделирую атаки с помощью Atomic Red Team и пишу правила обнаружения как код на Sigma. Провожу триаж алертов в Splunk (SPL), Elastic (KQL) и Wazuh: отделяю true positive от false positive, эскалирую и документирую каждый инцидент. Тот же процесс отрабатываю в TryHackMe SOC Simulator и Hack The Box Academy, а теоретическую базу подкрепляю курсами Google Cybersecurity Certificate на Coursera. | Bilimlarimning katta qismini amaliyotda olaman. VMware asosidagi uy SOC laboratoriyamda (Kali, Windows 10, Windows Server, Wazuh, Splunk, Elastic) Windows Event Logs va Sysmon loglarini SIEM tizimiga yuboraman, Atomic Red Team yordamida hujumlarni simulyatsiya qilaman va Sigma formatida aniqlash qoidalarini kod sifatida yozaman. Splunk (SPL), Elastic (KQL) va Wazuh tizimlarida alertlarni triaj qilaman: true positive va false positive holatlarni ajrataman, eskalatsiya qilaman va har bir hodisani hujjatlashtiraman. Xuddi shu ish jarayonini TryHackMe SOC Simulator va Hack The Box Academy platformalarida mashq qilaman, nazariy asosini esa Coursera platformasidagi Google Cybersecurity Certificate orqali mustahkamlayman. | ✅ Resolved (owner, Phase 6): lab OS names approved as public. CLAUDE.md §7 now allows generic product/OS names; hostnames, IPs, versions and screenshots stay banned. |
| `about.p3` | I've also built an Active Directory lab (Kerberos, NTLM, GPOs) and practise Linux/Windows privilege escalation, so I know what attacker activity looks like in the logs. | Также я развернул лабораторию Active Directory (Kerberos, NTLM, GPO) и отрабатываю повышение привилегий в Linux/Windows, поэтому знаю, как активность атакующего выглядит в логах. | Shuningdek, Active Directory laboratoriyasini (Kerberos, NTLM, GPO) qurganman va Linux/Windows tizimlarida imtiyozlarni oshirishni mashq qilaman, shuning uchun hujumchi faoliyati loglarda qanday koʻrinishini bilaman. | |
| `about.closing` | Open to SOC / Blue Team junior roles. | Открыт к junior-позициям в SOC / Blue Team. | SOC / Blue Team yoʻnalishidagi junior lavozimlarga ochiqman. | |

## Education

| key | EN | RU | UZ | ⚠ note |
|---|---|---|---|---|
| `education.label` | Education | Образование | Taʼlim | |
| `education.title` | Where I study | Где я учусь | Qayerda oʻqiyman | |
| `education.itpuYears` | 2025 – 2029 (expected) | 2025 – 2029 (ожидается) | 2025 – 2029 (kutilmoqda) | |
| `education.itpuDegree` | Bachelor's in Cyber Security (AI & Cloud Security) | Бакалавриат, кибербезопасность (AI & Cloud Security) | Bakalavriat, kiberxavfsizlik (AI & Cloud Security) | |
| `education.itpuOrg` | IT Park University (ITPU), Tashkent | IT Park University (ITPU), Ташкент | IT Park University (ITPU), Toshkent | |
| `education.itpuDetail` | 2nd year · GPA 5.0/5.0 | 2-й курс · GPA 5.0/5.0 | 2-kurs · GPA 5.0/5.0 | |
| `education.ustudyYears` | 2025 – 2027 | 2025 – 2027 | 2025 – 2027 | |
| `education.ustudyProgram` | Defensive & Offensive Security | Defensive & Offensive Security | Defensive & Offensive Security | |
| `education.ustudyOrg` | Ustudy IT Academy (training centre opened by Uzinfocom) | Ustudy IT Academy (учебный центр, открытый Uzinfocom) | Ustudy IT Academy (Uzinfocom tomonidan ochilgan oʻquv markazi) | |
| `education.ustudyDetail` | Blue Team & SOC, Windows Server & Active Directory (Kerberos, NTLM), Linux/Windows privilege escalation, web penetration testing. | Blue Team и SOC, Windows Server и Active Directory (Kerberos, NTLM), повышение привилегий в Linux/Windows, тестирование веб-приложений на проникновение. | Blue Team va SOC, Windows Server va Active Directory (Kerberos, NTLM), Linux/Windows tizimlarida imtiyozlarni oshirish, veb-ilovalarni penetratsion testlash. | |

## Languages

| key | EN | RU | UZ | ⚠ note |
|---|---|---|---|---|
| `languages.label` | Languages | Языки | Tillar | |
| `languages.title` | Languages | Языки | Tillar | |
| `languages.uzbek` | Uzbek | Узбекский | Oʻzbek tili | |
| `languages.russian` | Russian | Русский | Rus tili | |
| `languages.english` | English | Английский | Ingliz tili | |
| `languages.native` | Native | Родной | Ona tili | |

## Contact

| key | EN | RU | UZ | ⚠ note |
|---|---|---|---|---|
| `contact.label` | Contact | Контакты | Aloqa | |
| `contact.title` | Get in touch | Связаться со мной | Bogʻlanish | |
| `contact.intro` | Write by email, LinkedIn or Telegram, or use the form. | Пишите на email, в LinkedIn или Telegram — или воспользуйтесь формой. | Email, LinkedIn yoki Telegram orqali yozing yoki formadan foydalaning. | |
| `contact.email` | Email | Email | Email | |
| `contact.telegramChannel` | Telegram channel | Telegram-канал | Telegram kanal | |
| `contact.telegramPersonal` | Telegram | Telegram | Telegram | |
| `form.title` | Send a message | Отправить сообщение | Xabar yuborish | |
| `form.name` | Name | Имя | Ism | |
| `form.email` | Email | Email | Email | |
| `form.subject` | Subject | Тема | Mavzu | |
| `form.message` | Message | Сообщение | Xabar | |
| `form.send` | Send | Отправить | Yuborish | |

## Footer

| key | EN | RU | UZ | ⚠ note |
|---|---|---|---|---|
| `footer.copyright` ⚠ | © 2026 Otabek Yakubov | © 2026 Otabek Yakubov | © 2026 Otabek Yakubov | Same as meta.title: Latin script on all three pages. |
| `footer.motto` | triage · investigate · report | триаж · расследование · отчёт | triaj · tekshirish · hisobot | |

## Projects (data/projects.json, `tagline`)

| key | EN | RU | UZ | ⚠ note |
|---|---|---|---|---|
| `mini-siem` | Self-hosted SIEM for home labs and CTFs: collects and normalizes logs into SQLite, detects with 16 readable YAML rules mapped to MITRE ATT&CK, and raises alerts that cite the events behind them. | Self-hosted SIEM для домашних лабораторий и CTF: собирает и нормализует логи в SQLite, обнаруживает угрозы по 16 читаемым YAML-правилам, сопоставленным с MITRE ATT&CK, и создаёт алерты со ссылками на вызвавшие их события. | Uy laboratoriyalari va CTF uchun self-hosted SIEM: loglarni yigʻib, normallashtiradi va SQLite bazasiga saqlaydi, MITRE ATT&CK bilan bogʻlangan 16 ta oson oʻqiladigan YAML qoidasi yordamida tahdidlarni aniqlaydi hamda qaysi hodisalarga asoslanganini koʻrsatuvchi alertlar yaratadi. | |
| `soc-log-analyzer` | Log analyzer for Linux auth.log and Apache/Nginx access logs, built on the Python standard library only: 6 detection rules, including cross-source correlation of web recon followed by SSH activity, with versioned JSON output. | Анализатор логов Linux auth.log и журналов доступа Apache/Nginx только на стандартной библиотеке Python: 6 правил обнаружения, включая корреляцию между источниками (веб-разведка с последующей SSH-активностью), и версионированный вывод в JSON. | Faqat Python standart kutubxonasi asosida yaratilgan Linux auth.log hamda Apache/Nginx access loglari analizatori: 6 ta aniqlash qoidasi, jumladan veb-razvedkadan keyin SSH faolligi kuzatilgan holatlarni turli manbalar boʻyicha korrelyatsiya qilish, versiyalangan JSON chiqishi. | |
| `ai-security-assistant` | CLI that triages SOC alerts with an LLM, hardened against indirect prompt injection: sanitize → detector → LLM → fail-closed validator. In live runs the defenses cut attack success from 17/60 to 3/60 on qwen3:8b (Ollama) and from 8/60 to 0/60 on Claude Haiku 5.5. 100% test coverage, CI on Python 3.11–3.14. | CLI для триажа SOC-алертов с помощью LLM, защищённый от indirect prompt injection: sanitize → detector → LLM → fail-closed validator. В реальных прогонах защита снизила число успешных атак с 17/60 до 3/60 на qwen3:8b (Ollama) и с 8/60 до 0/60 на Claude Haiku 5.5. 100% покрытие тестами, CI на Python 3.11–3.14. | SOC alertlarini LLM yordamida triaj qiluvchi CLI, indirect prompt injection hujumlaridan himoyalangan: sanitize → detector → LLM → fail-closed validator. Real sinovlarda himoya muvaffaqiyatli hujumlarni qwen3:8b (Ollama) modelida 17/60 dan 3/60 gacha, Claude Haiku 5.5 modelida 8/60 dan 0/60 gacha kamaytirdi. Testlar bilan 100% qamrov, Python 3.11–3.14 uchun CI. | |
| `web-security-lab` | Blue-team write-ups for 6 web vulnerability classes (SQL injection, XSS, brute force, IDOR, path traversal, command injection): synthetic logs, Python detectors and Sigma rules, vulnerable vs fixed code, with every fix proven by tests. No runtime dependencies. | Разборы для Blue Team по 6 классам веб-уязвимостей (SQL injection, XSS, brute force, IDOR, path traversal, command injection): синтетические логи, детекторы на Python и правила Sigma, уязвимый и исправленный код, каждое исправление подтверждено тестами. Без runtime-зависимостей. | 6 turdagi veb-zaifliklar (SQL injection, XSS, brute force, IDOR, path traversal, command injection) boʻyicha Blue Team tahlillari: sintetik loglar, Python detektorlari va Sigma qoidalari, zaif va tuzatilgan kod, har bir tuzatish testlar bilan isbotlangan. Runtime bogʻliqliklari yoʻq. | |
| `file-integrity-monitor` | Defensive file integrity monitor: HMAC-signed baselines with rollback protection, TOCTOU-aware hashing, a watch mode and JSONL output for a SIEM. Read-only on everything it monitors. | Защитный монитор целостности файлов: эталонные снимки с подписью HMAC и защитой от отката, хеширование с учётом TOCTOU, режим наблюдения и вывод JSONL для SIEM. Отслеживаемые файлы только читает. | Himoyaviy fayl yaxlitligi monitori: HMAC bilan imzolangan va orqaga qaytarishdan (rollback) himoyalangan bazaviy holatlar, TOCTOU hisobga olingan xeshlash, kuzatuv rejimi va SIEM uchun JSONL chiqishi. Kuzatilayotgan fayllarni faqat oʻqiydi. | |
| `secret-scanner` | Offline, read-only secret scanner for files and git history: redacted findings, SARIF 2.1.0 and JSONL output for a SIEM, and exit codes a CI job can act on. | Офлайн-сканер секретов в файлах и истории git, работающий только на чтение: замаскированные находки, вывод SARIF 2.1.0 и JSONL для SIEM и коды возврата, на которые может реагировать CI. | Fayllar va git tarixi uchun oflayn, faqat oʻqish rejimida ishlaydigan maxfiy maʼlumotlar (secrets) skaneri: niqoblangan topilmalar, SIEM uchun SARIF 2.1.0 va JSONL chiqishi hamda CI jarayoni ularga qarab harakat qila oladigan chiqish kodlari. | |
| `network-scanner` ⚠ | Defensive asyncio TCP connect scanner with a scope policy, banner and TLS fingerprinting, exposure findings and baseline drift, for networks you are authorized to test. | Защитный TCP connect-сканер на asyncio с политикой области сканирования, снятием баннеров и TLS-отпечатков, выявлением открытых сервисов и отклонений от эталона — для сетей, которые вам разрешено тестировать. | Himoyaviy asyncio TCP connect skaneri: skanerlash doirasi siyosati, banner va TLS fingerprinting, ochiq xizmatlar boʻyicha topilmalar va bazaviy holatdan ogʻishlarni aniqlash — faqat sinovdan oʻtkazishga ruxsatingiz bor tarmoqlar uchun. | "exposure findings" is translated as "open services found" (RU "выявлением открытых сервисов", UZ "ochiq xizmatlar boʻyicha topilmalar"). Check this matches what the tool reports. |
| `soc-home-lab` | Detection-as-code home lab: Atomic Red Team techniques → Sigma rules → Splunk, Elastic and Wazuh detections, documented as incident write-ups. | Домашняя лаборатория detection-as-code: техники Atomic Red Team → правила Sigma → правила обнаружения в Splunk, Elastic и Wazuh, оформленные как разборы инцидентов. | Detection-as-code uy laboratoriyasi: Atomic Red Team texnikalari → Sigma qoidalari → Splunk, Elastic va Wazuh aniqlash qoidalari, hodisa tahlillari sifatida hujjatlashtirilgan. | |

## Certifications (data/certifications.json)

| key | EN | RU | UZ | ⚠ note |
|---|---|---|---|---|
| `earned thm-soc-level-1 · detail` | Learning path completed | Учебный путь пройден | Oʻquv yoʻli yakunlangan | |
| `earned thm-cyber-security-101 · detail` | Learning path completed | Учебный путь пройден | Oʻquv yoʻli yakunlangan | |
| `learning htb-soc-analyst · name` ⚠ | SOC Analyst path | SOC Analyst (учебный путь) | SOC Analyst yoʻli | The name is now localized in data (was English only, "SOC Analyst path"): RU "(учебный путь)", UZ "yoʻli", as in your CVs. |
| `learning htb-soc-analyst · detail` | Working toward CDSA | Подготовка к CDSA | CDSA sari tayyorgarlik | |
| `learning google-cybersecurity · detail` | 5 courses completed | Пройдено 5 курсов | 5 ta kurs yakunlangan | |
| `learning thm-ai-security · name` ⚠ | AI Security path | AI Security (учебный путь) | AI Security yoʻli | Same as the HTB row: the word "path" is translated. |
| `learning thm-ai-security · detail` | Working toward AI1 | Подготовка к AI1 | AI1 sari tayyorgarlik | |

## CTF (data/ctf.json)

| key | EN | RU | UZ | ⚠ note |
|---|---|---|---|---|
| `cyberkent-4-red-team-qualifier · time` | 10:00–18:00, Tashkent time | 10:00–18:00 по ташкентскому времени | 10:00–18:00, Toshkent vaqti bilan | |
| `cyberkent-4-red-team-qualifier · role` | Team captain, steganography and forensics | Капитан команды; стеганография и цифровая криминалистика | Jamoa sardori; steganografiya va raqamli kriminalistika | |
| `cyberkent-4-red-team-qualifier · result` | 19th of 230 teams | 19-е место из 230 команд | 230 ta jamoa orasida 19-oʻrin | |
| `cyberkent-4-red-team-qualifier · challenges` | The team solved 25+ challenges; I solved 10+ myself, mainly steganography, artifact and forensics work, and file analysis. | Команда решила 25+ задач; лично я решил 10+, в основном по стеганографии, анализу артефактов и криминалистике, а также анализу файлов. | Jamoa 25+ topshiriqni yechdi; men shaxsan 10+ topshiriqni yechdim, asosan steganografiya, artefaktlar va raqamli kriminalistika hamda fayllar tahlili boʻyicha. | |
| `cyberkent-4-red-team-qualifier · summary` | SOC skills in practice: forensics and artifact analysis, teamwork, and working under time pressure. | Навыки SOC на практике: криминалистика и анализ артефактов, командная работа и работа в условиях ограниченного времени. | SOC koʻnikmalari amalda: raqamli kriminalistika va artefaktlar tahlili, jamoaviy ish va vaqt tanqisligi sharoitida ishlash. | |

**⚠ items: 16 in Phase 5; 6 resolved by the owner in Phase 6 (marked ✅), 10 still open.** Still open as a question: `footer.copyright` on /ru/ (Latin or Cyrillic name? The owner's answer named only the hero, <title> and meta).

## Phase 6: contact form and thank-you page (new strings, please review)

Shown under the form, in its error and success states, and on the thank-you page that opens when JavaScript is off. `form.botLabel` is the label of the hidden anti-spam field (never visible, never read out).

| key | EN | RU | UZ | ⚠ note |
|---|---|---|---|---|
| `form.requiredNote` | Fields marked * are required. | Поля, отмеченные *, обязательны для заполнения. | * belgisi qoʻyilgan maydonlarni toʻldirish majburiy. | |
| `form.messageHint` | At least 10 characters. | Не менее 10 символов. | Kamida 10 ta belgi. | |
| `form.botLabel` | Leave this field empty | Оставьте это поле пустым | Bu maydonni boʻsh qoldiring | |
| `form.sending` | Sending… | Отправка… | Yuborilmoqda… | |
| `form.errRequired` | Please fill in this field. | Заполните это поле. | Iltimos, ushbu maydonni toʻldiring. | |
| `form.errEmail` | Please enter a valid email address, for example name@example.com. | Введите корректный адрес электронной почты, например name@example.com. | Toʻgʻri email manzilini kiriting, masalan: name@example.com. | |
| `form.errMessageShort` | Please write at least 10 characters. | Напишите не менее 10 символов. | Kamida 10 ta belgi yozing. | |
| `form.successTitle` | Message sent | Сообщение отправлено | Xabar yuborildi | |
| `form.successText` | Thank you for your message. I will reply to the email address you entered. | Спасибо за сообщение. Я отвечу на указанный вами адрес электронной почты. | Xabaringiz uchun rahmat. Siz kiritgan email manzilga javob yozaman. | |
| `form.errorText` | The message could not be sent. Please try again later or write to me directly by email: | Не удалось отправить сообщение. Попробуйте позже или напишите мне напрямую на email: | Xabarni yuborib boʻlmadi. Keyinroq qayta urinib koʻring yoki menga toʻgʻridan-toʻgʻri email orqali yozing: | |
| `form.mailSubject` | Message from yakubov.codes | Сообщение с yakubov.codes | yakubov.codes saytidan xabar | |
| `thanks.metaTitle` | Message sent — Otabek Yakubov | Сообщение отправлено — Отабек Якубов | Xabar yuborildi — Otabek Yakubov | |
| `thanks.back` | Back to the home page | Вернуться на главную | Bosh sahifaga qaytish | |

## Phase 7: social preview alt text and the 404 page (new strings, please review)

`meta.ogImageAlt` is the alt text of the social preview image (`og:image:alt`, `twitter:image:alt`). It describes the image, whose text is English in all languages, so the quoted part stays English. The `notFound.*` texts appear side by side on the one trilingual page `site/404.html`.

| key | EN | RU | UZ | ⚠ note |
|---|---|---|---|---|
| `meta.ogImageAlt` | OY monogram with the text: Otabek Yakubov, SOC Analyst L1 · TryHackMe SAL1 certified, yakubov.codes | Монограмма OY и текст: Otabek Yakubov, SOC Analyst L1 · TryHackMe SAL1 certified, yakubov.codes | OY monogrammasi va matn: Otabek Yakubov, SOC Analyst L1 · TryHackMe SAL1 certified, yakubov.codes | The image text is English on purpose (one image for all pages) |
| `notFound.title` | Page not found | Страница не найдена | Sahifa topilmadi | |
| `notFound.text` | This page does not exist or has moved. | Эта страница не существует или была перемещена. | Bunday sahifa mavjud emas yoki u koʻchirilgan. | |
| `notFound.link` | Go to the home page | Перейти на главную | Bosh sahifaga oʻtish | |
