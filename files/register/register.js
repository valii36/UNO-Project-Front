/**
 * UNO Arena — Register Page
 * Avatar preview, password-strength meter, confirm-password matching,
 * field validation, and a simulated account-creation request.
 */

(function () {
  'use strict';

  const form = document.getElementById('registerForm');
  const username = document.getElementById('username');
  const email = document.getElementById('regEmail');
  const password = document.getElementById('regPassword');
  const confirm = document.getElementById('confirmPassword');
  const agreeTerms = document.getElementById('agreeTerms');
  const submitBtn = document.getElementById('registerSubmitBtn');
  const formBanner = document.getElementById('formBanner');
  const formBannerText = document.getElementById('formBannerText');

  const usernameWrap = document.getElementById('usernameWrap');
  const emailWrap = document.getElementById('regEmailWrap');
  const passwordWrap = document.getElementById('regPasswordWrap');
  const confirmWrap = document.getElementById('confirmWrap');
  const usernameError = document.getElementById('usernameError');
  const emailError = document.getElementById('regEmailError');
  const confirmError = document.getElementById('confirmError');

  const strengthMeter = document.getElementById('strengthMeter');
  const strengthLabel = document.getElementById('strengthLabel');

  /* ---- Avatar upload preview ---- */
  const avatarInput = document.getElementById('avatarInput');
  const avatarPreview = document.getElementById('avatarPreview');
  const avatarUploadBtn = document.getElementById('avatarUploadBtn');
  const avatarRemoveBtn = document.getElementById('avatarRemoveBtn');

  avatarUploadBtn.addEventListener('click', () => avatarInput.click());

  avatarInput.addEventListener('change', () => {
    const file = avatarInput.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      avatarPreview.innerHTML = `<img src="${e.target.result}" alt="Avatar önizləməsi" />`;
      avatarRemoveBtn.style.display = 'inline-flex';
    };
    reader.readAsDataURL(file);
  });

  avatarRemoveBtn.addEventListener('click', () => {
    avatarInput.value = '';
    avatarPreview.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>`;
    avatarRemoveBtn.style.display = 'none';
  });

  /* ---- Password strength meter ---- */
  function scorePassword(value) {
    let score = 0;
    if (value.length >= 6) score++;
    if (value.length >= 10) score++;
    if (/[A-Z]/.test(value) && /[0-9]/.test(value)) score++;
    if (/[^A-Za-z0-9]/.test(value)) score++;
    return Math.min(score, 3);
  }

  const STRENGTH_LABELS = ['', 'Zəif', 'Orta', 'Güclü'];
  const STRENGTH_CLASSES = ['', 'weak', 'medium', 'strong'];

  password.addEventListener('input', () => {
    const score = password.value ? scorePassword(password.value) : 0;
    strengthMeter.className = 'strength-meter ' + (STRENGTH_CLASSES[score] || '');
    strengthLabel.textContent = password.value ? STRENGTH_LABELS[score] : '';
  });

  /* ---- Field validation ---- */
  function setFieldError(wrapEl, errorEl, hasError) {
    wrapEl.classList.toggle('has-error', hasError);
    errorEl?.classList.toggle('show', hasError);
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
  }

  function validateUsername() {
    const valid = username.value.trim().length >= 3;
    setFieldError(usernameWrap, usernameError, !valid);
    return valid;
  }
  function validateEmail() {
    const valid = isValidEmail(email.value);
    setFieldError(emailWrap, emailError, !valid);
    return valid;
  }
  function validatePassword() {
    const valid = password.value.length >= 6;
    setFieldError(passwordWrap, null, !valid);
    return valid;
  }
  function validateConfirm() {
    const valid = confirm.value.length > 0 && confirm.value === password.value;
    setFieldError(confirmWrap, confirmError, !valid);
    return valid;
  }

  username.addEventListener('blur', validateUsername);
  email.addEventListener('blur', validateEmail);
  confirm.addEventListener('blur', validateConfirm);
  [username, email, password, confirm].forEach((el) => {
    el.addEventListener('input', () => {
      el.closest('.input-wrap')?.classList.remove('has-error');
      document.getElementById(el.id + 'Error')?.classList.remove('show');
    });
  });

  function showBanner(message) {
    formBannerText.textContent = message;
    formBanner.classList.add('show');
  }
  function hideBanner() { formBanner.classList.remove('show'); }

  /* ---- Simulated registration request ---- */
  function fakeRegisterRequest(payload) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (payload.email.toLowerCase() === 'taken@example.com') {
          reject(new Error('Bu e-poçt artıq istifadə olunur.'));
        } else {
          resolve({ ok: true });
        }
      }, 1200);
    });
  }

  function setLoading(isLoading) {
    submitBtn.classList.toggle('loading', isLoading);
    submitBtn.disabled = isLoading;
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    hideBanner();

    const checks = [validateUsername(), validateEmail(), validatePassword(), validateConfirm()];
    if (checks.includes(false)) return;

    if (!agreeTerms.checked) {
      showBanner('Davam etmək üçün xidmət şərtlərini qəbul et.');
      return;
    }

    setLoading(true);
    try {
      await fakeRegisterRequest({ username: username.value, email: email.value });
      submitBtn.querySelector('.btn-label').textContent = 'Hesab yaradıldı!';
      setTimeout(() => { window.location.href = 'login.html'; }, 600);
    } catch (err) {
      showBanner(err.message);
      setLoading(false);
    }
  });
})();
