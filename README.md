# ⚽ LaCuevaDelGol

**La trivia futbolera de aproximación.** Hasta 4 jugadores responden preguntas con
respuesta numérica (ej: *"¿Cuántas Copas Libertadores tiene Independiente?"*).
El que más se acerca gana un punto, el que acierta exacto gana 3. Con dificultades,
eventos sorpresa y podio final. 🏆

---

## 🎮 Cómo se juega

1. Un jugador **crea la sala** y elige dificultad, rondas y tiempo.
2. Comparte el **código de 4 letras** con sus amigos (máx. 4 en total).
3. Cada ronda aparece una pregunta numérica. Todos escriben su número.
4. Al revelar:
   - 🎯 **Exacto** → **+3 puntos**
   - 🏆 **Más cercano** → **+1 punto**
5. Cada N rondas aparece un **evento sorpresa**:
   - ⚡ **Ronda Relámpago** → 10 segundos, puntos dobles.
   - 🎯 **Tiro Libre** → solo el exacto puntúa (+5).
   - 🎰 **Todo o Nada** → apostás y doblás si ganás, o perdés 1 si fallás.
   - 🌟 **Ronda Estelar** → puntos triples.
   - 🎁 **Ronda Generosa** → todos los que respondan suman +1.
   - 🐢 **Remontada** → el que va último duplica sus puntos esa ronda.
6. Al final, **pódium** con medallas y confeti mental. 👑

### Dificultades
- 🎒 **Aficionado** — fácil y conocido.
- 🔥 **Profesional** — para fanáticos.
- 👑 **Leyenda** — solo memoriosos.

---

## 🖥️ 1) Correrlo en tu computadora (para probar)

Necesitás [Node.js](https://nodejs.org) (versión 18 o superior).

```bash
cd lacuevadelgol
npm install
npm start
```

Después abrí **http://localhost:3000** en tu navegador.

> Para jugar con amigos en la **misma red Wi‑Fi**, ellos pueden entrar a
> `http://TU-IP-LOCAL:3000` (la IP se puede ver con `ipconfig` en Windows).
> No funciona entre casas distintas: para eso necesitás el paso 2.

---

## 🌐 2) Publicarlo gratis (para jugar a distancia)

El servidor necesita estar en internet. La opción más simple y gratis es **Render**.

### Opción A — Render (recomendada, gratis)

1. Subí esta carpeta a un repositorio de **GitHub** (público o privado).
2. Entrá a [render.com](https://render.com) y creá una cuenta gratis (podés usar GitHub).
3. Clic en **New → Web Service** y conectá tu repositorio.
4. Configurá:
   - **Runtime:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Clic en **Create Web Service**. En un par de minutos tendrás una URL tipo
   `https://lacuevadelgol.onrender.com`. ¡Compartila con tus amigos!

> **Nota sobre el plan gratis de Render:** el servicio "se duerme" después de unos
> minutos sin uso y tarda ~30–60 segundos en despertar la primera vez que alguien entra.
> Para una juntada, lo normal es que se despierte una vez y listo.

### Opción B — Glitch (gratis, más simple pero con límite de 5 min)

1. Entrá a [glitch.com](https://glitch.com) y creá un proyecto **New Project → Import from GitHub**.
2. Pegá la URL de tu repo (o subí los archivos a mano).
3. Glitch instala las dependencias solo y te da una URL pública (`https://algo.glitch.me`).

> En el plan gratis de Glitch el proyecto se apaga a los 5 minutos de inactividad
> (y tarda en reiniciar al volver). Render suele aguantar más tiempo.

### Opción C — Sin desplegar nada (compartir temporal)

Con [Cloudflare Tunnel](https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/downloads/)
podés compartir tu servidor local con una URL temporal sin pagar ni configurar hosting:

```bash
cloudflared tunnel --url http://localhost:3000
```

Te da una URL `https://xxxx.trycloudflare.com` para compartir mientras tu PC esté encendida.

---

## 📝 Editar o agregar preguntas

Todo el banco de preguntas está en **`questions.js`** (trae **150 preguntas**: 50 por dificultad). Cada pregunta tiene este formato:

```js
{ text: '¿Cuántas Copas Libertadores ganó Boca Juniors?', answer: 6, hint: 'Pista opcional' }
```

- `answer` es la **respuesta válida** (la que manda el archivo).
- Podés agregar más preguntas dentro de `aficionado`, `profesional` o `leyenda`.
- Los eventos y la puntuación se ajustan en `server.js` (constante `EVENTS`).

---

## 🗂️ Estructura

```
lacuevadelgol/
├── server.js            # Servidor Express + Socket.IO y toda la lógica del juego
├── questions.js         # Banco de preguntas (3 dificultades)
├── package.json
└── public/
    ├── index.html       # Pantalla de inicio (crear / unirse)
    ├── game.html        # Sala: lobby, pregunta, resultado y podio
    ├── css/style.css    # Estética futbolera
    └── js/              # shared.js, home.js, game.js
```

Hecho con ❤️ y mucho fútbol. ⚽
