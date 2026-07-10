/**
 * UNO Arena — Waiting Room
 * Renders the player list (host crown + ready badges), handles the
 * room-code copy action, ready/start flow, leave confirmation, and a
 * lightweight chat panel.
 */

(function () {
  'use strict';

  /* ---- Minimal local toast (waiting room loads independently of shell.js) ---- */
  function toast(message) {
    let stack = document.querySelector('.toast-stack');
    if (!stack) {
      stack = document.createElement('div');
      stack.className = 'toast-stack';
      document.body.appendChild(stack);
    }
    const el = document.createElement('div');
    el.className = 'toast success';
    el.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color:var(--success)"><circle cx="12" cy="12" r="10"/><path d="M9 12l2 2 4-4"/></svg><span>${message}</span>`;
    stack.appendChild(el);
    setTimeout(() => el.remove(), 2400);
  }

  const ROOM = {
    code: '7F3K9P',
    maxPlayers: 4,
    players: [
      { name: 'Kamran_07', initials: 'K7', isHost: true, isYou: false, ready: true },
      { name: 'NərminQ', initials: 'NQ', isHost: false, isYou: false, ready: true },
      { name: 'Aysel Yusifova', initials: 'AY', isHost: false, isYou: true, ready: false },
    ],
  };

  const playerList = document.getElementById('playerList');
  const startGameBtn = document.getElementById('startGameBtn');
  const readyToggleBtn = document.getElementById('readyToggleBtn');

  function renderPlayers() {
    const rows = ROOM.players.map((p) => `
      <div class="player-row ${p.isYou ? 'is-you' : ''}">
        <span class="avatar">
          ${p.initials}
          ${p.isHost ? '<span class="host-crown"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M5 16L2 7l5 3 5-6 5 6 5-3-3 9z"/></svg></span>' : ''}
        </span>
        <span class="info">
          <span class="pname">${p.name} ${p.isYou ? '(Sən)' : ''}</span>
          <span class="ptag">${p.isHost ? 'Host' : 'Oyunçu'}</span>
        </span>
        <span class="ready-pill ${p.ready ? 'ready' : 'not-ready'}">${p.ready ? 'Hazırdır' : 'Gözləyir'}</span>
      </div>
    `).join('');

    const emptySlots = Array.from({ length: ROOM.maxPlayers - ROOM.players.length }).map(() =>
      `<div class="player-row empty-slot">Oyunçu gözlənilir…</div>`
    ).join('');

    playerList.innerHTML = rows + emptySlots;

    const allReady = ROOM.players.every((p) => p.ready) && ROOM.players.length >= 2;
    startGameBtn.disabled = !allReady;
    startGameBtn.title = allReady ? '' : 'Bütün oyunçular hazır olmalıdır';
  }

  renderPlayers();

  /* ---- Ready toggle (for "you") ---- */
  readyToggleBtn.addEventListener('click', () => {
    const you = ROOM.players.find((p) => p.isYou);
    you.ready = !you.ready;
    readyToggleBtn.textContent = you.ready ? 'Hazır deyiləm' : 'Hazıram';
    renderPlayers();
  });

  /* ---- Start game (host-only in a real app; demo allows it once all ready) ---- */
  startGameBtn.addEventListener('click', () => {
    if (startGameBtn.disabled) return;
    toast('Oyun başlayır…');
    setTimeout(() => { window.location.href = 'game.html'; }, 700);
  });

  /* ---- Room code copy ---- */
  document.getElementById('copyCodeBtn').addEventListener('click', () => {
    const code = document.getElementById('roomCode').textContent;
    navigator.clipboard?.writeText(code).then(() => toast('Otaq kodu kopyalandı')).catch(() => {
      toast('Otaq kodu: ' + code);
    });
  });

  /* ---- Leave room ---- */
  document.getElementById('leaveRoomBtn').addEventListener('click', () => {
    if (confirm('Otaqdan çıxmaq istədiyinizə əminsiniz?')) {
      window.location.href = 'lobby.html';
    }
  });

  /* ------------------------------------------------------------------
     Chat
     ------------------------------------------------------------------ */
  const chatMessages = document.getElementById('chatMessages');
  const chatInput = document.getElementById('chatInput');
  const sendChatBtn = document.getElementById('sendChatBtn');

  const SEED_MESSAGES = [
    { system: true, text: 'Kamran_07 otağı yaratdı.' },
    { author: 'NərminQ', initials: 'NQ', text: 'Salam, hazıram 👋' },
    { system: true, text: 'NərminQ hazır statusunu dəyişdi: Hazırdır' },
  ];

  function appendMessage({ system, author, initials, text }) {
    const el = document.createElement('div');
    if (system) {
      el.className = 'chat-msg system-msg';
      el.innerHTML = `<span class="bubble">${text}</span>`;
    } else {
      el.className = 'chat-msg';
      el.innerHTML = `<span class="avatar">${initials}</span><span class="bubble"><span class="author">${author}</span>${text}</span>`;
    }
    chatMessages.appendChild(el);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  SEED_MESSAGES.forEach(appendMessage);

  function sendMessage() {
    const text = chatInput.value.trim();
    if (!text) return;
    appendMessage({ author: 'Sən', initials: 'AY', text });
    chatInput.value = '';
  }

  sendChatBtn.addEventListener('click', sendMessage);
  chatInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') sendMessage();
  });
})();
