// ============================================================
//  LaCuevaDelGol — Banco de preguntas
//  ------------------------------------------------------------
//  Formato de cada pregunta:
//    text   -> enunciado
//    answer -> respuesta numérica correcta (la que manda acá)
//    hint   -> (opcional) pista corta que se muestra al jugador
//
//  ¡Editá libremente! Podés agregar, quitar o corregir preguntas.
//  Los datos están pensados a la fecha de creación; algunos récords
//  pueden actualizarse con el tiempo. La respuesta válida SIEMPRE es
//  la que figura en este archivo.
// ============================================================

const QUESTIONS = {
  // ----------------------------------------------------------
  // 🎒 AFICIONADO — fáciles y conocidas
  // ----------------------------------------------------------
  aficionado: [
    { text: '¿Cuántos jugadores tiene un equipo de fútbol en la cancha?', answer: 11, hint: 'Contá los de un solo equipo' },
    { text: '¿Cuántos minutos dura un partido de fútbol (tiempo reglamentario)?', answer: 90, hint: 'Dos tiempos iguales' },
    { text: '¿Cuántos minutos dura cada tiempo de un partido?', answer: 45 },
    { text: '¿Cuántas Copas del Mundo ganó Brasil?', answer: 5, hint: 'Es la máxima ganadora' },
    { text: '¿Cuántas Copas del Mundo ganó Argentina?', answer: 3 },
    { text: '¿Cuántas Copas del Mundo ganó Alemania?', answer: 4 },
    { text: '¿Cuántas Copas del Mundo ganó Italia?', answer: 4 },
    { text: '¿Cuántas Copas del Mundo ganó Uruguay?', answer: 2 },
    { text: '¿Cuántas Copas del Mundo ganó Francia?', answer: 2 },
    { text: '¿Cuántas Copas del Mundo ganó Inglaterra?', answer: 1 },
    { text: '¿Cuántas Copas del Mundo ganó España?', answer: 1 },
    { text: '¿Cuántas Copas Libertadores ganó Independiente?', answer: 7, hint: 'Le dicen el "Rey de Copas"' },
    { text: '¿En qué año se disputó el primer Mundial de fútbol?', answer: 1930, hint: 'Se jugó en Uruguay' },
    { text: '¿Cuántas Copas Libertadores ganó Boca Juniors?', answer: 6 },
    { text: '¿Cuántas Copas Libertadores ganó River Plate?', answer: 4 },
    { text: '¿Cuántos Balones de Oro ganó Lionel Messi?', answer: 8, hint: 'Es el máximo ganador histórico' },
    { text: '¿Cuántos Balones de Oro ganó Cristiano Ronaldo?', answer: 5 },
    { text: '¿Cuántos Mundiales ganó Pelé como jugador?', answer: 3 },
    { text: '¿Cuántas veces ganó Argentina la Copa América?', answer: 16, hint: 'Récord compartido del torneo' },
    { text: '¿Cuántas veces ganó Brasil la Copa América?', answer: 9 },
    { text: '¿En qué año se fundó la FIFA?', answer: 1904 },
    { text: '¿Cuántos títulos de LaLiga de España tiene el Real Madrid?', answer: 36, hint: 'Récord del torneo' },
    { text: '¿Cuántos títulos de LaLiga de España tiene el Barcelona?', answer: 27 },
    { text: '¿Cuántas Champions League (Copas de Europa) ganó el Real Madrid?', answer: 15, hint: 'Es el máximo campeón' },
    { text: '¿Cuántos goles marcó Diego Maradona en Mundiales?', answer: 8 },
    { text: '¿En qué año se creó la Copa Libertadores?', answer: 1960 },
    { text: '¿Cuántos jugadores tiene un equipo de fútbol sala (futsal) en cancha?', answer: 5 },
    { text: '¿Cuántos jugadores tiene un equipo de fútbol 7 en cancha?', answer: 7 },
    { text: '¿Cuántos Mundiales ganó una selección africana?', answer: 0, hint: 'Todavía no pasó' },
    { text: '¿Cuántos goles tiene Messi en Mundiales (tras Qatar 2022)?', answer: 13 },
    { text: '¿Cuántas estrellas tiene el escudo de Brasil por sus Mundiales?', answer: 5 },
    { text: '¿Cuántos títulos de la Premier League ganó el Manchester United?', answer: 20, hint: 'Récord histórico del torneo' }
  ],

  // ----------------------------------------------------------
  // 🔥 PROFESIONAL — para fanáticos
  // ----------------------------------------------------------
  profesional: [
    { text: '¿En qué año ganó Argentina su primer Mundial?', answer: 1978 },
    { text: '¿En qué año ganó Argentina su segundo Mundial?', answer: 1986 },
    { text: '¿En qué año ganó Argentina su tercer Mundial?', answer: 2022 },
    { text: '¿Cuántas Champions League ganó el Milan?', answer: 7 },
    { text: '¿Cuántas Champions League ganó el Liverpool?', answer: 6 },
    { text: '¿Cuántas Champions League ganó el Bayern Múnich?', answer: 6 },
    { text: '¿Cuántas Champions League ganó el Barcelona?', answer: 5 },
    { text: '¿Cuántas Champions League ganó el Ajax?', answer: 4 },
    { text: '¿Cuántas Champions League ganó el Inter de Milán?', answer: 3 },
    { text: '¿Cuántas Champions League ganó el Manchester United?', answer: 3 },
    { text: '¿Cuántas Copas Libertadores ganó Peñarol?', answer: 5 },
    { text: '¿Cuántas Copas Libertadores ganó Nacional de Uruguay?', answer: 3 },
    { text: '¿Cuántas Copas Libertadores ganó Olimpia de Paraguay?', answer: 3 },
    { text: '¿Cuántas Copas Libertadores ganó Estudiantes de La Plata?', answer: 4 },
    { text: '¿Cuántas Copas Libertadores ganó São Paulo?', answer: 3 },
    { text: '¿Cuántas Copas Libertadores ganó Santos?', answer: 3 },
    { text: '¿Cuántas Copas Libertadores ganó Flamengo?', answer: 3 },
    { text: '¿Cuántas Copas Libertadores ganó Palmeiras?', answer: 3 },
    { text: '¿Cuántas Copas Intercontinentales ganó Boca Juniors?', answer: 3 },
    { text: '¿Cuántas Copas Intercontinentales ganó el Real Madrid?', answer: 3 },
    { text: '¿En qué año se jugó la primera Copa América?', answer: 1916 },
    { text: '¿Cuántas ligas de Italia (Serie A) ganó la Juventus?', answer: 36, hint: 'Récord del torneo' },
    { text: '¿Cuántas Copas América ganó Uruguay?', answer: 15 },
    { text: '¿Cuántas Copas América ganó Chile?', answer: 2 },
    { text: '¿Cuántas Copas América ganó Paraguay?', answer: 2 },
    { text: '¿Cuántos Mundiales jugó Lionel Messi (hasta 2022)?', answer: 5 },
    { text: '¿Cuántos Mundiales jugó Cristiano Ronaldo (hasta 2022)?', answer: 5 },
    { text: '¿En qué año se usaron por primera vez las tarjetas roja y amarilla en un Mundial?', answer: 1970 },
    { text: '¿Cuántas veces fue anfitrión Argentina de un Mundial (hasta 2024)?', answer: 1, hint: 'En 1978' },
    { text: '¿Cuántas veces organizó México un Mundial (hasta 2024)?', answer: 2, hint: '1970 y 1986' },
    { text: '¿Cuántos goles marcó Mario Kempes en el Mundial 1978?', answer: 6 },
    { text: '¿Cuántas Champions League ganó el Borussia Dortmund?', answer: 1 }
  ],

  // ----------------------------------------------------------
  // 👑 LEYENDA — solo para memoriosos
  // ----------------------------------------------------------
  leyenda: [
    { text: '¿Cuántas Copas Libertadores ganó Racing Club?', answer: 1, hint: 'En 1967' },
    { text: '¿Cuántas Copas Libertadores ganó Vélez Sarsfield?', answer: 1, hint: 'En 1994' },
    { text: '¿Cuántas Copas Libertadores ganó Argentinos Juniors?', answer: 1, hint: 'En 1985' },
    { text: '¿Cuántas Copas Libertadores ganó Colo-Colo?', answer: 1, hint: 'En 1991' },
    { text: '¿Cuántas Copas Libertadores ganó LDU de Quito?', answer: 1, hint: 'En 2008' },
    { text: '¿Cuántas Copas Libertadores ganó Cruzeiro?', answer: 2 },
    { text: '¿Cuántas Copas Libertadores ganó Grêmio?', answer: 3 },
    { text: '¿Cuántas Copas Libertadores ganó Atlético Mineiro?', answer: 1, hint: 'En 2013' },
    { text: '¿Cuántas Champions League ganó el Chelsea?', answer: 2 },
    { text: '¿Cuántas Champions League ganó la Juventus?', answer: 2 },
    { text: '¿Cuántas Champions League ganó el Benfica?', answer: 2 },
    { text: '¿Cuántas Champions League ganó el Porto?', answer: 2 },
    { text: '¿Cuántas Champions League ganó el Nottingham Forest?', answer: 2 },
    { text: '¿Cuántas Champions League ganó el Aston Villa?', answer: 1 },
    { text: '¿Cuántas Champions League ganó el PSV Eindhoven?', answer: 1 },
    { text: '¿Cuántas Champions League ganó el Estrella Roja?', answer: 1 },
    { text: '¿Cuántas Champions League ganó el Olympique de Marsella?', answer: 1 },
    { text: '¿Cuántas Champions League ganó el Celtic?', answer: 1 },
    { text: '¿Cuántas Champions League ganó el Feyenoord?', answer: 1 },
    { text: '¿Cuántas Champions League ganó el Hamburgo?', answer: 1 },
    { text: '¿Cuántos Balones de Oro ganó Michel Platini?', answer: 3 },
    { text: '¿Cuántos Balones de Oro ganó Johan Cruyff?', answer: 3 },
    { text: '¿Cuántos Balones de Oro ganó Marco van Basten?', answer: 3 },
    { text: '¿Cuántos Balones de Oro ganó Franz Beckenbauer?', answer: 2 },
    { text: '¿Cuántos Balones de Oro ganó Ronaldo Nazário?', answer: 2 },
    { text: '¿Cuántos Balones de Oro ganó Ronaldinho?', answer: 1 },
    { text: '¿En qué año se fundó River Plate?', answer: 1901 },
    { text: '¿En qué año se fundó Boca Juniors?', answer: 1905 },
    { text: '¿En qué año se fundó Independiente?', answer: 1905 },
    { text: '¿En qué año se fundó Racing Club?', answer: 1903 },
    { text: '¿Cuántos goles marcó Gabriel Batistuta con la selección argentina?', answer: 54 },
    { text: '¿Cuántas Copas Intercontinentales ganó Estudiantes?', answer: 1, hint: 'En 1968' }
  ]
};

const DIFFICULTIES = {
  aficionado: { label: 'Aficionado', emoji: '🎒', desc: 'Preguntas fáciles y conocidas' },
  profesional: { label: 'Profesional', emoji: '🔥', desc: 'Para fanáticos que siguen el fútbol' },
  leyenda: { label: 'Leyenda', emoji: '👑', desc: 'Solo para memoriosos' }
};

module.exports = { QUESTIONS, DIFFICULTIES };
