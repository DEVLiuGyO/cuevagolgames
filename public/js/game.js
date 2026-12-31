// ============================================================
//  LaCuevaDelGol — lógica del cliente (sala de juego)
// ============================================================

const $ = (id) => document.getElementById(id);

const session = loadSession();
if (!session || !session.code) {
  location.href = '/';
}

const socket = io();
let myId = null;
let currentRound = -1;
let lastState = null;
let myAnswered = false;
let myBet = false;
let timerTotal = 30;
let timerLeft = 30;
let timerInterval = null;

// ---- Audio ligero (opcional, sin dependencias) ----
let audioCtx = null;
function tone(freq, dur, type, vol, when) {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const t = audioCtx.currentTime + (when || 0);
    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    o.type = type || 'sine';
    o.frequency.value = freq;
    g.gain.setValueAtTime(vol || 0.12, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(audioCtx.destination);
    o.start(t);
    o.stop(t + dur);
  } catch (e) { /* sin sonido si no se puede */ }
}

function beepReveal() { tone(660, 0.18, 'triangle'); tone(880, 0.22, 'triangle', 0.1, 0.12); }
function beepWin() { tone(523, 0.16, 'triangle'); tone(659, 0.16, 'triangle', 0.12, 0.15); tone(784, 0.3, 'triangle', 0.13, 0.3); }

function confetti(count) {
  const colors = ['#ffc93c', '#12a04a', '#e0343c', '#2563eb', '#ffffff', '#ff8c00'];
  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.className = 'confetti';
    el.style.left = Math.random() * 100 + 'vw';
    el.style.background = colors[Math.floor(Math.random() * colors.length)];
    el.style.animationDelay = (Math.random() * 0.5) + 's';
    el.style.animationDuration = (2.2 + Math.random() * 1.8) + 's';
    el.style.transform = 'rotate(' + (Math.random() * 360) + 'deg)';
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 5000);
  }
}

function showView(id, show) {
  $(id).classList.toggle('hidden', !show);
}

// ---- Conexión ----
socket.emit('joinRoom', {
  code: session.code,
  name: session.name,
  avatar: session.avatar,
  token: getToken()
}, (res) => {
  if (!res || !res.ok) {
    toast(res && res.error ? res.error : 'No se pudo entrar a la sala.');
    setTimeout(() => { location.href = '/'; }, 1800);
    return;
  }
  myId = res.playerId;
});

socket.on('roomState', (state) => render(state));

socket.on('error', (d) => toast(d && d.message ? d.message : 'Error'));

socket.on('kicked', () => {
  toast('Te echaron de la sala. 👋');
  setTimeout(() => { location.href = '/'; }, 1600);
});

// ---- Render principal ----
function render(state) {
  renderScoreboard(state);
  const s = state.state;

  // transiciones (sonidos y confeti)
  if (s === 'reveal' && lastState === 'playing') {
    beepReveal();
    if (state.results && state.results.sorted && state.results.sorted.some(e => e.exact)) confetti(70);
  }
  if (s === 'finished' && lastState === 'reveal') {
    beepWin();
    confetti(160);
  }
  lastState = s;

  // temporizador
  if (s === 'playing') {
    if (state.round !== currentRound) startTimer(state);
  } else {
    stopTimer();
  }

  showView('view-lobby', s === 'lobby');
  showView('view-playing', s === 'playing');
  showView('view-reveal', s === 'reveal');
  showView('view-finished', s === 'finished');

  if (s === 'lobby') renderLobby(state);
  if (s === 'playing') renderPlaying(state);
  if (s === 'reveal') renderReveal(state);
  if (s === 'finished') renderFinished(state);
}

function me(state) { return state.players.find(p => p.id === myId); }

// ---- Temporizador ----
function startTimer(state) {
  currentRound = state.round;
  myAnswered = false;
  myBet = false;
  timerTotal = state.timeTotal || 30;
  timerLeft = state.timeLeft != null ? state.timeLeft : timerTotal;

  $('answer-input').value = '';
  $('answer-input').disabled = false;
  $('answer-btn').disabled = false;
  $('answer-area').classList.remove('hidden');
  $('answered-msg').classList.add('hidden');
  $('bet-btn').classList.remove('active');
  $('bet-btn').classList.add('hidden');

  stopTimer();
  updateTimerUI();
  timerInterval = setInterval(() => {
    timerLeft = Math.max(0, timerLeft - 1);
    updateTimerUI();
    if (timerLeft <= 0) stopTimer();
  }, 1000);

  setTimeout(() => { try { $('answer-input').focus(); } catch (e) {} }, 60);
}

function updateTimerUI() {
  const pct = timerTotal > 0 ? Math.max(0, (timerLeft / timerTotal) * 100) : 0;
  const fill = $('timer-fill');
  fill.style.width = pct + '%';
  fill.classList.toggle('low', timerLeft <= 10);
  fill.classList.toggle('critical', timerLeft <= 5);
  $('timer-num').textContent = timerLeft;
}

function stopTimer() {
  if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
}

// ---- Marcador ----
function renderScoreboard(state) {
  const tbody = $('scoreboard');
  const sorted = [...state.players].sort((a, b) => b.score - a.score);
  const m = me(state);
  const playing = state.state === 'playing';

  tbody.innerHTML = sorted.map((p, i) => {
    const isMe = p.id === myId;
    const checked = playing && state.answeredIds.includes(p.id) ? ' <span style="color:#12a04a;">✔</span>' : '';
    const off = p.connected ? '' : ' <span style="opacity:.6;">· desconectado</span>';
    const host = p.isHost ? ' 👑' : '';
    const medal = ['🥇', '🥈', '🥉', '4️⃣'][i];
    return `<tr class="${isMe ? 'me' : ''} ${i === 0 ? 'leader' : ''}">
      <td class="rank">${medal}</td>
      <td><span class="avatar-badge">${p.avatar}</span>${escapeHtml(p.name)}${host}${isMe ? ' <span style="color:#2563eb;">(vos)</span>' : ''}${checked}${off}</td>
      <td class="pts">${p.score}</td>
    </tr>`;
  }).join('');
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// ---- Lobby ----
function renderLobby(state) {
  $('lobby-code').textContent = state.code;
  $('code-chip').textContent = 'SALA ' + state.code;
  $('lobby-count').textContent = state.connectedCount;

  const s = state.settings;
  $('lobby-settings').innerHTML = `
    <div class="btn-row" style="gap:8px;">
      <span class="state-chip">${escapeHtml(state.difficultyLabel)}</span>
      <span class="state-chip">📌 ${s.numRounds} rondas</span>
      <span class="state-chip">⏱️ ${s.secondsPerQuestion}s</span>
      <span class="state-chip">${s.eventsEnabled ? '⚡ Eventos cada ' + s.eventEvery : '🚫 Sin eventos'}</span>
    </div>`;

  const m = me(state);
  const amIHost = !!(m && m.isHost);

  // jugadores + huecos vacíos
  const total = 4;
  let html = '';
  for (let i = 0; i < total; i++) {
    const p = state.players[i];
    if (!p) {
      html += `<div class="player-card" style="border-style:dashed; opacity:.5;">
        <div class="p-avatar">❔</div><div class="p-name">Esperando…</div></div>`;
    } else {
      const isMe = p.id === myId;
      const kick = (amIHost && !isMe) ? `<button class="btn btn-red btn-sm mt-12" data-kick="${p.id}">✖ Sacar</button>` : '';
      html += `<div class="player-card ${isMe ? 'you' : ''} ${p.connected ? '' : 'offline'}">
        ${p.isHost ? '<div class="crown">👑</div>' : ''}
        <div class="p-avatar">${p.avatar}</div>
        <div class="p-name">${escapeHtml(p.name)}</div>
        <div class="p-tag">${isMe ? 'Vos' : (p.connected ? 'Listo ✓' : 'Desconectado')}</div>
        ${kick}
      </div>`;
    }
  }
  $('lobby-players').innerHTML = html;

  $('lobby-players').querySelectorAll('[data-kick]').forEach(b => {
    b.onclick = () => socket.emit('kick', { playerId: b.dataset.kick });
  });

  const startBtn = $('start-btn');
  const hint = $('start-hint');
  if (amIHost) {
    startBtn.classList.remove('hidden');
    const canStart = state.connectedCount >= 2;
    startBtn.disabled = !canStart;
    hint.textContent = canStart ? '¡Cuando estén todos, arrancá!' : 'Se necesitan al menos 2 jugadores.';
  } else {
    startBtn.classList.add('hidden');
    hint.textContent = 'Esperando a que el anfitrión comience…';
  }
}

$('copy-btn').addEventListener('click', () => {
  const code = $('lobby-code').textContent;
  const url = location.origin + '/';
  const text = `⚽ ¡Jugá conmigo a LaCuevaDelGol!\nEntrá a ${url} y usá el código: ${code}`;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => toast('¡Código copiado! Pegalo en el chat. 📋'))
      .catch(() => toast('Código: ' + code));
  } else {
    toast('Código: ' + code);
  }
});

$('start-btn').addEventListener('click', () => socket.emit('startGame'));

// ---- Jugando ----
function renderPlaying(state) {
  $('q-round').textContent = state.round;
  $('q-total').textContent = state.totalRounds;
  $('q-text').textContent = state.question || '';
  $('q-answered-chip').textContent = `${state.answeredCount}/${state.connectedCount} respondieron`;

  const hintEl = $('q-hint');
  if (state.hint) { hintEl.textContent = '💡 ' + state.hint; hintEl.classList.remove('hidden'); }
  else { hintEl.classList.add('hidden'); }

  const ev = $('q-event');
  if (state.event) {
    ev.innerHTML = `<div><span class="eb-name">${escapeHtml(state.event.name)}</span></div><div>${escapeHtml(state.event.desc)}</div>`;
    ev.classList.remove('hidden');
  } else {
    ev.classList.add('hidden');
  }

  // apuesta
  const betBtn = $('bet-btn');
  if (state.event && state.event.allowBet && !myAnswered) {
    betBtn.classList.remove('hidden');
    betBtn.textContent = myBet ? '🎰 ¡Apuesta activada! (tocá para cancelar)' : '🎰 Apostar doble (Todo o Nada)';
    betBtn.classList.toggle('active', myBet);
  } else {
    betBtn.classList.add('hidden');
  }
}

$('bet-btn').addEventListener('click', () => {
  myBet = !myBet;
  socket.emit('toggleBet', { bet: myBet });
});

function submitAnswer() {
  const input = $('answer-input');
  const val = input.value.trim();
  if (val === '' || isNaN(Number(val)) || Number(val) < 0) {
    toast('Ingresá un número válido. 🔢');
    input.classList.add('shake');
    setTimeout(() => input.classList.remove('shake'), 350);
    return;
  }
  socket.emit('submitAnswer', { value: Number(val) });
  myAnswered = true;
  input.disabled = true;
  $('answer-btn').disabled = true;
  $('answer-area').classList.add('hidden');
  $('bet-btn').classList.add('hidden');
  $('answered-msg').classList.remove('hidden');
}

$('answer-btn').addEventListener('click', submitAnswer);
$('answer-input').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') submitAnswer();
});

// ---- Resultado ----
function renderReveal(state) {
  const r = state.results;
  $('r-round').textContent = state.round;
  if (!r) return;

  $('r-answer').textContent = r.correct;

  const bets = {};
  state.players.forEach(p => { if (p.bet) bets[p.id] = true; });

  const minErrorEntry = r.sorted.find(e => !e.exact);
  const minError = minErrorEntry ? minErrorEntry.error : Infinity;

  $('r-rows').innerHTML = r.sorted.map(e => {
    const isExact = e.exact;
    const isWinner = !isExact && e.error === minError && e.points > 0;
    const nearMiss = !isExact && e.points === 0 && e.error <= r.correct * 0.05;

    let msg, cls = 'result-row';
    if (isExact) { msg = '🎯 ¡GOLAZO! Acertó exacto'; cls += ' exact'; }
    else if (isWinner) { msg = '🏆 ¡Gol! Fue el más cercano'; cls += ' winner'; }
    else if (e.points < 0) { msg = '😬 Apostó y falló'; }
    else if (nearMiss) { msg = '🥅 ¡Pegó en el palo! (sin puntos)'; }
    else { msg = '😅 Lejos'; }

    const pts = e.points;
    const ptsHtml = pts > 0 ? `<span class="rr-pts">+${pts}</span>`
      : pts < 0 ? `<span class="rr-pts neg">${pts}</span>`
        : `<span class="rr-pts" style="color:#9aa7a0;">0</span>`;

    return `<div class="${cls}">
      <div class="rr-avatar">${e.avatar}</div>
      <div class="rr-main">
        <div class="rr-name">${escapeHtml(e.name)}${bets[e.playerId] ? ' 🎰' : ''}</div>
        <div class="rr-msg">${msg}</div>
      </div>
      <div class="rr-guess">${e.guess} <span style="font-size:.8rem;color:#5c6f63;">(±${e.error})</span></div>
      ${ptsHtml}
    </div>`;
  }).join('');

  const m = me(state);
  const amIHost = !!(m && m.isHost);
  $('next-btn').classList.toggle('hidden', !amIHost);
  $('waiting-next').classList.toggle('hidden', amIHost);
  $('next-btn').textContent = state.round >= state.totalRounds ? '🏆 Ver resultados' : '➡️ Siguiente ronda';
}

$('next-btn').addEventListener('click', () => socket.emit('nextRound'));

// ---- Final ----
function renderFinished(state) {
  const sorted = [...state.players].sort((a, b) => b.score - a.score);
  const top = sorted[0];

  if (top) {
    $('champion').innerHTML = `
      <div style="font-size:3rem; line-height:1;">👑</div>
      <div style="font-family:'Russo One',sans-serif; font-size:1.6rem; color:var(--green-2);">${escapeHtml(top.name)}</div>
      <div class="muted">${top.score} puntos · ¡CAMPEÓN DE LA CUEVA! 🏆</div>`;
  }

  const medals = ['🥇', '🥈', '🥉'];
  $('podium').innerHTML = sorted.slice(0, 3).map((p, i) => `
    <div class="spot spot-${i + 1}">
      <div class="medal">${medals[i]}</div>
      <div class="p-block">
        <div class="p-avatar">${p.avatar}</div>
        <div class="p-name">${escapeHtml(p.name)}</div>
        <div class="p-score">${p.score} pts</div>
      </div>
    </div>`).join('');

  const m = me(state);
  const amIHost = !!(m && m.isHost);
  $('again-btn').classList.toggle('hidden', !amIHost);
  $('waiting-again').classList.toggle('hidden', amIHost);
}

$('again-btn').addEventListener('click', () => socket.emit('playAgain'));

// ---- Salir ----
$('leave-btn').addEventListener('click', () => {
  socket.emit('leave');
  location.href = '/';
});
