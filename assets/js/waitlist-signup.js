export function getWaitlistConfiguration(config) {
  const base = String(config?.supabaseUrl || '').replace(/\/+$/, '');
  const key = String(config?.supabaseAnonKey || '');
  if (!base || !key || /YOUR[-_]/i.test(base + key)) return null;
  try {
    const url = new URL(base);
    if (url.protocol !== 'https:') return null;
    return { base, key };
  } catch { return null; }
}

export function initializeWaitlist(document, window) {
  const form = document.getElementById('waitlist-form');
  const note = document.getElementById('waitlist-note');
  const emailInput = document.getElementById('waitlist-email');
  const unavailable = document.getElementById('waitlist-unavailable');
  if (!form || !note || !emailInput) return;
  const privacyNote = document.getElementById('waitlist-privacy');
  const privacyLink = document.getElementById('waitlist-policy');
  const footerPrivacy = document.getElementById('footer-privacy');
  form.hidden = true;
  if (privacyNote) privacyNote.hidden = true;
  const config = window.EAZILY_CONFIG || null;
  const url = String(config?.waitlistPrivacyUrl || '').trim();
  let privacyUrl = null;
  try {
    const parsed = new URL(url);
    if (parsed.protocol === 'https:') privacyUrl = parsed.href;
  } catch { privacyUrl = null; }
  if (!privacyUrl) {
    form.hidden = true;
    if (unavailable) {
      unavailable.hidden = false;
    }
    return;
  }
  for (const link of [privacyLink, footerPrivacy]) {
    if (link) {
      link.href = privacyUrl;
      link.hidden = false;
    }
  }
  if (unavailable) unavailable.hidden = true;
  if (privacyNote) privacyNote.hidden = false;
  form.hidden = false;
  let sending = false;
  function message(text) {
    note.textContent = text;
    note.hidden = false;
  }
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (sending || !form.reportValidity()) return;
    const config = getWaitlistConfiguration(window.EAZILY_CONFIG);
    if (!config) {
      message('The launch list is unavailable right now. Your email has not been saved. Email contact@eazily.online for launch updates.');
      return;
    }
    const button = form.querySelector('button');
    const label = button.innerHTML;
    sending = true;
    button.disabled = true;
    button.textContent = 'Saving…';
    form.setAttribute('aria-busy', 'true');
    note.hidden = true;
    const abort = new AbortController();
    const timeout = window.setTimeout(() => abort.abort(), 12000);
    try {
      const response = await window.fetch(config.base + '/rest/v1/waitlist_signups', {
        method: 'POST',
        signal: abort.signal,
        headers: {
          apikey: config.key,
          Authorization: 'Bearer ' + config.key,
          'Content-Type': 'application/json',
          Prefer: 'return=minimal',
        },
        body: JSON.stringify({ email: emailInput.value.trim(), source: 'landing' }),
      });
      if (!response.ok) throw new Error('Signup failed');
      form.hidden = true;
      message('You’re on the list. Look out for an Eazily launch update in your inbox.');
      note.setAttribute('tabindex', '-1');
      note.focus();
    } catch {
      message('Your email could not be saved. Try again or email contact@eazily.online.');
    } finally {
      window.clearTimeout(timeout);
      sending = false;
      button.disabled = false;
      button.innerHTML = label;
      form.removeAttribute('aria-busy');
    }
  });
}
