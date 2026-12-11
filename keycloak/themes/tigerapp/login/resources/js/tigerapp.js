(() => {
  const init = () => {
    const form = document.getElementById('kc-form-login');
    const username = document.getElementById('username');
    const password = document.getElementById('password');
    const toggle = document.querySelector('[data-password-toggle]');
    const submit = document.getElementById('kc-login');
    const remember = document.getElementById('ta-remember-user');
    const storageKey = 'tigerapp_remembered_user';

    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved && username && !username.value) {
        username.value = saved;
        if (remember) remember.checked = true;
      }
    } catch (_) { /* Storage may be disabled by browser policy. */ }

    if (toggle && password) {
      toggle.addEventListener('click', () => {
        const reveal = password.type === 'password';
        password.type = reveal ? 'text' : 'password';
        toggle.setAttribute('aria-pressed', String(reveal));
        toggle.setAttribute('aria-label', reveal ? 'Hide password' : 'Show password');
      });
    }

    if (form) {
      form.addEventListener('submit', () => {
        try {
          const keycloakRemember = document.getElementById('rememberMe');
          const shouldRemember = keycloakRemember ? keycloakRemember.checked : (remember && remember.checked);
          if (shouldRemember && username && username.value.trim()) {
            window.localStorage.setItem(storageKey, username.value.trim());
          } else {
            window.localStorage.removeItem(storageKey);
          }
        } catch (_) { /* Do not block authentication if storage is unavailable. */ }
        if (submit) {
          submit.disabled = true;
          submit.classList.add('ta-loading');
        }
      });
    }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
