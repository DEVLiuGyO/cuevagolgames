// ============================================================
//  LaCuevaDelGol — utilidades compartidas
// ============================================================

const AVATARS = ['⚽', '🥅', '🏆', '🧤', '🐐', '🦁', '🎩', '🔥', '💎', '🚀', '👑', '🥇'];

function getToken() {
  let t = localStorage.getItem('lcdg_token');
  if (!t) {
    t = 't_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
    localStorage.setItem('lcdg_token', t);
  }
  return t;
}

function renderAvatarGrid(containerId, initial) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = '';
  AVATARS.forEach((a) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'avatar-option' + (a === initial ? ' selected' : '');
    btn.textContent = a;
    btn.dataset.avatar = a;
    btn.addEventListener('click', () => {
      container.querySelectorAll('.avatar-option').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
    });
    container.appendChild(btn);
  });
}

function selectedAvatar(containerId) {
  const el = document.querySelector('#' + containerId + ' .avatar-option.selected');
  return el ? el.dataset.avatar : AVATARS[0];
}

function toast(message, ms) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = message;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), ms || 2800);
}

function storeSession(data) {
  sessionStorage.setItem('lcdg_session', JSON.stringify(data));
}

function loadSession() {
  try { return JSON.parse(sessionStorage.getItem('lcdg_session')); }
  catch (e) { return null; }
}
