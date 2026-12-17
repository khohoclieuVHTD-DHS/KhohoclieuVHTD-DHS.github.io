/**
 * Trò chơi học tập (Kahoot, Quizizz, Wordwall, Quizlet...). Dữ liệu: Store collection "games".
 */
class GamesManager {
  constructor() {
    this.games = [];
    this.platform = 'all';
  }

  renderGamesView() {
    const container = document.getElementById('app-content-body');
    if (!container) return;
    const pill = (p, label) => `<button class="btn btn-outline ${this.platform === p ? 'active-toggle' : ''}" onclick="gamesManager.filterPlatform('${p}')">${label}</button>`;
    container.innerHTML = `
      <div class="animated-fade-in" style="max-width: 1050px; margin: 0 auto;">
        ${app.pageHeader('fa-gamepad', 'Trò Chơi Học Tập & Khởi Động', 'Liên kết Kahoot, Quizizz, Wordwall, Quizlet cho tiết học sôi nổi.', 'games', 'Thêm trò chơi')}
        <div style="display:flex; gap:10px; margin-bottom:24px; flex-wrap:wrap;">
          ${pill('all', 'Tất cả nền tảng')}
          ${pill('kahoot', '<i class="fa-solid fa-bolt" style="color:#46178F"></i> Kahoot!')}
          ${pill('quizizz', '<i class="fa-solid fa-circle-question" style="color:#8854D0"></i> Quizizz')}
          ${pill('wordwall', '<i class="fa-solid fa-compass" style="color:#20BF6B"></i> Wordwall')}
          ${pill('quizlet', '<i class="fa-solid fa-layer-group" style="color:#4257B2"></i> Quizlet')}
        </div>
        <div id="games-grid-container" class="games-grid">
          ${this.renderGamesGrid(this.platform === 'all' ? this.games : this.games.filter(g => g.platform === this.platform))}
        </div>
      </div>`;
  }

  renderGamesGrid(gamesList) {
    if (!gamesList || gamesList.length === 0) {
      return `<div style="grid-column:1/-1; text-align:center; padding:40px; color:var(--text-muted); background:var(--bg-card); border-radius:12px; border:1px solid var(--border-color);">Chưa có trò chơi nào thuộc nền tảng này.</div>`;
    }

    return gamesList.map(game => {
      let badgeBg = "#46178F";
      let icon = "fa-gamepad";

      if (game.platform === 'kahoot') { badgeBg = "#46178F"; icon = "fa-bolt"; }
      else if (game.platform === 'quizizz') { badgeBg = "#8854D0"; icon = "fa-circle-question"; }
      else if (game.platform === 'wordwall') { badgeBg = "#20BF6B"; icon = "fa-compass"; }
      else if (game.platform === 'quizlet') { badgeBg = "#4257B2"; icon = "fa-layer-group"; }

      return `
        <div class="game-card animated-fade-in ed-item">
          ${Editor.tools('games', game.id)}
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <span class="game-platform-badge" style="background:${badgeBg}; color:#FFF;">
              <i class="fa-solid ${icon}"></i> ${esc(game.platformName || String(game.platform || '').toUpperCase())}
            </span>
            ${game.gamePin ? `<span class="game-pin-badge"><i class="fa-solid fa-key"></i> PIN: <strong>${esc(game.gamePin)}</strong></span>` : ''}
          </div>

          <h3 style="font-family:var(--font-heading); font-size:1.2rem; color:var(--text-main); margin-bottom:6px;">${esc(game.title)}</h3>
          <p style="font-size:0.82rem; color:var(--primary); font-weight:600; margin-bottom:10px;">Gắn với bài: ${esc(game.workTitle || 'Chung')}</p>
          <p style="font-size:0.88rem; color:var(--text-muted); margin-bottom:20px; display:-webkit-box; -webkit-line-clamp:3; -webkit-box-orient:vertical; overflow:hidden;">${esc(game.description)}</p>

          <div style="display:flex; gap:8px; margin-top:auto;">
            <a href="${esc(game.url)}" target="_blank" class="btn btn-accent" style="flex:1; justify-content:center; text-decoration:none;">
              <i class="fa-solid fa-play"></i> VÀO CHƠI NGAY
            </a>
            ${game.gamePin ? `
              <button class="btn btn-outline" style="padding:8px 12px;" title="Sao chép mã PIN" onclick="navigator.clipboard.writeText(this.dataset.pin); Editor.toast('Đã sao chép mã PIN ' + this.dataset.pin);" data-pin="${esc(game.gamePin)}">
                <i class="fa-solid fa-copy"></i>
              </button>
            ` : ''}
          </div>
        </div>
      `;
    }).join('');
  }

  filterPlatform(platform) { this.platform = platform; this.renderGamesView(); }
}

const gamesManager = new GamesManager();
