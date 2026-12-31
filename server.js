// ============================================================
//  LaCuevaDelGol — Servidor
//  Express + Socket.IO. Lógica de salas, turnos y puntuación.
// ============================================================

const path = require('path');
const http = require('http');
const express = require('express');
const { Server } = require('socket.io');
const { QUESTIONS, DIFFICULTIES } = require('./questions');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

// ------------------------------------------------------------
//  Configuración y eventos
// ------------------------------------------------------------

const MAX_PLAYERS = 4;

// Eventos especiales (se activan cada N rondas)
const EVENTS = [
  { id: 'relampago', name: '⚡ Ronda Relámpago', desc: 'Solo 10 segundos. ¡Puntos dobles!', multiplier: 2, timeLimit: 10 },
  { id: 'tirolibre', name: '🎯 Tiro Libre', desc: 'Solo el exacto puntúa: +5. La cercanía no vale.', onlyExact: true, exactPoints: 5 },
  { id: 'todonada', name: '🎰 Todo o Nada', desc: 'Apostá: doblás tus puntos si ganás la ronda, o perdés 1 si apostás y fallás.', allowBet: true },
  { id: 'estelar', name: '🌟 Ronda Estelar', desc: '¡Puntos triples! La ronda que define todo.', multiplier: 3 },
  { id: 'generosa', name: '🎁 Ronda Generosa', desc: 'Todos los que respondan suman +1, además del exacto y el más cercano.', participationPoints: 1 },
  { id: 'remontada', name: '🐢 Remontada', desc: 'El que va último duplica sus puntos en esta ronda. ¡A remontar!', lastBoost: true }
];

const DEFAULT_SETTINGS = {
  difficulty: 'aficionado',
  numRounds: 10,
  secondsPerQuestion: 30,
  eventsEnabled: true,
  eventEvery: 3
};

function normalizeSettings(s) {
  const out = Object.assign({}, DEFAULT_SETTINGS, s || {});
  if (!QUESTIONS[out.difficulty]) out.difficulty = 'aficionado';
  out.numRounds = Math.min(30, Math.max(1, parseInt(out.numRounds, 10) || 10));
  out.secondsPerQuestion = Math.min(120, Math.max(10, parseInt(out.secondsPerQuestion, 10) || 30));
  out.eventsEnabled = !!out.eventsEnabled;
  out.eventEvery = Math.min(5, Math.max(2, parseInt(out.eventEvery, 10) || 3));
  return out;
}

// ------------------------------------------------------------
//  Salas
// ------------------------------------------------------------

const rooms = new Map(); // code -> room

const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function genCode() {
  let code;
  do {
    code = '';
    for (let i = 0; i < 4; i++) {
      code += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
    }
  } while (rooms.has(code));
  return code;
}

function createRoom(hostSocket, { name, avatar, token, settings }) {
  const code = genCode();
  const room = {
    code,
    hostToken: token,
    players: [],
    settings: normalizeSettings(settings),
    state: 'lobby',        // lobby | playing | reveal | finished
    round: 0,
    question: null,
    answers: {},           // playerId -> number
    bets: {},              // playerId -> boolean (evento Todo o Nada)
    event: null,
    usedQuestions: [],
    results: null,
    timer: null,
    endsAt: 0
  };
  room.players.push(makePlayer(hostSocket, name, avatar, token));
  rooms.set(code, room);
  return room;
}

function makePlayer(socket, name, avatar, token) {
  return {
    id: socket.id,
    token,
    name: String(name || 'Jugador').slice(0, 20),
    avatar: avatar || '⚽',
    score: 0,
    connected: true
  };
}

function findRoomBySocket(socketId) {
  for (const room of rooms.values()) {
    if (room.players.some(p => p.id === socketId)) return room;
  }
  return null;
}

function getPlayer(socket, room) {
  return room.players.find(p => p.id === socket.id);
}

function isHost(socket, room) {
  const p = getPlayer(socket, room);
  return !!(p && p.token === room.hostToken);
}

// ------------------------------------------------------------
//  Preguntas y eventos
// ------------------------------------------------------------

function pickQuestion(room) {
  const pool = QUESTIONS[room.settings.difficulty] || QUESTIONS.aficionado;
  let available = pool.filter((q, i) => !room.usedQuestions.includes(i));
  if (available.length === 0) {
    available = pool;
    room.usedQuestions = [];
  }
  const idx = Math.floor(Math.random() * available.length);
  const question = available[idx];
  room.usedQuestions.push(pool.indexOf(question));
  return question;
}

function pickEvent(room) {
  const cycle = Math.floor(room.round / room.settings.eventEvery); // 1,2,3...
  return EVENTS[(cycle - 1 + EVENTS.length) % EVENTS.length];
}

// ------------------------------------------------------------
//  Flujo del juego
// ------------------------------------------------------------

function startRound(room) {
  room.state = 'playing';
  room.answers = {};
  room.bets = {};
  room.results = null;
  room.question = pickQuestion(room);

  room.event = null;
  if (room.settings.eventsEnabled && room.round % room.settings.eventEvery === 0) {
    room.event = pickEvent(room);
  }

  const timeLimit = (room.event && room.event.timeLimit) ? room.event.timeLimit : room.settings.secondsPerQuestion;
  room.endsAt = Date.now() + timeLimit * 1000;
  room.timeTotal = timeLimit;

  clearTimeout(room.timer);
  room.timer = setTimeout(() => revealRound(room), timeLimit * 1000);

  broadcastRoom(room);
}

function revealRound(room) {
  if (room.state !== 'playing') return;
  clearTimeout(room.timer);
  room.state = 'reveal';
  room.results = computeRoundScores(room);
  broadcastRoom(room);
}

function advanceRound(room) {
  room.round += 1;
  if (room.round > room.settings.numRounds) {
    finishGame(room);
  } else {
    startRound(room);
  }
}

function finishGame(room) {
  clearTimeout(room.timer);
  room.state = 'finished';
  broadcastRoom(room);
}

function restartGame(room) {
  room.state = 'lobby';
  room.round = 0;
  room.question = null;
  room.answers = {};
  room.bets = {};
  room.event = null;
  room.usedQuestions = [];
  room.results = null;
  room.players.forEach(p => { p.score = 0; p.connected = true; });
  clearTimeout(room.timer);
  broadcastRoom(room);
}

// ------------------------------------------------------------
//  Puntuación (corazón del juego)
// ------------------------------------------------------------

function lastPlaceIds(room) {
  const min = Math.min(...room.players.map(p => p.score));
  return new Set(room.players.filter(p => p.score === min).map(p => p.id));
}

function computeRoundScores(room) {
  const correct = Number(room.question.answer);
  const ev = room.event;
  const mult = (ev && ev.multiplier) ? ev.multiplier : 1;
  const onlyExact = !!(ev && ev.onlyExact);
  const exactPoints = (ev && ev.exactPoints) ? ev.exactPoints : 3;
  const allowBet = !!(ev && ev.allowBet);
  const participation = (ev && ev.participationPoints) ? ev.participationPoints : 0;
  const lastBoost = !!(ev && ev.lastBoost);

  // Foto del puntaje previo (para la Remontada), antes de sumar nada
  const lastIds = lastBoost ? lastPlaceIds(room) : new Set();

  const entries = room.players
    .filter(p => p.connected)
    .map(p => ({ player: p, guess: room.answers[p.id] }))
    .filter(e => e.guess !== undefined && e.guess !== null && !isNaN(e.guess))
    .map(e => {
      const guess = Number(e.guess);
      return { player: e.player, guess, error: Math.abs(guess - correct) };
    });

  const exact = entries.filter(e => e.error === 0);
  const nonExact = entries.filter(e => e.error > 0);
  const minError = nonExact.length ? Math.min(...nonExact.map(e => e.error)) : Infinity;
  const closest = nonExact.filter(e => e.error === minError);

  const pointsGiven = {}; // playerId -> puntos (puede ser negativo por apuesta)

  // Exactos
  for (const e of exact) {
    let pts = exactPoints * mult;
    if (allowBet && room.bets[e.player.id]) pts *= 2;
    e.player.score += pts;
    pointsGiven[e.player.id] = (pointsGiven[e.player.id] || 0) + pts;
  }

  // Más cercanos (si el evento no exige exacto)
  if (!onlyExact) {
    for (const e of closest) {
      let pts = 1 * mult;
      if (allowBet && room.bets[e.player.id]) pts *= 2;
      e.player.score += pts;
      pointsGiven[e.player.id] = (pointsGiven[e.player.id] || 0) + pts;
    }
  }

  // Penalización por apuesta fallida (Todo o Nada)
  if (allowBet) {
    for (const p of room.players) {
      if (room.bets[p.id] && !pointsGiven[p.id]) {
        p.score -= 1;
        pointsGiven[p.id] = (pointsGiven[p.id] || 0) - 1;
      }
    }
  }

  // Ronda Generosa: todos los que respondieron suman el plus de participación
  if (participation) {
    for (const e of entries) {
      e.player.score += participation;
      pointsGiven[e.player.id] = (pointsGiven[e.player.id] || 0) + participation;
    }
  }

  // Remontada: el/los que estaban últimos duplican lo ganado en esta ronda
  if (lastBoost) {
    for (const id of lastIds) {
      const gained = pointsGiven[id] || 0;
      if (gained > 0) {
        const p = room.players.find(pp => pp.id === id);
        if (p) {
          p.score += gained;
          pointsGiven[id] += gained;
        }
      }
    }
  }

  // Resultado ordenado por cercanía para mostrar
  const sorted = entries
    .map(e => ({
      playerId: e.player.id,
      name: e.player.name,
      avatar: e.player.avatar,
      guess: e.guess,
      error: e.error,
      points: pointsGiven[e.player.id] || 0,
      exact: e.error === 0
    }))
    .sort((a, b) => a.error - b.error);

  return { correct, sorted };
}

// ------------------------------------------------------------
//  Estado público de la sala
// ------------------------------------------------------------

function publicRoom(room) {
  const timeLeft = room.state === 'playing'
    ? Math.max(0, Math.ceil((room.endsAt - Date.now()) / 1000))
    : null;

  const showBets = room.state === 'reveal' || room.state === 'finished';

  return {
    code: room.code,
    state: room.state,
    round: room.round,
    totalRounds: room.settings.numRounds,
    difficulty: room.settings.difficulty,
    difficultyLabel: DIFFICULTIES[room.settings.difficulty]
      ? DIFFICULTIES[room.settings.difficulty].label
      : room.settings.difficulty,
    settings: room.settings,
    event: room.event ? { name: room.event.name, desc: room.event.desc, allowBet: !!room.event.allowBet } : null,
    question: room.state === 'playing' && room.question ? room.question.text : null,
    hint: room.state === 'playing' && room.question ? (room.question.hint || null) : null,
    timeLeft,
    timeTotal: room.state === 'playing' ? (room.timeTotal || null) : null,
    answeredCount: room.state === 'playing' ? Object.keys(room.answers).length : 0,
    answeredIds: room.state === 'playing' ? Object.keys(room.answers) : [],
    connectedCount: room.players.filter(p => p.connected).length,
    players: room.players.map(p => ({
      id: p.id,
      name: p.name,
      avatar: p.avatar,
      score: p.score,
      connected: p.connected,
      isHost: p.token === room.hostToken,
      bet: showBets ? !!room.bets[p.id] : null
    })),
    results: room.results
  };
}

function broadcastRoom(room) {
  io.to(room.code).emit('roomState', publicRoom(room));
}

function emitError(socket, message) {
  socket.emit('error', { message });
}

// ------------------------------------------------------------
//  Conexiones
// ------------------------------------------------------------

io.on('connection', (socket) => {

  socket.on('createRoom', (data, cb) => {
    const { name, avatar, token, settings } = data || {};
    if (!token) return cb({ ok: false, error: 'Token faltante.' });
    const room = createRoom(socket, { name, avatar, token, settings });
    socket.join(room.code);
    cb({ ok: true, code: room.code, playerId: socket.id, isHost: true });
    broadcastRoom(room);
  });

  socket.on('joinRoom', (data, cb) => {
    const { code, name, avatar, token } = data || {};
    const roomCode = String(code || '').toUpperCase().trim();
    const room = rooms.get(roomCode);
    if (!room) return cb({ ok: false, error: 'No existe una sala con ese código. Verificá y probá de nuevo.' });

    // Mismo token = misma persona (por ej. navegó de index.html a game.html).
    // Retomamos su lugar aunque el servidor todavía no haya detectado el cierre
    // de la conexión anterior (Socket.IO tarda unos segundos en notarlo).
    const existing = room.players.find(p => p.token === token);
    if (existing) {
      const wasHost = existing.token === room.hostToken;
      existing.id = socket.id;
      existing.connected = true;
      existing.name = name || existing.name;
      existing.avatar = avatar || existing.avatar;
      socket.join(roomCode);
      clearTimeout(room.cleanupTimer);
      cb({ ok: true, code: roomCode, playerId: socket.id, isHost: wasHost });
      broadcastRoom(room);
      return;
    }

    if (room.players.length >= MAX_PLAYERS) return cb({ ok: false, error: 'La sala está llena (máximo 4 jugadores).' });
    if (room.state !== 'lobby') return cb({ ok: false, error: 'La partida ya está en curso. Esperá a que termine.' });
    if (room.players.some(p => p.connected && p.name && p.name.toLowerCase() === String(name || '').toLowerCase())) {
      return cb({ ok: false, error: 'Ese nombre ya está en uso en la sala.' });
    }

    const player = makePlayer(socket, name, avatar, token);
    room.players.push(player);
    socket.join(roomCode);
    clearTimeout(room.cleanupTimer);
    cb({ ok: true, code: roomCode, playerId: socket.id, isHost: false });
    broadcastRoom(room);
  });

  socket.on('startGame', () => {
    const room = findRoomBySocket(socket.id);
    if (!room) return;
    if (!isHost(socket, room)) return emitError(socket, 'Solo el anfitrión puede iniciar la partida.');
    if (room.state !== 'lobby') return;
    if (room.players.filter(p => p.connected).length < 2) {
      return emitError(socket, 'Se necesitan al menos 2 jugadores para empezar.');
    }
    room.round = 0;
    room.players.forEach(p => { p.score = 0; });
    advanceRound(room);
  });

  socket.on('submitAnswer', (data) => {
    const room = findRoomBySocket(socket.id);
    if (!room || room.state !== 'playing') return;
    const player = getPlayer(socket, room);
    if (!player || !player.connected) return;
    if (room.answers[socket.id] !== undefined) return;

    const value = Number(data && data.value);
    if (isNaN(value) || value < 0) return emitError(socket, 'Ingresá un número válido.');

    room.answers[socket.id] = value;

    const connected = room.players.filter(p => p.connected);
    if (connected.every(p => room.answers[p.id] !== undefined)) {
      revealRound(room);
    } else {
      broadcastRoom(room);
    }
  });

  socket.on('toggleBet', (data) => {
    const room = findRoomBySocket(socket.id);
    if (!room || room.state !== 'playing') return;
    if (!room.event || !room.event.allowBet) return;
    if (room.answers[socket.id] !== undefined) return; // ya respondió
    room.bets[socket.id] = !!data.bet;
    broadcastRoom(room);
  });

  socket.on('nextRound', () => {
    const room = findRoomBySocket(socket.id);
    if (!room) return;
    if (!isHost(socket, room)) return;
    if (room.state !== 'reveal') return;
    advanceRound(room);
  });

  socket.on('playAgain', () => {
    const room = findRoomBySocket(socket.id);
    if (!room) return;
    if (!isHost(socket, room)) return;
    if (room.state !== 'finished') return;
    restartGame(room);
  });

  socket.on('updateSettings', (data) => {
    const room = findRoomBySocket(socket.id);
    if (!room) return;
    if (!isHost(socket, room)) return;
    if (room.state !== 'lobby') return;
    room.settings = normalizeSettings(data);
    broadcastRoom(room);
  });

  socket.on('kick', (data) => {
    const room = findRoomBySocket(socket.id);
    if (!room) return;
    if (!isHost(socket, room)) return;
    if (room.state !== 'lobby') return;
    const playerId = data && data.playerId;
    const victim = room.players.find(p => p.id === playerId);
    if (victim && victim.id !== socket.id) {
      room.players = room.players.filter(p => p.id !== victim.id);
      io.to(victim.id).emit('kicked');
      clearTimeout(room.cleanupTimer);
      broadcastRoom(room);
    }
  });

  socket.on('leave', () => detachPlayer(socket, true));
  socket.on('disconnect', () => detachPlayer(socket, false));
});

function detachPlayer(socket, explicit) {
  const room = findRoomBySocket(socket.id);
  if (!room) return;
  const player = room.players.find(p => p.id === socket.id);
  if (!player) return;

  const wasHost = player.token === room.hostToken;

  if (explicit) {
    room.players = room.players.filter(p => p.id !== socket.id);
  } else {
    player.connected = false;
  }

  if (wasHost) {
    const next = room.players.find(p => p.connected && p.id !== socket.id);
    if (explicit) {
      if (room.players.length === 0) {
        rooms.delete(room.code);
        return;
      }
      room.hostToken = next ? next.token : room.players[0].token;
    } else if (room.state !== 'lobby' && next) {
      // En partida, si el anfitrión se cae, se transfiere para no trabar el juego
      room.hostToken = next.token;
    }
    // En lobby, el anfitrión conserva su lugar para poder reconectar
  }

  // Si durante la pregunta se desconectó alguien, no debe trabar el conteo
  if (room.state === 'playing') {
    const connected = room.players.filter(p => p.connected);
    if (connected.length && connected.every(p => room.answers[p.id] !== undefined)) {
      revealRound(room);
      return;
    }
  }

  // Limpieza: sala vacía sin reconexión se elimina a los 5 minutos
  if (!explicit) {
    const connected = room.players.filter(p => p.connected);
    if (connected.length === 0) {
      clearTimeout(room.cleanupTimer);
      room.cleanupTimer = setTimeout(() => {
        if (rooms.get(room.code) === room && room.players.every(p => !p.connected)) {
          rooms.delete(room.code);
        }
      }, 5 * 60 * 1000);
    }
  }

  broadcastRoom(room);
}

server.listen(PORT, () => {
  console.log('');
  console.log('⚽  LaCuevaDelGol corriendo en http://localhost:' + PORT);
  console.log('   Compartí esta URL (o tu IP local) con tus amigos.');
  console.log('');
});
