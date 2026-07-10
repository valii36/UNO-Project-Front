/**
 * UNO Arena — Dashboard Page
 * Renders the recent-games list (with loading / empty / error states)
 * and wires the Quick Play / Create Room shortcuts.
 */

(function () {
  'use strict';

  const recentGamesList = document.getElementById('recentGamesList');

  const MOCK_GAMES = [
    { mode: 'Klassik · 4 oyunçu', result: 'win', score: '+24', time: '12 dəq əvvəl' },
    { mode: 'Sürətli · 2 oyunçu', result: 'loss', score: '-8', time: '1 saat əvvəl' },
    { mode: 'Komanda · 6 oyunçu', result: 'win', score: '+31', time: 'Dünən, 21:40' },
    { mode: 'Klassik · 3 oyunçu', result: 'win', score: '+15', time: 'Dünən, 19:02' },
  ];

  function renderLoading() {
    recentGamesList.innerHTML = `
      <div style="display:flex; flex-direction:column; gap:10px;">
        ${Array.from({ length: 4 }).map(() => `
          <div style="display:flex; align-items:center; gap:14px;">
            <div class="skeleton" style="width:38px;height:38px;border-radius:50%;"></div>
            <div style="flex:1;">
              <div class="skeleton" style="height:13px;width:60%;margin-bottom:6px;border-radius:4px;"></div>
              <div class="skeleton" style="height:10px;width:35%;border-radius:4px;"></div>
            </div>
          </div>
        `).join('')}
      </div>`;
  }

  function renderEmpty() {
    recentGamesList.innerHTML = `
      <div class="state-block">
        <div class="state-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M9 9h6v6H9z"/></svg>
        </div>
        <h3>Hələ oyun yoxdur</h3>
        <p>İlk oyununu başlat və statistikan burada görünsün.</p>
        <button class="btn btn-primary" id="emptyQuickPlayBtn">Tez oyna</button>
      </div>`;
    document.getElementById('emptyQuickPlayBtn')?.addEventListener('click', () => {
      window.unoToast('Açıq otaq axtarılır…', 'info');
    });
  }

  function renderError() {
    recentGamesList.innerHTML = `
      <div class="state-block is-error">
        <div class="state-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="13"/><line x1="12" y1="16" x2="12" y2="16.01"/></svg>
        </div>
        <h3>Yüklənmədi</h3>
        <p>Son oyunlar əldə edilərkən xəta baş verdi.</p>
        <button class="btn btn-ghost" id="retryGamesBtn">Yenidən cəhd et</button>
      </div>`;
    document.getElementById('retryGamesBtn')?.addEventListener('click', loadRecentGames);
  }

  function renderGames(games) {
    if (!games.length) return renderEmpty();
    recentGamesList.innerHTML = games.map((g) => `
      <div class="game-row">
        <span class="result-chip ${g.result}">${g.result === 'win' ? 'W' : 'L'}</span>
        <div class="game-meta">
          <div class="mode">${g.mode}</div>
          <div class="time">${g.time}</div>
        </div>
        <span class="game-score" style="color:${g.result === 'win' ? 'var(--success)' : 'var(--error)'}">${g.score} RP</span>
      </div>
    `).join('');
  }

  function loadRecentGames() {
    renderLoading();
    // Simulated network fetch — swap for a real API call later.
    setTimeout(() => {
      renderGames(MOCK_GAMES);
    }, 900);
  }

  loadRecentGames();

  /* ---- Quick actions ---- */
  document.getElementById('quickPlayCard')?.addEventListener('click', () => {
    window.unoToast('Açıq otaq axtarılır…', 'info');
    setTimeout(() => { window.location.href = 'lobby.html'; }, 700);
  });

  document.getElementById('createRoomCard')?.addEventListener('click', () => {
    window.location.href = 'lobby.html#create-room';
  });
})();
