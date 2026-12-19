// Contact form (Netlify Forms, see docs/FORMS.md).
// Without JS the browser validates natively and posts to the form's action (a thank-you page).
// With JS: translated validation messages, then fetch POST to "/" (application/x-www-form-urlencoded),
// with the states idle → sending → success (form replaced by a message) or error (message + mailto link).
// Messages come from data-* attributes on the form, so this file holds no text. Field values are never logged.
(() => {
  'use strict';
  const form = document.getElementById('contact-form');
  if (!form || !window.fetch || !window.URLSearchParams || !window.FormData) return;

  const MAIL = 'yakubov99it@gmail.com';
  const TIMEOUT_MS = 20000;
  const MIN_MESSAGE = 10;
  const msg = form.dataset;
  const button = form.querySelector('button[type="submit"]');
  const buttonText = button.textContent;
  const errorBox = document.getElementById('form-error');
  const mailto = document.getElementById('form-mailto');
  const live = document.getElementById('form-live');
  const success = document.getElementById('form-success');
  const successTitle = document.getElementById('form-success-title');
  const fields = ['name', 'email', 'message'].map((n) => form.elements.namedItem(n)).filter(Boolean);

  // Our own messages replace the browser's native bubbles.
  form.noValidate = true;

  // How the visitor last interacted with the form. After a mouse or touch submit, the success heading gets focus
  // (for screen readers) without a visible ring, because some browsers treat any script focus as :focus-visible.
  // After a keyboard submit (Enter, or Space on the button) the ring stays.
  let pointerSubmit = false;
  form.addEventListener('pointerdown', () => { pointerSubmit = true; }, true);
  form.addEventListener('keydown', () => { pointerSubmit = false; }, true);

  const problemOf = (el) => {
    const value = el.value.trim();
    if (el.required && value === '') return msg.msgRequired;
    if (el.type === 'email' && el.validity.typeMismatch) return msg.msgEmail;
    if (el.name === 'message' && value.length < MIN_MESSAGE) return msg.msgShort;
    return '';
  };

  const show = (el, problem) => {
    const box = document.getElementById(`${el.id}-error`);
    if (box) box.textContent = problem;
    if (problem) el.setAttribute('aria-invalid', 'true');
    else el.removeAttribute('aria-invalid');
  };

  const validate = () => {
    let first = null;
    for (const el of fields) {
      const problem = problemOf(el);
      show(el, problem);
      if (problem && !first) first = el;
    }
    return first;
  };

  // After a failed submit, fix messages live as the visitor types.
  for (const el of fields) {
    el.addEventListener('input', () => {
      if (el.getAttribute('aria-invalid') === 'true') show(el, problemOf(el));
    });
  }

  const setSending = (sending) => {
    button.disabled = sending;
    button.classList.toggle('is-sending', sending);
    button.textContent = sending ? msg.msgSending : buttonText;
    form.setAttribute('aria-busy', String(sending));
  };

  const showError = () => {
    const subject = form.elements.namedItem('subject');
    const text = subject && subject.value.trim() ? subject.value.trim() : msg.mailSubject;
    mailto.href = `mailto:${MAIL}?subject=${encodeURIComponent(text)}`;
    errorBox.hidden = false;
    live.textContent = errorBox.textContent.replace(/\s+/g, ' ').trim();
  };

  const showSuccess = () => {
    form.hidden = true;
    success.hidden = false;
    successTitle.classList.toggle('is-pointer-focus', pointerSubmit);
    successTitle.addEventListener('blur', () => successTitle.classList.remove('is-pointer-focus'), { once: true });
    successTitle.focus();
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (button.disabled) return;
    errorBox.hidden = true;
    live.textContent = '';
    const invalid = validate();
    if (invalid) {
      invalid.focus();
      return;
    }

    setSending(true);
    const controller = window.AbortController ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), TIMEOUT_MS) : 0;
    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(form)).toString(),
        signal: controller ? controller.signal : undefined,
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      showSuccess();
    } catch (err) {
      setSending(false);
      showError();
    } finally {
      clearTimeout(timer);
    }
  });
})();
