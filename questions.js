// ============================================================
//  LaCuevaDelGol — Banco de preguntas (150 preguntas)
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
  // 🎒 AFICIONADO — fáciles y conocidas (50)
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
    { text: '¿Cuántos títulos de la Premier League ganó el Manchester United?', answer: 20, hint: 'Récord histórico del torneo' },
    { text: '¿Cuántos goles necesita un jugador para marcar un hat-trick?', answer: 3 },
    { text: '¿Cuántos minutos dura el tiempo extra (alargue) de un partido eliminatorio?', answer: 30, hint: 'Dos tiempos de 15' },
    { text: '¿Cuántos países distintos ganaron el Mundial de fútbol?', answer: 8 },
    { text: '¿Cuántas Copas del Mundo ganaron las selecciones de Sudamérica en total?', answer: 10 },
    { text: '¿Cuántas estrellas tiene el escudo de la selección de Argentina?', answer: 3 },
    { text: '¿En qué año ganó España su único Mundial?', answer: 2010 },
    { text: '¿En qué año ganó Francia su primer Mundial?', answer: 1998 },
    { text: '¿En qué año ganó Brasil su primer Mundial?', answer: 1958 },
    { text: '¿Cuántos títulos de la Premier League ganó el Arsenal?', answer: 13 },
    { text: '¿Cuántos títulos de la Bundesliga ganó el Bayern Múnich?', answer: 33, hint: 'Récord del torneo' },
    { text: '¿Cuántos títulos de la Serie A de Italia ganó el Inter de Milán?', answer: 20 },
    { text: '¿Cuántos títulos de la Serie A de Italia ganó el Milan?', answer: 19 },
    { text: '¿Cuántas ligas de Francia ganó el Paris Saint-Germain?', answer: 12 },
    { text: '¿Cuántos títulos de la Liga de Portugal ganó el Benfica?', answer: 38 },
    { text: '¿Cuántos títulos de la liga de Países Bajos ganó el Ajax?', answer: 36 },
    { text: '¿Cuántos árbitros hay en la cancha en un partido (principal + asistentes)?', answer: 3 },
    { text: '¿Cuántas sustituciones puede hacer un equipo por partido (reglamento actual)?', answer: 5, hint: 'Desde 2022' },
    { text: '¿A cuántos metros del arco está el punto penal?', answer: 11, hint: 'En metros' }
  ],

  // ----------------------------------------------------------
  // 🔥 PROFESIONAL — para fanáticos (50)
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
    { text: '¿Cuántas Champions League ganó el Borussia Dortmund?', answer: 1 },
    { text: '¿Cuántos Balones de Oro ganó Messi de forma consecutiva (2009-2012)?', answer: 4 },
    { text: '¿Cuántos goles marcó Messi en la final del Mundial 2022?', answer: 2 },
    { text: '¿Cuántos goles marcó Kylian Mbappé en el Mundial 2022?', answer: 8, hint: 'Fue el goleador del torneo' },
    { text: '¿Cuántos goles marcó Mbappé en la final del Mundial 2022?', answer: 3, hint: 'Hat-trick en la final' },
    { text: '¿Cuántos goles marcó Messi en el Mundial 2022?', answer: 7 },
    { text: '¿Cuántos Mundiales ganó Argentina jugando fuera de su país?', answer: 2, hint: 'México 1986 y Qatar 2022' },
    { text: '¿En qué año ganó Alemania su primer Mundial?', answer: 1954 },
    { text: '¿En qué año ganó Italia su primer Mundial?', answer: 1934 },
    { text: '¿En qué año se jugó el primer Mundial con 32 selecciones?', answer: 1998, hint: 'En Francia' },
    { text: '¿Cuántas Copas de Alemania (DFB-Pokal) ganó el Bayern Múnich?', answer: 20 },
    { text: '¿Cuántas Copas del Rey ganó el Barcelona?', answer: 31, hint: 'Récord del torneo' },
    { text: '¿Cuántas Copas del Rey ganó el Real Madrid?', answer: 20 },
    { text: '¿Cuántas veces ganó el Real Madrid el Mundial de Clubes de la FIFA?', answer: 5 },
    { text: '¿Cuántos goles marcó Cristiano Ronaldo en Mundiales?', answer: 8 },
    { text: '¿Cuántos goles marcó Maradona en el Mundial 1986?', answer: 5 },
    { text: '¿Cuántos goles marcó Pelé en Mundiales?', answer: 12 },
    { text: '¿Cuántos goles marcó Ronaldo Nazário en Mundiales?', answer: 15, hint: 'Fue récord hasta 2006' },
    { text: '¿Cuántos goles marcó Miroslav Klose en Mundiales?', answer: 16, hint: 'Es el máximo goleador histórico' }
  ],

  // ----------------------------------------------------------
  // 👑 LEYENDA — solo para memoriosos (50)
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
    { text: '¿Cuántas Copas Intercontinentales ganó Estudiantes?', answer: 1, hint: 'En 1968' },
    { text: '¿Cuántas Copas Libertadores ganó San Lorenzo?', answer: 1, hint: 'En 2014' },
    { text: '¿Cuántas Copas Libertadores ganó Internacional de Porto Alegre?', answer: 2 },
    { text: '¿Cuántas Copas Libertadores ganó Corinthians?', answer: 1, hint: 'En 2012' },
    { text: '¿Cuántas Copas Libertadores ganó Vasco da Gama?', answer: 1, hint: 'En 1998' },
    { text: '¿Cuántas Copas Libertadores ganó Fluminense?', answer: 1, hint: 'En 2023' },
    { text: '¿Cuántas Copas Libertadores ganó Botafogo?', answer: 1, hint: 'En 2024' },
    { text: '¿Cuántas Copas Libertadores ganaron los clubes argentinos en total?', answer: 25 },
    { text: '¿Cuántas Copas Libertadores ganaron los clubes brasileños en total?', answer: 24 },
    { text: '¿Cuántos clubes argentinos distintos ganaron la Copa Libertadores?', answer: 8 },
    { text: '¿Cuántos clubes brasileños distintos ganaron la Copa Libertadores?', answer: 12 },
    { text: '¿Cuántas Copas Intercontinentales ganó Peñarol?', answer: 3 },
    { text: '¿Cuántas Copas Intercontinentales ganó el Milan?', answer: 3 },
    { text: '¿Cuántos paneles tiene el balón de fútbol clásico?', answer: 32, hint: 'El diseño tipo Tango' },
    { text: '¿Cuántos metros mide de ancho un arco reglamentario?', answer: 7.32, hint: 'En metros, con decimal' },
    { text: '¿Cuántos metros mide de alto un arco reglamentario (el travesaño)?', answer: 2.44, hint: 'En metros, con decimal' },
    { text: '¿Cuántos metros mide de largo un campo de fútbol como máximo?', answer: 120, hint: 'En metros' },
    { text: '¿En qué año se jugó el primer Mundial de Clubes de la FIFA?', answer: 2000 },
    { text: '¿Cuántos jugadores convocó cada selección al Mundial 2022?', answer: 26, hint: 'El plantel completo' }
  ]
};

const DIFFICULTIES = {
  aficionado: { label: 'Aficionado', emoji: '🎒', desc: 'Preguntas fáciles y conocidas' },
  profesional: { label: 'Profesional', emoji: '🔥', desc: 'Para fanáticos que siguen el fútbol' },
  leyenda: { label: 'Leyenda', emoji: '👑', desc: 'Solo para memoriosos' }
};

module.exports = { QUESTIONS, DIFFICULTIES };
