# Contact form (Netlify Forms)

The "Get in touch" form on `/`, `/ru/` and `/uz/` uses **Netlify Forms**: no backend, no API key or token, no third-party script. Netlify stores each message and emails it to `yakubov99it@gmail.com`.

Netlify labels below were checked against docs.netlify.com on 2026-12-19 (pages: Forms setup, Form notifications, Spam filters, Form submissions, legacy pricing). Netlify is changing its UI, so **verify each label on screen** before clicking.

## How it works

**Markup** (`src/template.html`, generated into all three pages):
- `<form name="contact" method="POST" action="/thanks/" data-netlify="true" netlify-honeypot="bot-field">`. The `action` is `/ru/thanks/` and `/uz/thanks/` on the other pages (root-absolute on purpose, CLAUDE.md §5).
- Hidden `form-name=contact` (needed when JavaScript posts the form) and hidden `lang` = `en`, `ru` or `uz`, so every entry shows which page it came from.
- Honeypot `bot-field`: a normal text input inside a visually hidden, `aria-hidden`, `tabindex="-1"` box. People never see or reach it; bots fill it, and Netlify rejects those submissions.
- Fields: `name` (required, max 100), `email` (required, `type=email`; the name `email` makes Netlify set **Reply-To** to the sender), `subject` (optional, max 150), `message` (required, 10–3000 characters). Every field has a real `<label>`; required ones show a `*` and the note "Fields marked * are required."
- At deploy Netlify scans the HTML, registers the form `contact` with these fields, strips `data-netlify` / `netlify-honeypot` and keeps the hidden `form-name`. All three pages post the same field names (a test checks this), so one form collects all languages.

**Without JavaScript:** the browser checks the `required`, `type=email`, `minlength` and `maxlength` rules itself and posts the form to its `action`. Netlify stores the entry and shows the thank-you page in the same language (`site/thanks/`, `site/ru/thanks/`, `site/uz/thanks/`, built from `src/thanks.html`). Those pages have `<meta name="robots" content="noindex">` and no canonical/hreflang; they are not in `sitemap.xml` (a test checks this), and `robots.txt` does not block them, so crawlers can see the `noindex`.

**With JavaScript** (`site/assets/js/form.js`, loaded with `defer`, no inline code):
1. Validation with translated messages (texts come from `data-msg-*` attributes on the form, so the JS file holds no text). Errors appear under the field, linked with `aria-describedby`; the field gets `aria-invalid="true"` and the first wrong field gets focus. Messages update while typing.
2. **Sending:** button disabled, text "Sending…" with a small spinner, `aria-busy` on the form.
3. `fetch("/", { method: "POST" })` with `Content-Type: application/x-www-form-urlencoded` (the format the Netlify docs require; JSON is not supported). Timeout 20 s.
4. **Success:** the form is replaced by "Message sent" + thank-you text; focus moves to that heading so screen readers announce it.
5. **Error** (offline, timeout, any non-2xx answer): a translated message and a `mailto:yakubov99it@gmail.com` link with the subject filled in (the visitor's subject, or "Message from yakubov.codes"). The typed text stays in the form, and a `role="status"` region announces the error.
6. Field values are never written to the console.

**CSP** (`site/_headers`, all headers explained in [SECURITY-HEADERS.md](SECURITY-HEADERS.md)): `script-src 'self'`, `connect-src 'self'` (the POST goes to the same site), `form-action 'self'` (the no-JS post goes to `/thanks/` on the same site), no `unsafe-inline`.

**Focus after success:** the success heading has `tabindex="-1"` and gets focus by script, so screen readers announce it. Keyboard users see the focus ring. After a mouse or touch submit, `form.js` adds `is-pointer-focus` to the heading and `main.css` hides the ring, because some browsers treat any script focus as `:focus-visible` (Phase 7 fix).

## Limits and spam

- **Legacy Free plan: 100 submissions per site per month.** On the legacy Free plan, reaching 100% means "new builds will be disabled and all sites on your account will be paused" (Netlify billing FAQ for legacy plans). Check the count now and then in the Netlify UI; spam bursts count too.
- **Spam:** every submission goes through Akismet. Spam is not deleted: open the `contact` form and switch from **Verified submissions** (the default list) to **Spam submissions**. If a real message is there, mark it as verified. Honeypot hits are rejected outright.
- A message filtered as spam may send no email (not confirmed in the docs pages read), so look at **Spam submissions** when a test email is missing.

## What you do in the Netlify UI (in this order)

1. **Form detection** is already enabled (done before Phase 6). It only scans deploys made after it was enabled, so the push of this phase is the first one with the form.
2. Push `redesign`, wait for the branch deploy to finish, then open Netlify → project **cs-portfoliosite** → **Forms**. Check that the list shows a form named **`contact`**.
3. **Forms** → **Submission notifications** → **Add notification** → choose the email option (verify the label on screen; it may read **Email notification**). If it asks for a form, pick **`contact`** (or "any form"). Email: `yakubov99it@gmail.com`. Save.
   - The Netlify docs call this section **Submission notifications**; the Phase 6 brief said "Form notifications". Use whichever label your screen shows.
4. `yakubov99it@gmail.com` is not your Netlify login, so Netlify marks it **pending confirmation** and sends **one** confirmation email to it. Open that email (check Spam) and choose **Confirm**. Nothing is delivered until then. If saving fails with a validation error instead, your team does not have recipient confirmation yet: invite that address as a team member, or use your login email for now and tell me.

## End-to-end test (on the branch deploy, later again on production)

Use https://redesign--cs-portfoliosite.netlify.app now, and https://yakubov.codes after the launch (Phase 8). Do all five steps on `/`, `/ru/` and `/uz/`:

1. Send a message with the subject `TEST EN 01` / `TEST RU 01` / `TEST UZ 01`, from an email address you can read (not `yakubov99it@gmail.com` itself, so you can check Reply-To).
2. The success message appears in place of the form. In Netlify → **Forms** → `contact`, the entry is listed with the right `lang` (`en`, `ru`, `uz`).
3. The email arrives at `yakubov99it@gmail.com` (look in Spam too). Press **Reply**: the "To" address must be the sender's address from step 1.
4. Turn JavaScript off (Chrome: DevTools → Ctrl+Shift+P → "Disable JavaScript"), reload, and send `TEST EN 02` (etc.). The thank-you page in the same language must open, and the entry must appear in Netlify.
5. Turn JavaScript back on. DevTools → **Network** → throttling **Offline**, then send. The translated error and the `yakubov99it@gmail.com` mailto link must appear, and your text must still be in the form. Set the network back to **No throttling**.

Then delete the test entries in Netlify (open each entry → delete) so they do not count as real messages. Each test uses 1 of the 100 monthly submissions: this full test uses about 6.

**If entries from the branch deploy do not appear** in Netlify (the Netlify docs pages above do not say whether branch-deploy submissions are processed): check **Spam submissions** first. If they are not there either, note it in the Phase 7 report and do the full end-to-end test on https://yakubov.codes right after the launch (Phase 8, "After launch", step 2). The success state, the no-JS thank-you page and the offline error can still be checked on the branch URL.

**Email subject.** Netlify's docs show a *hidden* input named `subject` setting the notification subject. Ours is a visible field with the same name; the docs do not say whether that works too. Step 3 shows it: if the email subject is `TEST EN 01`, it works; if it is Netlify's default subject, that is fine too (the subject is still in the email body).

## Local check (for Claude Code / developers)

No Netlify on localhost, so a local test server must answer the POST itself: `200` for `POST /` (JS path), a redirect to the action page for `POST /thanks/` etc. (no-JS path), and the headers from `site/_headers` on every response (omit `upgrade-insecure-requests` on plain http). Phase 6 used such a server from the session scratchpad; it is not part of the repo.
