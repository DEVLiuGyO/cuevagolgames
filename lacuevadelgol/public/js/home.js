// ============================================================
//  LaCuevaDelGol — pantalla de inicio
// ============================================================

const socket = io();

renderAvatarGrid('create-avatars', '⚽');
renderAvatarGrid('join-avatars', '🥅');

function goToGame(code, name, avatar, isHost) {
  storeSession({ code, name, avatar, isHost });
  location.href = '/game.html';
}

document.getElementById('create-btn').addEventListener('click', () => {
  const name = document.getElementById('create-name').value.trim();
  if (!name) return toast('Poné un apodo para crear la sala. ⚽');

  const settings = {
    difficulty: document.getElementById('create-difficulty').value,
    numRounds: parseInt(document.getElementById('create-rounds').value, 10),
    secondsPerQuestion: parseInt(document.getElementById('create-seconds').value, 10),
    eventsEnabled: document.getElementById('create-events').checked,
    eventEvery: parseInt(document.getElementById('create-eventEvery').value, 10)
  };

  const btn = document.getElementById('create-btn');
  btn.disabled = true;

  socket.emit('createRoom', {
    name,
    avatar: selectedAvatar('create-avatars'),
    token: getToken(),
    settings
  }, (res) => {
    btn.disabled = false;
    if (!res || !res.ok) return toast(res && res.error ? res.error : 'No se pudo crear la sala.');
    goToGame(res.code, name, selectedAvatar('create-avatars'), true);
  });
});

document.getElementById('join-btn').addEventListener('click', () => {
  const code = document.getElementById('join-code').value.trim().toUpperCase();
  const name = document.getElementById('join-name').value.trim();
  if (!code) return toast('Ingresá el código de la sala.');
  if (!name) return toast('Poné tu apodo para entrar.');

  const btn = document.getElementById('join-btn');
  btn.disabled = true;

  socket.emit('joinRoom', {
    code,
    name,
    avatar: selectedAvatar('join-avatars'),
    token: getToken()
  }, (res) => {
    btn.disabled = false;
    if (!res || !res.ok) return toast(res && res.error ? res.error : 'No se pudo unir a la sala.');
    goToGame(res.code, name, selectedAvatar('join-avatars'), !!res.isHost);
  });
});

// Enter en el campo de código dispara "unirse"
document.getElementById('join-code').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') document.getElementById('join-btn').click();
});
