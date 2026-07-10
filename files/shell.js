/**
 * UNO Arena — Shared App Shell Behavior
 * Mobile sidebar toggle, dropdown menus, logout confirmation, and a
 * reusable toast helper. Included on every authenticated page
 * (dashboard, lobby, profile, leaderboard, settings).
 */

(function () {
  'use strict';

  /* ------------------------------------------------------------------
     Mobile sidebar toggle
     ------------------------------------------------------------------ */
  const sidebar = document.querySelector('.sidebar');
  const navToggle = document.querySelector('.mobile-nav-toggle');
  const backdrop = document.querySelector('.sidebar-backdrop');

  function closeSidebar() {
    sidebar?.classList.remove('open');
    backdrop?.classList.remove('show');
  }

  navToggle?.addEventListener('click', () => {
    sidebar?.classList.toggle('open');
    backdrop?.classList.toggle('show');
  });
  backdrop?.addEventListener('click', closeSidebar);
  document.querySelectorAll('.sidebar .nav-link').forEach((link) => {
    link.addEventListener('click', closeSidebar);
  });

  /* ------------------------------------------------------------------
     Generic dropdown toggling (data-dropdown-trigger / data-dropdown)
     ------------------------------------------------------------------ */
  document.querySelectorAll('[data-dropdown-trigger]').forEach((trigger) => {
    const menu = document.getElementById(trigger.dataset.dropdownTrigger);
    if (!menu) return;
    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      document.querySelectorAll('.dropdown-menu.show').forEach((m) => {
        if (m !== menu) m.classList.remove('show');
      });
      menu.classList.toggle('show');
    });
  });
  document.addEventListener('click', () => {
    document.querySelectorAll('.dropdown-menu.show').forEach((m) => m.classList.remove('show'));
  });

  /* ------------------------------------------------------------------
     Logout — confirm, then redirect to login
     ------------------------------------------------------------------ */
  document.querySelectorAll('.btn-logout').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (confirm('Hesabdan çıxmaq istədiyinizə əminsiniz?')) {
        window.location.href = 'login.html';
      }
    });
  });

  /* ------------------------------------------------------------------
     Toast helper — window.unoToast('Mesaj', 'success' | 'error' | 'info')
     ------------------------------------------------------------------ */
  function ensureToastStack() {
    let stack = document.querySelector('.toast-stack');
    if (!stack) {
      stack = document.createElement('div');
      stack.className = 'toast-stack';
      document.body.appendChild(stack);
    }
    return stack;
  }

  const ICONS = {
    success: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color:var(--success)"><circle cx="12" cy="12" r="10"/><path d="M9 12l2 2 4-4"/></svg>',
    error: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color:var(--error)"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="13"/><line x1="12" y1="16" x2="12" y2="16.01"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color:var(--secondary)"><circle cx="12" cy="12" r="10"/><line x1="12" y1="11" x2="12" y2="16"/><line x1="12" y1="8" x2="12" y2="8.01"/></svg>'
  };

  window.unoToast = function (message, type = 'info', duration = 3200) {
    const stack = ensureToastStack();
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.innerHTML = `${ICONS[type] || ICONS.info}<span>${message}</span>`;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.transition = 'opacity .25s, transform .25s';
      el.style.opacity = '0';
      el.style.transform = 'translateX(20px)';
      setTimeout(() => el.remove(), 250);
    }, duration);
  };

  /* ------------------------------------------------------------------
     Generic modal open/close helper (data-modal-open / data-modal-close)
     ------------------------------------------------------------------ */
  document.querySelectorAll('[data-modal-open]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      document.getElementById(trigger.dataset.modalOpen)?.classList.add('show');
    });
  });
  document.querySelectorAll('[data-modal-close]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      trigger.closest('.modal-backdrop')?.classList.remove('show');
    });
  });
  document.querySelectorAll('.modal-backdrop').forEach((backdropEl) => {
    backdropEl.addEventListener('click', (e) => {
      if (e.target === backdropEl) backdropEl.classList.remove('show');
    });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-backdrop.show').forEach((m) => m.classList.remove('show'));
    }
  });
})();
