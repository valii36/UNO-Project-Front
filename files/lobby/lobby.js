/**
 * UNO Arena — Lobby Page
 * Renders public room cards (with loading / empty / error states),
 * handles search + filter chips, and powers the Create Room modal.
 */

(function () {
  'use strict';

  const roomGridContainer = document.getElementById('roomGridContainer');
  const roomSearch = document.getElementById('roomSearch');
  const filterChips = document.querySelectorAll('.filter-chip');

  const MOCK_ROOMS = [
    { name: 'Cümə gecəsi UNO', host: 'Kamran_07', players: 3, max: 4, status: 'waiting', mode: 'Klassik', ping: 24, private: false },
    { name: 'Pro liqa otağı', host: 'NərminQ', players: 4, max: 4, status: 'full', mode: 'Sürətli', ping: 41, private: false },
    { name: 'Rahat oyun', host: 'Tural.exe', players: 2, max: 6, status: 'waiting', mode: 'Komanda', ping: 18, private: true },
    { name: 'Reytinq döyüşü', host: 'LeylaPlay', players: 5, max: 6, status: 'playing', mode: 'Klassik', ping: 67, private: false },
    { name: 'Speed Run', host: 'ElvinX', players: 2, max: 2, status: 'playing', mode: 'Sürətli', ping: 33, private: false },
    { name: 'Yeni başlayanlar', host: 'SamiraB', players: 1, max: 4, status: 'waiting', mode: 'Klassik', ping: 22, private: false },
  ];

  let currentFilter = 'all';
  let currentQuery = '';

  function pingClass(ping) {
    if (ping <= 30) return '';
    if (ping <= 55) return 'medium';
    return 'high';
  }

  function statusLabel(status) {
    return { waiting: 'Gözləyir', playing: 'Oyunda', full: 'Dolu' }[status] || status;
  }

  function renderRoomCard(room) {
    const avatars = Array.from({ length: room.max }).map((_, i) => {
      if (i < room.players) {
        return `<div class="mini-avatar">${String.fromCharCode(65 + i)}${String.fromCharCode(70 + i)}</div>`;
      }
      return `<div class="mini-avatar empty">+</div>`;
    }).join('');

    const joinDisabled = room.status === 'full' ? 'disabled style="opacity:.5;cursor:not-allowed;"' : '';
    const joinLabel = room.status === 'full' ? 'Dolu' : (room.private ? 'Şifrə ilə qoşul' : 'Qoşul');

    return `
      <div class="room-card" data-name="${room.name.toLowerCase()}" data-host="${room.host.toLowerCase()}">
        <div class="room-card-top">
          <div>
            <h4>
              ${room.name}
              ${room.private ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>' : ''}
            </h4>
            <div class="room-host">Host: ${room.host}</div>
          </div>
          <span class="status-pill ${room.status}">${statusLabel(room.status)}</span>
        </div>

        <div class="room-meta-row">
          <span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="7" r="4"/><path d="M2 21c0-4 3-6 7-6s7 2 7 6"/></svg>
            ${room.players}/${room.max}
          </span>
          <span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="3"/></svg>
            ${room.mode}
          </span>
          <span class="ping-tag ${pingClass(room.ping)}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12h4l3-9 4 18 3-9h6"/></svg>
            ${room.ping}ms
          </span>
        </div>

        <div class="player-avatars">${avatars}</div>

        <div class="room-card-footer">
          <button class="btn btn-primary join-room-btn" ${joinDisabled} data-room="${room.name}">${joinLabel}</button>
        </div>
      </div>`;
  }

  function renderLoading() {
    roomGridContainer.innerHTML = `
      <div class="room-grid">
        ${Array.from({ length: 6 }).map(() => `
          <div class="room-card">
            <div class="skeleton" style="height:18px;width:65%;margin-bottom:10px;border-radius:4px;"></div>
            <div class="skeleton" style="height:12px;width:40%;margin-bottom:18px;border-radius:4px;"></div>
            <div class="skeleton" style="height:36px;width:100%;border-radius:10px;"></div>
          </div>
        `).join('')}
      </div>`;
  }

  function renderEmpty() {
    roomGridContainer.innerHTML = `
      <div class="state-block">
        <div class="state-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        </div>
        <h3>Nəticə tapılmadı</h3>
        <p>Axtarışına və ya filterinə uyğun otaq yoxdur. Başqa açar söz sınamağa çalış.</p>
        <button class="btn btn-ghost" id="clearFiltersBtn">Filterləri sıfırla</button>
      </div>`;
    document.getElementById('clearFiltersBtn')?.addEventListener('click', () => {
      currentQuery = '';
      currentFilter = 'all';
      roomSearch.value = '';
      filterChips.forEach((c) => c.classList.toggle('active', c.dataset.filter === 'all'));
      renderRooms();
    });
  }

  function renderError() {
    roomGridContainer.innerHTML = `
      <div class="state-block is-error">
        <div class="state-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="13"/><line x1="12" y1="16" x2="12" y2="16.01"/></svg>
        </div>
        <h3>Otaqlar yüklənmədi</h3>
        <p>Lobbi siyahısı əldə edilərkən şəbəkə xətası baş verdi.</p>
        <button class="btn btn-ghost" id="retryRoomsBtn">Yenidən cəhd et</button>
      </div>`;
    document.getElementById('retryRoomsBtn')?.addEventListener('click', loadRooms);
  }

  function renderRooms() {
    let rooms = MOCK_ROOMS;

    if (currentFilter === 'waiting' || currentFilter === 'playing') {
      rooms = rooms.filter((r) => r.status === currentFilter);
    } else if (currentFilter === 'classic') {
      rooms = rooms.filter((r) => r.mode === 'Klassik');
    } else if (currentFilter === 'speed') {
      rooms = rooms.filter((r) => r.mode === 'Sürətli');
    }

    if (currentQuery) {
      rooms = rooms.filter((r) =>
        r.name.toLowerCase().includes(currentQuery) || r.host.toLowerCase().includes(currentQuery)
      );
    }

    if (!rooms.length) return renderEmpty();

    roomGridContainer.innerHTML = `<div class="room-grid">${rooms.map(renderRoomCard).join('')}</div>`;

    document.querySelectorAll('.join-room-btn:not([disabled])').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.unoToast(`"${btn.dataset.room}" otağına qoşulursan…`, 'info');
        setTimeout(() => { window.location.href = 'waiting-room.html'; }, 600);
      });
    });
  }

  function loadRooms() {
    renderLoading();
    setTimeout(renderRooms, 800);
  }

  loadRooms();

  /* ---- Search ---- */
  let searchDebounce;
  roomSearch.addEventListener('input', () => {
    clearTimeout(searchDebounce);
    searchDebounce = setTimeout(() => {
      currentQuery = roomSearch.value.trim().toLowerCase();
      renderRooms();
    }, 250);
  });

  /* ---- Filter chips ---- */
  filterChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      filterChips.forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      currentFilter = chip.dataset.filter;
      renderRooms();
    });
  });

  /* ------------------------------------------------------------------
     Create Room modal logic
     ------------------------------------------------------------------ */
  const maxPlayersValue = document.getElementById('maxPlayersValue');
  const decreaseBtn = document.getElementById('decreasePlayers');
  const increaseBtn = document.getElementById('increasePlayers');
  const roomTypeSegmented = document.getElementById('roomTypeSegmented');
  const passwordFieldWrap = document.getElementById('passwordFieldWrap');
  const createRoomForm = document.getElementById('createRoomForm');

  let maxPlayers = 4;
  const MIN_PLAYERS = 2;
  const MAX_PLAYERS = 8;

  decreaseBtn.addEventListener('click', () => {
    maxPlayers = Math.max(MIN_PLAYERS, maxPlayers - 1);
    maxPlayersValue.textContent = maxPlayers;
  });
  increaseBtn.addEventListener('click', () => {
    maxPlayers = Math.min(MAX_PLAYERS, maxPlayers + 1);
    maxPlayersValue.textContent = maxPlayers;
  });

  let roomType = 'public';
  roomTypeSegmented.querySelectorAll('button').forEach((btn) => {
    btn.addEventListener('click', () => {
      roomTypeSegmented.querySelectorAll('button').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      roomType = btn.dataset.type;
      passwordFieldWrap.classList.toggle('open', roomType === 'private');
    });
  });

  createRoomForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('roomName').value.trim();
    if (!name) return;

    document.getElementById('createRoomModal').classList.remove('show');
    window.unoToast(`"${name}" otağı yaradıldı`, 'success');
    setTimeout(() => { window.location.href = 'waiting-room.html'; }, 700);
  });

  // Auto-open the modal if navigated here with #create-room (e.g. from dashboard)
  if (window.location.hash === '#create-room') {
    document.getElementById('createRoomModal').classList.add('show');
  }
})();
