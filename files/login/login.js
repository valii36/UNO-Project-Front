/**
 * UNO Arena — Login Page
 * Handles client-side validation, password visibility toggle,
 * "remember me" persistence, and a simulated authentication flow.
 *
 * NOTE: There is no backend wired up here. `fakeAuthRequest()` simulates
 * a network call so the UI states (loading / error / success) can be
 * demonstrated and later swapped for a real API call.
 */

(function () {
  'use strict';

  /* ------------------------------------------------------------------
     Safe storage helper — falls back to in-memory storage if
     localStorage is unavailable (e.g. sandboxed preview environments).
     ------------------------------------------------------------------ */
  const memoryStore = {};
  const storage = {
    get(key) {
      try { return localStorage.getItem(key); }
      catch (e) { return memoryStore[key] ?? null; }
    },
    set(key, value) {
      try { localStorage.setItem(key, value); }
      catch (e) { memoryStore[key] = value; }
    },
    remove(key) {
      try { localStorage.removeItem(key); }
      catch (e) { delete memoryStore[key]; }
    }
  };

  const form = document.getElementById('loginForm');
  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');
  const emailWrap = document.getElementById('emailWrap');
  const passwordWrap = document.getElementById('passwordWrap');
  const emailError = document.getElementById('emailError');
  const passwordError = document.getElementById('passwordError');
  const rememberMe = document.getElementById('rememberMe');
  const togglePasswordBtn = document.getElementById('togglePassword');
  const submitBtn = document.getElementById('submitBtn');
  const formBanner = document.getElementById('formBanner');
  const formBannerText = document.getElementById('formBannerText');
  const forgotPasswordLink = document.getElementById('forgotPasswordLink');

  const EMAIL_STORAGE_KEY = 'uno_remembered_email';

  /* ------------------------------------------------------------------
     Restore remembered email on load
     ------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    const remembered = storage.get(EMAIL_STORAGE_KEY);
    if (remembered) {
      emailInput.value = remembered;
      rememberMe.checked = true;
    }
    emailInput.focus();
  });

  /* ------------------------------------------------------------------
     Password visibility toggle
     ------------------------------------------------------------------ */
  togglePasswordBtn.addEventListener('click', () => {
    const isPassword = passwordInput.type === 'password';
    passwordInput.type = isPassword ? 'text' : 'password';
    togglePasswordBtn.setAttribute('aria-label', isPassword ? 'Şifrəni gizlət' : 'Şifrəni göstər');
  });

  /* ------------------------------------------------------------------
     Field-level validation helpers
     ------------------------------------------------------------------ */
  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
  }

  function setFieldError(wrapEl, errorEl, hasError) {
    wrapEl.classList.toggle('has-error', hasError);
    errorEl.classList.toggle('show', hasError);
  }

  function validateEmail() {
    const valid = isValidEmail(emailInput.value);
    setFieldError(emailWrap, emailError, !valid);
    return valid;
  }

  function validatePassword() {
    const valid = passwordInput.value.length >= 6;
    setFieldError(passwordWrap, passwordError, !valid);
    return valid;
  }

  emailInput.addEventListener('blur', validateEmail);
  passwordInput.addEventListener('blur', validatePassword);
  emailInput.addEventListener('input', () => setFieldError(emailWrap, emailError, false));
  passwordInput.addEventListener('input', () => setFieldError(passwordWrap, passwordError, false));

  /* ------------------------------------------------------------------
     Banner helpers
     ------------------------------------------------------------------ */
  function showBanner(message) {
    formBannerText.textContent = message;
    formBanner.classList.add('show');
  }

  function hideBanner() {
    formBanner.classList.remove('show');
  }

  /* ------------------------------------------------------------------
     Simulated auth request — replace with a real fetch() call to your
     backend's /api/auth/login endpoint when it is available.
     ------------------------------------------------------------------ */
  function fakeAuthRequest(email, password) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Demo rule: any password of 6+ chars succeeds except "fail123",
        // which is reserved here purely to demonstrate the error state.
        if (password === 'fail123') {
          reject(new Error('E-poçt və ya şifrə yanlışdır.'));
        } else {
          resolve({ email });
        }
      }, 1100);
    });
  }

  function setLoading(isLoading) {
    submitBtn.classList.toggle('loading', isLoading);
    submitBtn.disabled = isLoading;
  }

  /* ------------------------------------------------------------------
     Form submission
     ------------------------------------------------------------------ */
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    hideBanner();

    const emailValid = validateEmail();
    const passwordValid = validatePassword();
    if (!emailValid || !passwordValid) return;

    setLoading(true);

    try {
      await fakeAuthRequest(emailInput.value, passwordInput.value);

      if (rememberMe.checked) {
        storage.set(EMAIL_STORAGE_KEY, emailInput.value.trim());
      } else {
        storage.remove(EMAIL_STORAGE_KEY);
      }

      // Successful login — in the real app this redirects after the
      // backend issues a session/token.
      submitBtn.querySelector('.btn-label').textContent = 'Uğurlu! Yönləndirilir…';
      setTimeout(() => {
        window.location.href = 'dashboard.html';
      }, 500);
    } catch (err) {
      showBanner(err.message || 'Daxil olmaq mümkün olmadı. Yenidən cəhd et.');
      setLoading(false);
    }
  });

  /* ------------------------------------------------------------------
     Forgot password (placeholder — wire to a real flow later)
     ------------------------------------------------------------------ */
  forgotPasswordLink.addEventListener('click', (event) => {
    event.preventDefault();
    alert('Şifrə sıfırlama keçidi e-poçtuna göndəriləcək. (Demo)');
  });
})();
