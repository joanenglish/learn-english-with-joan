import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

const SUPABASE_URL =
  "https://ggdrcklhyzmacpwctblv.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
  "sb_publishable_L-kS8DGmd07cfw-UZdBvSg_G_OWhQUK";

const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);

const $ = id =>
  document.getElementById(id);


/* ============================================================
   ESTILOS RESPONSIVE
   ============================================================ */

const responsiveStyle =
  document.createElement("style");

responsiveStyle.textContent = `

  #motivationCard {
    box-sizing: border-box;
  }

  .course-last-place {
    margin-top: 12px;
    padding: 10px 12px;
    border-radius: 12px;
    background: rgba(59,130,246,.08);
    border: 1px solid rgba(59,130,246,.18);
    font-size: 13px;
    line-height: 1.5;
  }

  .course-last-place strong {
    display: block;
    margin-bottom: 2px;
  }

  .course-buttons {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    margin-top: 12px;
  }

  .course-buttons button {
    flex: 1 1 150px;
  }

  @media (max-width: 700px) {

    /* El contenedor que agrupa bienvenida, escudo y motivación debe
       convertirse en una sola columna; no basta con ensanchar las tarjetas. */
    .foxy-overview-layout {
      display: grid !important;
      grid-template-columns: minmax(0, 1fr) !important;
      grid-auto-flow: row !important;
      align-items: stretch !important;
      justify-items: stretch !important;
      width: 100% !important;
      min-width: 0 !important;
      gap: 14px !important;
    }

    .foxy-overview-layout > * {
      grid-column: 1 / -1 !important;
      width: 100% !important;
      max-width: 100% !important;
      min-width: 0 !important;
      box-sizing: border-box !important;
    }

    /* En móviles: Foxy's Shield arriba y la racha/ranking debajo,
       cada panel ocupando todo el ancho disponible. */
    #foxyShieldCard,
    #motivationCard {
      display: block !important;
      float: none !important;
      width: 100% !important;
      max-width: 100% !important;
      min-width: 0 !important;
      margin: 16px 0 !important;
      padding: 18px !important;
      grid-column: 1 / -1 !important;
      box-sizing: border-box !important;
      order: initial !important;
      justify-self: stretch !important;
    }

    #foxyShieldCard {
      order: 1 !important;
    }

    #motivationCard {
      order: 2 !important;
      overflow: hidden !important;
    }

    #rankingContent,
    #streakContent {
      overflow-wrap: anywhere;
      word-break: normal;
    }

    #streakContent,
    #rankingContent {
      width: 100% !important;
      min-width: 0 !important;
    }

    #motivationCard * {
      max-width: 100%;
      box-sizing: border-box;
    }

    .course-buttons {
      display: grid;
      grid-template-columns: 1fr;
    }

    .course-buttons button {
      width: 100%;
    }

  }

  /* Fondo de pantalla completa mientras un curso está abierto */
  html.course-open,
  body.course-open {
    background: #071b33 !important;
    background-color: #071b33 !important;
  }

  html.course-open {
    height: auto !important;
    min-height: 100% !important;
    overflow-y: auto !important;
    overflow-x: hidden !important;
    scroll-behavior: smooth;
  }

  body.course-open {
    min-height: 100vh !important;
    height: auto !important;
    overflow-y: auto !important;
    overflow-x: hidden !important;
    position: relative !important;
    overscroll-behavior-y: auto !important;
  }

  body.course-open #courseView {
    width: 100% !important;
    max-width: none !important;
    margin-left: 0 !important;
    margin-right: 0 !important;
    background: #071b33 !important;
    background-color: #071b33 !important;
  }

`;

document.head.appendChild(
  responsiveStyle
);


/* ============================================================
   CONFIGURACIÓN
   ============================================================ */


const STUDY_HEARTBEAT_MS =
  15000;

// Persistir el contador histórico cada 60 segundos reduce escrituras
// sin cambiar la precisión del contador local (heartbeat de 15 segundos).
const STUDY_SAVE_INTERVAL_MS =
  60000;

const STUDY_IDLE_LIMIT_MS =
  10 * 60 * 1000;


/* ============================================================
   CURSOS
   ============================================================ */

const COURSES = [

  {
    code: "CHUNKS",
    title: "1000 English Chunks",
    shortTitle: "English Chunks",
    description:
      "1,000 chunks, significados, ejemplos y flashcards.",
    file: "english_chunks.html",
    badge: "American English",
    type: "extra"
  },

  {
    code: "FOXYQUEST",
    title: "Foxy's Chunk Quest — 11,600 Chunks",
    shortTitle: "Foxy's Chunk Quest",
    description:
      "11,600 chunks · A1–C2 · 238 etapas · progreso sincronizado.",
    file: "Foxys_Chunk_Quest_A1_C2_MASTER_CON_CANDADOS.html",
    badge: "A1–C2",
    type: "extra"
  },


{
  code: "MULTI_WORD_VERBS",
  title: "1,200 Phrasal Verbs",
  shortTitle: "Phrasal Verbs",
  description:
    "1,200 phrasal verbs · niveles A1–C2 · significados · ejemplos · traducción y audio.",
  file: "American_Multi_Word_Verbs_1200_SIMPLE_FINAL (1).html",
  badge: "A1–C2",
  type: "extra"
},


  {
    code: "CONNECTORS",
    title: "English Connectors in Context",
    shortTitle: "English Connectors",
    description:
      "100 conectores · 1,000 ejemplos · traducción · pronunciación americana · uso real.",
    file: "english_connectors.html",
    badge: "A2–C1",
    type: "extra"
  },

  {
    code: "COLLOCATIONS",
    title: "1000 English Collocations",
    shortTitle: "English Collocations",
    description:
      "1,000 collocations · flashcards · ejemplos · pronunciación americana · modo automático.",
    file: "english_collocations.html",
    badge: "American English",
    type: "extra"
  },

  {
    code: "CHUNKS10000",
    title: "American English Chunks — 2,000 Flashcards",
    shortTitle: "American English Chunks",
    description:
      "10,000 expresiones organizadas por niveles A1–C2: collocations, phrasal verbs y estructuras del inglés americano.",
    file: "American_English_Chunks_10000_By_Level.html",
    badge: "A1–C2",
    type: "extra"
  },

  {
  code: "NATIVEPRON",
  title: "Native Pronunciations — American English",
  shortTitle: "Native Pronunciations",
  description:
    "8 capítulos de pronunciación americana · sonidos · ritmo · connected speech · entonación · práctica y audio.",
  file: "Native_Pronunciations_Enhanced.html",
  badge: "American Pronunciation",
  type: "lab"
},
  
  {
    code: "LISTENING",
    title: "American Listening Lab",
    shortTitle: "Listening Lab",
    description:
      "7,000 ejercicios de listening organizados por niveles A1, A2, B1 y B2.",
    file: "listening_index.html",
    badge: "A1–B2",
    type: "lab"
  },

  {
    code: "SPEAKING",
    title: "American Speaking Lab",
    shortTitle: "Speaking Lab",
    description:
      "Práctica interactiva de speaking por niveles A1, A2, B1, B2 y C1.",
    file: "speaking_index.html",
    badge: "A1–C1",
    type: "lab"
  },

  {
    code: "READING",
    title: "American Reading Lab",
    shortTitle: "Reading Lab",
    description:
      "Lectura en inglés Pre-A1–B2 · cuentos · audio · traducción · reconocimiento de voz.",
    file: "American_Reading_Lab_AZUL_OSCURO.html",
    badge: "Pre-A1–B2",
    type: "lab"
  },

  {
    code: "IRREGULARS",
    title: "Irregular Verbs — American English",
    shortTitle: "Irregular Verbs",
    description:
      "200 verbos irregulares · base, pasado y participio · audio · ejemplos · traducción · flashcards.",
    file: "english_irregular_verbs.html",
    badge: "American English",
    type: "extra"
  },

  {
    code: "VERBS5000",
    title: "5000 Most Common English Verbs",
    shortTitle: "5000 English Verbs",
    description:
      "5,000 verbos · base · past · past participle · pronunciación americana · Auto Flashcards.",
    file: "5000_most_common_english_verbs.html",
    badge: "American English",
    type: "extra"
  },

  {
    code: "A1",
    title: "A1 — Beginner",
    shortTitle: "A1 — Beginner",
    description:
      "Gramática A1 completa · explicaciones · ejemplos · audio · práctica · Final Review de 120 ejercicios.",
    file: "a1_grammar.html",
    badge: "A1",
    type: "grammar"
  },

  {
    code: "A2",
    title: "A2 — Elementary",
    shortTitle: "A2 — Elementary",
    description:
      "Gramática A2 completa · explicaciones · ejemplos · audio · práctica · Final Review de 110 ejercicios.",
    file: "a2_grammar.html",
    badge: "A2",
    type: "grammar"
  },

  {
    code: "B1",
    title: "B1 — Intermediate",
    shortTitle: "B1 — Intermediate",
    description:
      "Gramática B1 · explicaciones claras · ejemplos · pronunciación y práctica.",
    file: "B1_Grammar_Topic_01_AINT+(1).html",
    badge: "B1",
    type: "grammar"
  },

        {
        code: "B2",
        title: "B2 – Upper-Intermediate",
        shortTitle: "B2 – Upper-Intermediate",
        description:
          "Gramática B2 de inglés americano · 32 temas · explicaciones · ejemplos · audio y práctica.",
        file: "B2_Grammar_American_English_FINAL.html",
        badge: "B2",
        type: "grammar"
      },

  {
    code: "AMERICAN_CHUNKS_3723",
    title: "Grammar Chunks",
    shortTitle: "Grammar Chunks",
    description:
      "3,723 expresiones del inglés americano · niveles A1–B2 · traducción · ejemplos · pronunciación y flashcards.",
    file: "American_English_Chunks_3723_FINAL_AUDITADO.html",
    badge: "A1–B2",
    type: "grammar"
},

    {
    code: "CHUNK_BUILDER",
    title: "American Chunk Builder — 3,640 Chunks",
    shortTitle: "Chunk Builder",
    description:
      "Practica 3,640 chunks del inglés americano · niveles A1–C2 · cinco respuestas únicas por chunk.",
    file: "American_Chunk_Builder_v3_SUPABASE.html",
    badge: "A1–C2",
    type: "extra"
  },
  
  {
    code: "MODALS_SEMI_MODALS",
    title: "Modals & Semi-Modals",
    shortTitle: "Modals & Semi-Modals",
    description:
      "55 temas de modales y semimodales · explicaciones en español · ejemplos traducidos · flashcards con audio y traducción visible.",
    file: "modals-semi-modals.html",
    badge: "A1–C2",
    type: "grammar"
  },
  
];


/* ============================================================
   LISTENING
   ============================================================ */

const LISTENING_FILES =
  new Set([
    "listening_index.html",
    "listening_a1_v1.html",
    "listening_a1_v2.html",
    "listening_a2_v1.html",
    "listening_a2_v2.html",
    "listening_b1_v1.html",
    "listening_b1_v2.html",
    "listening_b2_v1.html"
  ]);


const LISTENING_TITLES = {

  "listening_index.html":
    "American Listening Lab",

  "listening_a1_v1.html":
    "Listening A1 — Volumen 1",

  "listening_a1_v2.html":
    "Listening A1 — Volumen 2",

  "listening_a2_v1.html":
    "Listening A2 — Volumen 1",

  "listening_a2_v2.html":
    "Listening A2 — Volumen 2",

  "listening_b1_v1.html":
    "Listening B1 — Volumen 1",

  "listening_b1_v2.html":
    "Listening B1 — Volumen 2",

  "listening_b2_v1.html":
    "Listening B2 — Volumen 1"

};


/* ============================================================
   SPEAKING LAB
   ============================================================ */

const SPEAKING_FILES =
  new Set([
    "speaking_index.html",

    "American_Speaking_Lab_A1_Volumen_1_Final.html",
    "American_Speaking_Lab_A1_Volumen_2_Final.html",
    "American_Speaking_Lab_A1_Volumen_3_Final.html",

    "American_Speaking_Lab_A2_Volumen_1_Final.html",
    "American_Speaking_Lab_A2_Volumen_2_Final.html",
    "American_Speaking_Lab_A2_Volumen_3_Final.html",

    "American_Speaking_Lab_B1_Volumen_1_Final.html",
    "American_Speaking_Lab_B1_Volumen_2_Final.html",
    "American_Speaking_Lab_B1_Volumen_3_Final.html",

    "American_Speaking_Lab_B2_Volumen_1_Final.html",
    "American_Speaking_Lab_B2_Volumen_2_Final.html",
    "American_Speaking_Lab_B2_Volumen_3_Final.html",

    "American_Speaking_Lab_C1_Volumen_1_Final.html",
    "American_Speaking_Lab_C1_Volumen_2_Final.html",
    "American_Speaking_Lab_C1_Volumen_3_Final.html"
  ]);


const SPEAKING_TITLES = {

  "speaking_index.html":
    "American Speaking Lab",

  "American_Speaking_Lab_A1_Volumen_1_Final.html":
    "Speaking A1 — Volumen 1",

  "American_Speaking_Lab_A1_Volumen_2_Final.html":
    "Speaking A1 — Volumen 2",

  "American_Speaking_Lab_A1_Volumen_3_Final.html":
    "Speaking A1 — Volumen 3",

  "American_Speaking_Lab_A2_Volumen_1_Final.html":
    "Speaking A2 — Volumen 1",

  "American_Speaking_Lab_A2_Volumen_2_Final.html":
    "Speaking A2 — Volumen 2",

  "American_Speaking_Lab_A2_Volumen_3_Final.html":
    "Speaking A2 — Volumen 3",

  "American_Speaking_Lab_B1_Volumen_1_Final.html":
    "Speaking B1 — Volumen 1",

  "American_Speaking_Lab_B1_Volumen_2_Final.html":
    "Speaking B1 — Volumen 2",

  "American_Speaking_Lab_B1_Volumen_3_Final.html":
    "Speaking B1 — Volumen 3",

  "American_Speaking_Lab_B2_Volumen_1_Final.html":
    "Speaking B2 — Volumen 1",

  "American_Speaking_Lab_B2_Volumen_2_Final.html":
    "Speaking B2 — Volumen 2",

  "American_Speaking_Lab_B2_Volumen_3_Final.html":
    "Speaking B2 — Volumen 3",

  "American_Speaking_Lab_C1_Volumen_1_Final.html":
    "Speaking C1 — Volumen 1",

  "American_Speaking_Lab_C1_Volumen_2_Final.html":
    "Speaking C1 — Volumen 2",

  "American_Speaking_Lab_C1_Volumen_3_Final.html":
    "Speaking C1 — Volumen 3"

};


/* ============================================================
   ESTADO GLOBAL
   ============================================================ */

let currentProfile =
  null;

let studySessionId =
  null;

// Foxy's Shield: sesión independiente del registro histórico study_activity.
let shieldSessionId = null;
// Serializa aperturas/cierres para que una petición antigua no cierre una sesión nueva.
let shieldTransitionQueue = Promise.resolve();

function queueShieldTransition(task) {
  const next = shieldTransitionQueue.then(task, task);
  shieldTransitionQueue = next.catch(error => {
    console.error("Foxy's Shield: error en transición de sesión:", error);
  });
  return next;
}

function createShieldSignalId() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, c => {
    const r = Math.random() * 16 | 0;
    return (c === "x" ? r : (r & 3 | 8)).toString(16);
  });
}

function openShieldActivitySession(courseCode, sectionName) {
  return queueShieldTransition(async () => {
    if (!currentProfile || currentProfile.is_admin || document.hidden) return null;
    const code = String(courseCode || "").trim().toUpperCase();
    if (!code || code === "PORTAL") return null;
    // No abrir una segunda sesión si ya existe una para el curso actual.
    if (shieldSessionId) return shieldSessionId;
    const { data, error } = await supabase.rpc("shield_open_activity_session", {
      p_course_code: code,
      p_section_name: sectionName || null
    });
    if (error || !data) {
      console.error("Foxy's Shield: no se pudo abrir la sesión:", error);
      return null;
    }
    // La pestaña pudo ocultarse mientras esperaba la respuesta. En ese caso se cierra
    // inmediatamente y nunca queda una sesión contando en segundo plano.
    if (document.hidden || !currentProfile || currentProfile.is_admin) {
      await supabase.rpc("shield_close_activity_session", { p_session_id: data });
      return null;
    }
    shieldSessionId = data;
    return data;
  });
}

async function sendShieldActivitySignal(signalType) {
  if (!currentProfile || currentProfile.is_admin || document.hidden) return;
  if (!["academic", "media_playing", "media_paused", "media_stopped"].includes(signalType)) return;

  // No abrir una sesión de Shield al entrar al curso.
  // Se crea únicamente cuando llega una señal real desde el contenido académico
  // o desde un reproductor educativo.
  if (!shieldSessionId) {
    // Las señales de pausa/detención no deben crear una sesión por sí solas.
    if (!["academic", "media_playing"].includes(signalType)) return;
    if (!currentCourseCode || currentCourseCode === "PORTAL") return;
    await openShieldActivitySession(
      currentCourseCode,
      currentCourseTitle || currentCourseCode
    );
  }

  if (!shieldSessionId || document.hidden) return;
  const sessionId = shieldSessionId;
  const { error } = await supabase.rpc("shield_receive_activity_signal", {
    p_session_id: sessionId,
    p_signal_id: createShieldSignalId(),
    p_signal_type: signalType
  });
  if (error) console.error("Foxy's Shield: error enviando actividad:", error);
}

function closeShieldActivitySession() {
  return queueShieldTransition(async () => {
    const sessionId = shieldSessionId;
    if (!sessionId || !currentProfile || currentProfile.is_admin) return;
    // Desvincular antes de esperar la red: no se enviarán señales a una sesión que cierra.
    shieldSessionId = null;
    const { error } = await supabase.rpc("shield_close_activity_session", { p_session_id: sessionId });
    if (error) console.error("Foxy's Shield: no se pudo cerrar la sesión:", error);
  });
}

let studyActiveSeconds =
  0;

// Conserva fracciones de segundo entre heartbeats; evita perder hasta
// casi un segundo en cada ciclo de 15 segundos.
let studyActiveMilliseconds =
  0;

// Control de persistencia: evita UPDATE repetidos sin segundos nuevos
// y limita las escrituras ordinarias a una por minuto.
let studyLastSavedSeconds = 0;
let studyLastSaveAt = 0;
let studySaveBusy = false;

let studyLastTick =
  Date.now();

let studyLastInteraction =
  Date.now();

// Registra cuándo el estudiante deja de tener visible la pestaña del portal.
// No identifica la aplicación o página que abrió fuera del portal.
let visibilityEventId = null;
let visibilityEventStartedAt = null;
let visibilityEventBusy = false;


/* ============================================================
   ESTADO DE PROGRESO / CONTINUAR
   ============================================================ */

let progressCache =
  new Map();

let currentCourseCode =
  null;

let currentCourseFile =
  null;

let currentCourseTitle =
  null;

let pendingProgressUpdate =
  null;

let progressSaveBusy =
  false;


/* ============================================================
   UTILIDADES
   ============================================================ */

function escapeHtml(value) {

  return String(
    value ?? ""
  )
  .replace(
    /[&<>"']/g,
    character =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
      }[character])
  );
}


function formatStudyTime(
  totalSeconds
) {

  const seconds =
    Math.max(
      0,
      Number(totalSeconds) || 0
    );

  const hours =
    Math.floor(
      seconds / 3600
    );

  const minutes =
    Math.floor(
      (seconds % 3600) / 60
    );

  if (hours > 0) {

    return `${hours} h ${minutes} min`;
  }

  if (minutes > 0) {

    return `${minutes} min`;
  }

  return `${seconds} s`;
}



function formatRankingMinutes(
  seconds
) {

  const value =
    Math.max(
      0,
      Number(seconds) || 0
    );

  const minutes =
    Math.floor(
      value / 60
    );

  if (
    minutes < 1 &&
    value > 0
  ) {

    return "< 1 min";
  }

  return `${minutes} min`;
}



function formatDateTime(
  value
) {

  if (!value) {

    return "Sin actividad";
  }

  return new Intl.DateTimeFormat(
    "es-DO",
    {
      dateStyle: "medium",
      timeStyle: "short"
    }
  )
  .format(
    new Date(value)
  );
}


function startOfToday() {

  const d =
    new Date();

  d.setHours(
    0,
    0,
    0,
    0
  );

  return d;
}


function startOfLast7Days() {

  const d =
    startOfToday();

  d.setDate(
    d.getDate() - 6
  );

  return d;
}


function localDayKey(
  value
) {

  const d =
    new Date(value);

  return [
    d.getFullYear(),
    String(
      d.getMonth() + 1
    ).padStart(2, "0"),
    String(
      d.getDate()
    ).padStart(2, "0")
  ].join("-");
}


/* ============================================================
   FECHAS RD
   ============================================================ */

function getDominicanDateParts(
  date = new Date()
) {

  const parts =
    new Intl.DateTimeFormat(
      "en-CA",
      {
        timeZone:
          "America/Santo_Domingo",

        year:
          "numeric",

        month:
          "2-digit",

        day:
          "2-digit"
      }
    )
    .formatToParts(
      date
    );

  const result = {};

  for (
    const part
    of parts
  ) {

    if (
      [
        "year",
        "month",
        "day"
      ].includes(
        part.type
      )
    ) {

      result[
        part.type
      ] =
        Number(
          part.value
        );
    }
  }

  return result;
}


function dominicanDateKey(
  date
) {

  const parts =
    getDominicanDateParts(
      date
    );

  return [
    parts.year,
    String(
      parts.month
    ).padStart(2, "0"),
    String(
      parts.day
    ).padStart(2, "0")
  ].join("-");
}


function dominicanDateKeyOffset(
  offsetDays
) {

  const parts =
    getDominicanDateParts();

  const date =
    new Date(
      Date.UTC(
        parts.year,
        parts.month - 1,
        parts.day + offsetDays,
        12
      )
    );

  return [
    date.getUTCFullYear(),
    String(
      date.getUTCMonth() + 1
    ).padStart(2, "0"),
    String(
      date.getUTCDate()
    ).padStart(2, "0")
  ].join("-");
}


function getDominicanWeekdayIndex() {

  const [
    year,
    month,
    day
  ] =
    dominicanDateKeyOffset(0)
      .split("-")
      .map(Number);

  return new Date(
    Date.UTC(
      year,
      month - 1,
      day,
      12
    )
  )
  .getUTCDay();
}


/* ============================================================
   ACTIVIDAD
   ============================================================ */

function markStudyActivity() {
  // Solo los mensajes originados dentro del iframe del curso (o la señal
  // multimedia válida) pueden renovar el tiempo de estudio del curso.
  if (!currentCourseCode || currentCourseCode === "PORTAL") return;

  const now = Date.now();

  // Al comenzar una nueva racha de actividad, iniciar el contador en la
  // primera señal. Los pings posteriores no deben mover studyLastTick,
  // porque eso recorta el intervalo que el heartbeat debe contabilizar.
  if (
    !studyLastInteraction ||
    (now - studyLastInteraction) > STUDY_IDLE_LIMIT_MS
  ) {
    studyLastTick = now;
  }

  studyLastInteraction = now;
}


async function recordPortalVisibilityChange() {

  if (
    !currentProfile ||
    currentProfile.is_admin ||
    visibilityEventBusy
  ) {
    return;
  }

  visibilityEventBusy = true;

  try {
    if (document.hidden) {
      // Evita crear eventos duplicados por cambios rápidos de foco.
      if (visibilityEventId) return;

      const startedAt = new Date().toISOString();
      const { data, error } = await supabase
        .from("study_activity")
        .insert({
          user_id: currentProfile.id,
          course_code: "PORTAL",
          section_name: "VISIBILITY: pestaña del portal oculta",
          active_seconds: 0,
          started_at: startedAt
        })
        .select("id")
        .single();

      if (error) {
        console.error("No se pudo registrar el cambio de pestaña:", error);
        return;
      }

      visibilityEventId = data.id;
      visibilityEventStartedAt = startedAt;
    } else {
      if (visibilityEventId) {
        const eventId = visibilityEventId;
        const startedAt = visibilityEventStartedAt;
        visibilityEventId = null;
        visibilityEventStartedAt = null;

        const awaySeconds = startedAt
          ? Math.max(0, Math.round((Date.now() - new Date(startedAt).getTime()) / 1000))
          : 0;

        const { error } = await supabase
          .from("study_activity")
          .update({
            ended_at: new Date().toISOString(),
            active_seconds: awaySeconds
          })
          .eq("id", eventId)
          .eq("user_id", currentProfile.id);

        if (error) {
          console.error("No se pudo cerrar el registro de cambio de pestaña:", error);
        }
      }
    }
  } finally {
    visibilityEventBusy = false;
  }
}

document.addEventListener(
  "visibilitychange",
  () => {
    studyLastTick = Date.now();
    recordPortalVisibilityChange();

    if (document.hidden) {
      // Persistir el contador acumulado al abandonar la pestaña.
      void saveStudyTime(true);
      // Al ocultar la pestaña, cerrar la sesión Shield: el audio en segundo plano
      // no debe generar tiempo válido.
      closeShieldActivitySession();
    }
    // Al regresar no se inicia tiempo ni se abre una sesión automáticamente.
    // La siguiente interacción académica o reproducción válida abrirá Shield.
  }
);


window.addEventListener("pagehide", () => {
  if (shieldSessionId && currentProfile && !currentProfile.is_admin) {
    const sessionId = shieldSessionId;
    shieldSessionId = null;
    // Best effort only; the server-side inactivity timeout remains authoritative.
    supabase.rpc("shield_close_activity_session", { p_session_id: sessionId });
  }
  if (!visibilityEventId || !currentProfile || currentProfile.is_admin) return;
  // El navegador puede cancelar esta petición al cerrar la página; el panel lo mostrará como registro sin regreso.
  supabase.from("study_activity").update({ ended_at: new Date().toISOString() })
    .eq("id", visibilityEventId)
    .eq("user_id", currentProfile.id);
});


/* ============================================================
   SESIONES DE ESTUDIO
   ============================================================ */

async function closeOldStudySessions() {

  if (
    !currentProfile ||
    currentProfile.is_admin
  ) {

    return;
  }

  await supabase
    .from(
      "study_activity"
    )
    .update({
      ended_at:
        new Date()
          .toISOString()
    })
    .eq(
      "user_id",
      currentProfile.id
    )
    .is(
      "ended_at",
      null
    );
}


async function startStudySession(
  courseCode,
  sectionName
) {

  if (
    !currentProfile ||
    currentProfile.is_admin
  ) {

    return;
  }

  await finishStudySession();

  studyActiveSeconds =
    0;

  studyActiveMilliseconds =
    0;

  studyLastSavedSeconds = 0;
  studyLastSaveAt = 0;

  studyLastTick =
    Date.now();

  // Entrar al curso no es una interacción académica.
  // El primer tiempo válido comienza con una señal real desde el contenido.
  studyLastInteraction =
    0;

  const {
    data,
    error
  } =
    await supabase
      .from(
        "study_activity"
      )
      .insert({
        user_id:
          currentProfile.id,

        course_code:
          courseCode,

        section_name:
          sectionName,

        active_seconds:
          0
      })
      .select(
        "id"
      )
      .single();

  if (error) {

    console.error(
      error
    );

    studySessionId =
      null;

    return;
  }

  studySessionId =
    data.id;
}


async function saveStudyTime(force = false) {

  if (
    !studySessionId ||
    !currentProfile ||
    currentProfile.is_admin ||
    studySaveBusy
  ) {
    return;
  }

  const now = Date.now();
  const secondsToSave = studyActiveSeconds;

  if (secondsToSave === studyLastSavedSeconds) return;

  if (
    !force &&
    studyLastSaveAt > 0 &&
    (now - studyLastSaveAt) < STUDY_SAVE_INTERVAL_MS
  ) {
    return;
  }

  const sessionId = studySessionId;
  const userId = currentProfile.id;
  studySaveBusy = true;

  try {
    const { error } = await supabase
      .from("study_activity")
      .update({ active_seconds: secondsToSave })
      .eq("id", sessionId)
      .eq("user_id", userId);

    if (error) {
      console.error("No se pudo guardar el tiempo de estudio:", error);
      return;
    }

    studyLastSavedSeconds = secondsToSave;
    studyLastSaveAt = Date.now();
  } finally {
    studySaveBusy = false;
  }
}
/* ============================================================
   FOXY'S SHIELD — INTERVALOS ACADÉMICOS
   Mantiene los eventos pendientes en memoria y reutiliza el mismo
   UUID al reintentar, para que Supabase no duplique un intervalo.
   ============================================================ */

const FOXY_ACADEMIC_QUEUE_KEY = "foxy_academic_segments_v1";
const pendingFoxyAcademicSegments = (() => {
  try {
    const saved = JSON.parse(localStorage.getItem(FOXY_ACADEMIC_QUEUE_KEY) || "[]");
    if (!Array.isArray(saved)) return [];
    return saved.filter(segment =>
      segment &&
      typeof segment.eventId === "string" &&
      typeof segment.userId === "string" &&
      Number.isFinite(Date.parse(segment.startedAt)) &&
      Number.isFinite(Date.parse(segment.endedAt)) &&
      Date.parse(segment.endedAt) > Date.parse(segment.startedAt) &&
      Date.parse(segment.endedAt) - Date.parse(segment.startedAt) <= 20000
    );
  } catch (error) {
    console.warn("Foxy's Shield: no se pudo recuperar la cola local:", error);
    return [];
  }
})();
let foxyAcademicFlushBusy = false;

function persistFoxyAcademicQueue() {
  try {
    localStorage.setItem(
      FOXY_ACADEMIC_QUEUE_KEY,
      JSON.stringify(pendingFoxyAcademicSegments)
    );
  } catch (error) {
    console.error("Foxy's Shield: no se pudo guardar la cola local:", error);
  }
}

function queueFoxyAcademicSegment(startMs, endMs) {
  if (
    !currentProfile ||
    currentProfile.is_admin ||
    !Number.isFinite(startMs) ||
    !Number.isFinite(endMs) ||
    endMs <= startMs
  ) {
    return;
  }

  const durationMs = endMs - startMs;
  if (durationMs > 20000) return;

  pendingFoxyAcademicSegments.push({
    eventId: createShieldSignalId(),
    userId: currentProfile.id,
    startedAt: new Date(startMs).toISOString(),
    endedAt: new Date(endMs).toISOString()
  });
  persistFoxyAcademicQueue();
}

// La RPC de Shield acepta intervalos de hasta 20 segundos. Si un heartbeat
// se retrasa, dividimos el intervalo completo en fragmentos válidos en vez
// de descartar todo lo que exceda los últimos 20 segundos.
function queueFoxyAcademicInterval(startMs, endMs) {
  if (!Number.isFinite(startMs) || !Number.isFinite(endMs) || endMs <= startMs) return;

  const maxSegmentMs = 20000;
  for (let cursor = startMs; cursor < endMs; cursor += maxSegmentMs) {
    queueFoxyAcademicSegment(cursor, Math.min(cursor + maxSegmentMs, endMs));
  }
}

async function flushFoxyAcademicSegments() {
  if (
    foxyAcademicFlushBusy ||
    !currentProfile ||
    currentProfile.is_admin
  ) {
    return;
  }

  foxyAcademicFlushBusy = true;

  try {
    // Procesa solo eventos del usuario autenticado; los de otra cuenta
    // permanecen aislados y no bloquean la cola de este estudiante.
    while (true) {
      const segmentIndex = pendingFoxyAcademicSegments.findIndex(
        item => item.userId === currentProfile.id
      );
      if (segmentIndex < 0) break;

      const segment = pendingFoxyAcademicSegments[segmentIndex];
      const { error } = await supabase.rpc(
        "foxy_record_academic_segment",
        {
          p_event_id: segment.eventId,
          p_started_at: segment.startedAt,
          p_ended_at: segment.endedAt
        }
      );

      if (error) {
        // Conservar el UUID permite reintentar sin duplicar el intervalo.
        console.error(
          "Foxy's Shield: intervalo académico pendiente de reintento:",
          error
        );
        break;
      }

      pendingFoxyAcademicSegments.splice(segmentIndex, 1);
      persistFoxyAcademicQueue();
    }
  } finally {
    foxyAcademicFlushBusy = false;
  }
}

async function finishStudySession() {

  if (
    !studySessionId ||
    !currentProfile ||
    currentProfile.is_admin
  ) {

    studySessionId =
      null;

    return;
  }

  // Vaciar los segmentos académicos pendientes antes de cerrar la sesión.
  // La función RPC original de tres parámetros se mantiene intacta.
  await flushFoxyAcademicSegments();

  const sessionId =
    studySessionId;

  studySessionId =
    null;

  await supabase
    .from(
      "study_activity"
    )
    .update({
      active_seconds:
        studyActiveSeconds,

      ended_at:
        new Date()
          .toISOString()
    })
    .eq(
      "id",
      sessionId
    )
    .eq(
      "user_id",
      currentProfile.id
    );

  studyActiveSeconds =
    0;

  studyActiveMilliseconds =
    0;

  studyLastSavedSeconds = 0;
  studyLastSaveAt = 0;
}


let studyHeartbeatBusy = false;

setInterval(

  async () => {

    if (studyHeartbeatBusy) return;

    studyHeartbeatBusy = true;

    try {
      const now = Date.now();
      const previousTick = studyLastTick;
      studyLastTick = now;

      if (!studySessionId) {
        return;
      }

      if (
        !document.hidden &&
        currentCourseCode &&
        currentCourseCode !== "PORTAL" &&
        studyLastInteraction > 0 &&
        (now - studyLastInteraction) <= STUDY_IDLE_LIMIT_MS
      ) {
        // No contar el tiempo anterior a la primera interacción real.
        // El contador histórico conserva todo el intervalo válido transcurrido;
        // Shield recibe ese mismo intervalo dividido en segmentos de <=20 s.
        // Si la última señal sigue dentro del límite de actividad,
        // contabilizar el intervalo completo desde el heartbeat anterior.
        // markStudyActivity() ya ajusta studyLastTick al inicio de una
        // nueva racha, por lo que no se necesita recortarlo en cada ping.
        const segmentStart = previousTick;
        const segmentEnd = now;
        const durationMs = Math.max(0, segmentEnd - segmentStart);

        if (durationMs > 0) {
          studyActiveMilliseconds += durationMs;
          studyActiveSeconds = Math.floor(studyActiveMilliseconds / 1000);

          queueFoxyAcademicInterval(
            segmentStart,
            segmentEnd
          );
        }
      }

      // Guardar el contador histórico sin esperar a que la cola de Shield
      // termine sus RPC. La cola se procesa en paralelo y conserva los UUID
      // pendientes para reintentar sin duplicar intervalos.
      void flushFoxyAcademicSegments().catch(error => {
        console.error("Foxy's Shield: error inesperado procesando la cola académica:", error);
      });
      await saveStudyTime();

    } catch (error) {
      console.error(
        "Foxy's Shield: error en heartbeat académico:",
        error
      );
    } finally {
      studyHeartbeatBusy = false;
    }

  },

  STUDY_HEARTBEAT_MS

);


/* ============================================================
   CARGAR PUNTOS GUARDADOS
   ============================================================ */

async function loadProgressCache() {

  progressCache =
    new Map();

  if (
    !currentProfile ||
    currentProfile.is_admin
  ) {

    return;
  }

  const {
    data,
    error
  } =
    await supabase
      .from(
        "course_progress"
      )
      .select(
        "user_id,course_code,completed_items,total_items,last_section,last_file,last_position,updated_at"
      )
      .eq(
        "user_id",
        currentProfile.id
      );

  if (error) {

    console.error(
      "Error cargando puntos guardados:",
      error
    );

    return;
  }

  for (
    const row
    of data || []
  ) {

    progressCache.set(
      row.course_code,
      row
    );
  }
}


async function getCourseProgress(
  courseCode
) {

  if (
    progressCache.has(
      courseCode
    )
  ) {

    return progressCache.get(
      courseCode
    );
  }

  const {
    data,
    error
  } =
    await supabase
      .from(
        "course_progress"
      )
      .select(
        "user_id,course_code,completed_items,total_items,last_section,last_file,last_position,updated_at"
      )
      .eq(
        "user_id",
        currentProfile.id
      )
      .eq(
        "course_code",
        courseCode
      )
      .maybeSingle();

  if (error) {

    console.error(
      error
    );

    return null;
  }

  if (data) {

    progressCache.set(
      courseCode,
      data
    );
  }

  return data;
}


/* ============================================================
   GUARDAR ÚLTIMO PUNTO
   ============================================================ */

function queueCourseProgress(
  update
) {

  if (
    !currentProfile ||
    currentProfile.is_admin ||
    !update?.courseCode
  ) {

    return;
  }

  pendingProgressUpdate = {
    ...update
  };
}


async function flushCourseProgress() {

  if (
    progressSaveBusy ||
    !pendingProgressUpdate ||
    !currentProfile ||
    currentProfile.is_admin
  ) {

    return;
  }

  progressSaveBusy =
    true;

  const update =
    pendingProgressUpdate;

  pendingProgressUpdate =
    null;

  try {

    const existing =
      progressCache.get(
        update.courseCode
      );

    const payload = {

      user_id:
        currentProfile.id,

      course_code:
        update.courseCode,

      last_section:
        update.section ||
        existing?.last_section ||
        null,

      last_file:
        update.file ||
        existing?.last_file ||
        null,

      last_position:
        Math.max(
          0,
          Math.min(
            100,
            Number(
              update.position
            ) || 0
          )
        ),

      completed_items:
        Math.max(
          0,
          Number(
            update.completedItems
          ) || 0
        ),

      total_items:
        Math.max(
          0,
          Number(
            update.totalItems
          ) || 0
        ),

      updated_at:
        new Date()
          .toISOString()

    };

    const {
      data,
      error
    } =
      await supabase
        .from(
          "course_progress"
        )
        .upsert(
          payload,
          {
            onConflict:
              "user_id,course_code"
          }
        )
        .select(
          "user_id,course_code,completed_items,total_items,last_section,last_file,last_position,updated_at"
        )
        .single();

    if (error) {

      console.error(
        "No se pudo guardar dónde se quedó:",
        error
      );

      return;
    }

    progressCache.set(
      update.courseCode,
      data
    );

  } finally {

    progressSaveBusy =
      false;
  }
}


setInterval(
  flushCourseProgress,
  5000
);


/* ============================================================
   FOXY'S SHIELD — PANEL DEL ESTUDIANTE
   ============================================================ */

function ensureShieldCard() {
  if ($("foxyShieldCard")) return;

  const card = document.createElement("section");
  card.id = "foxyShieldCard";
  card.style.cssText = `
    margin:18px 0 22px;padding:20px;border-radius:20px;
    border:1px solid rgba(59,130,246,.30);
    background:linear-gradient(135deg,rgba(10,35,75,.96),rgba(12,57,105,.88));
    color:#f8fafc;box-sizing:border-box;width:100%;
  `;
  card.innerHTML = `<div id="foxyShieldContent">Cargando Foxy's Shield...</div>`;

  const welcome = $("welcomeTitle")?.parentElement;
  if (welcome?.parentElement) {
    welcome.parentElement.classList.add("foxy-overview-layout");
    welcome.parentElement.insertBefore(card, welcome.nextSibling);
  } else {
    $("portalView")?.prepend(card);
  }
}

function renderShieldChart(history, currentPoints) {
  const rows = [...(history || [])].reverse();
  const values = rows.map(row => Number(row.points_after)).filter(Number.isFinite);
  if (!values.length || values[values.length - 1] !== currentPoints) values.push(currentPoints);
  const points = values.slice(-20);
  const width = 560, height = 150, pad = 12;
  const coords = points.map((value, index) => {
    const x = pad + (points.length <= 1 ? (width - 2 * pad) : index * (width - 2 * pad) / (points.length - 1));
    const y = height - pad - (Math.max(0, Math.min(100, value)) / 100) * (height - 2 * pad);
    return `${x},${y}`;
  }).join(" ");
  const last = points[points.length - 1] ?? currentPoints;
  return `
    <div style="margin-top:16px;padding:12px;border-radius:14px;background:rgba(2,12,27,.28);">
      <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;">
        <strong>📈 Evolución de tu escudo</strong><span style="opacity:.75;font-size:12px;">Últimos movimientos</span>
      </div>
      <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Gráfico de evolución de puntos del escudo" style="display:block;width:100%;height:auto;margin-top:8px;">
        <line x1="12" y1="12" x2="548" y2="12" stroke="rgba(255,255,255,.12)"/>
        <line x1="12" y1="75" x2="548" y2="75" stroke="rgba(255,255,255,.12)"/>
        <line x1="12" y1="138" x2="548" y2="138" stroke="rgba(255,255,255,.12)"/>
        <polyline points="${coords}" fill="none" stroke="#60a5fa" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="${coords.split(" ").at(-1)?.split(",")[0] || 548}" cy="${height-pad-(Math.max(0,Math.min(100,last))/100)*(height-2*pad)}" r="5" fill="#bfdbfe"/>
      </svg>
      <div style="display:flex;justify-content:space-between;font-size:11px;opacity:.7;"><span>0 puntos</span><span>50</span><span>100 puntos</span></div>
    </div>`;
}

async function loadFoxyShieldPanel() {
  if (!currentProfile || currentProfile.is_admin || !currentProfile.is_active) return;
  ensureShieldCard();
  const target = $("foxyShieldContent");
  if (!target) return;

  const userId = currentProfile.id;
  const [shieldResult, historyResult] = await Promise.all([
    supabase.from("student_shields")
      .select("points,partial_study_seconds,is_depleted,last_calculated_at")
      .eq("user_id", userId).maybeSingle(),
    supabase.from("shield_history")
      .select("points_change,points_after,event_type,created_at")
      .eq("user_id", userId).order("created_at", { ascending: false }).limit(20)
  ]);

  if (shieldResult.error || historyResult.error) {
    console.error("Foxy's Shield: no se pudo cargar el panel:", shieldResult.error || historyResult.error);
    target.innerHTML = `<strong>🛡️ Foxy's Shield</strong><p style="margin-bottom:0;opacity:.85;">No se pudieron cargar tus puntos. Comprueba los permisos de lectura de student_shields y shield_history para el estudiante autenticado.</p>`;
    return;
  }

  const shield = shieldResult.data;
  if (!shield) {
    target.innerHTML = `<strong>🛡️ Foxy's Shield</strong><p style="margin-bottom:0;">Tu escudo todavía no tiene un registro inicial. Pide al administrador que revise tu activación.</p>`;
    return;
  }

  const points = Math.max(0, Math.min(100, Number(shield.points) || 0));
  const partial = Math.max(0, Number(shield.partial_study_seconds) || 0);
  const progress = Math.min(100, partial / 1200 * 100);
  const depleted = !!shield.is_depleted;
  const status = depleted ? "Escudo agotado" : points >= 100 ? "Escudo al máximo" : "Escudo activo";
  target.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;">
      <div><div style="font-size:21px;font-weight:850;">🛡️ Foxy's Shield</div>
        <div style="margin-top:5px;opacity:.8;font-size:13px;">Tu protección mientras estudias.</div></div>
      <span style="padding:6px 11px;border-radius:999px;background:${depleted ? "rgba(239,68,68,.22)" : "rgba(34,197,94,.16)"};font-size:12px;font-weight:750;">${status}</span>
    </div>
    <div style="display:flex;align-items:end;gap:10px;margin-top:18px;">
      <div style="font-size:42px;line-height:1;font-weight:900;">${points.toFixed(2)}</div>
      <div style="padding-bottom:4px;opacity:.75;">/ 100 puntos</div>
    </div>
    <div style="height:13px;margin-top:12px;border-radius:99px;background:rgba(255,255,255,.13);overflow:hidden;">
      <div style="height:100%;width:${points}%;border-radius:99px;background:linear-gradient(90deg,#2563eb,#38bdf8);"></div>
    </div>
    <div style="margin-top:16px;padding:13px;border-radius:13px;background:rgba(255,255,255,.07);">
      <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;"><strong>🎁 Próxima recompensa</strong><strong>${Math.floor(partial / 60)} / 20 min</strong></div>
      <div style="height:8px;margin-top:9px;border-radius:99px;background:rgba(255,255,255,.13);overflow:hidden;"><div style="height:100%;width:${progress}%;background:#22c55e;"></div></div>
      <div style="font-size:12px;opacity:.78;margin-top:7px;">Cada 20 minutos de estudio válido: +5 puntos (sin superar 100).</div>
    </div>
    ${renderShieldChart(historyResult.data || [], points)}
    <div style="font-size:11px;opacity:.62;margin-top:10px;">Actualizado: ${formatDateTime(shield.last_calculated_at)}</div>
  `;
}


/* ============================================================
   RACHA
   ============================================================ */

function ensureMotivationCard() {

  if (
    $("motivationCard")
  ) {

    return;
  }

  const card =
    document.createElement(
      "section"
    );

  card.id =
    "motivationCard";

  card.style.cssText = `
    margin:18px 0 22px;
    padding:20px;
    border-radius:20px;
    border:1px solid rgba(251,191,36,.22);
    background:
      linear-gradient(
        135deg,
        rgba(245,158,11,.08),
        rgba(59,130,246,.08)
      );
  `;

  card.innerHTML = `

    <div id="streakContent">
      Cargando racha...
    </div>

    <div
      style="
        margin:22px 0;
        border-top:
          1px solid rgba(148,163,184,.18);
      "
    ></div>

    <div id="rankingContent">
      Cargando ranking...
    </div>

  `;

  const shield = $("foxyShieldCard");
  if (shield?.parentElement) {
    shield.insertAdjacentElement("afterend", card);
  } else {
    $("portalView")?.append(card);
  }
}


async function loadStreak() {

  if (
    !currentProfile ||
    currentProfile.is_admin
  ) {

    return;
  }

  ensureMotivationCard();

  const since =
    new Date(
      Date.now() -
      120 *
      24 *
      60 *
      60 *
      1000
    );

  const {
    data
  } =
    await supabase
      .from(
        "study_activity"
      )
      .select(
        "started_at,active_seconds,course_code"
      )
      .eq(
        "user_id",
        currentProfile.id
      )
      .neq(
        "course_code",
        "PORTAL"
      )
      .gte(
        "started_at",
        since.toISOString()
      );

  const studiedDays =
    new Set();

  for (
    const row
    of data || []
  ) {

    if (
      Number(
        row.active_seconds
      ) > 0
    ) {

      studiedDays.add(
        dominicanDateKey(
          new Date(
            row.started_at
          )
        )
      );
    }
  }

  const today =
    dominicanDateKeyOffset(
      0
    );

  let streak =
    0;

  let offset =
    studiedDays.has(
      today
    )
      ? 0
      : -1;

  while (
    studiedDays.has(
      dominicanDateKeyOffset(
        offset
      )
    )
  ) {

    streak += 1;
    offset -= 1;
  }

  const weekday =
    getDominicanWeekdayIndex();

  const mondayDistance =
    (
      weekday + 6
    ) % 7;

  const labels =
    [
      "L",
      "M",
      "X",
      "J",
      "V",
      "S",
      "D"
    ];

  let weekDays =
    0;

  const weekHtml =
    labels
      .map(
        (
          label,
          index
        ) => {

          const dayOffset =
            index -
            mondayDistance;

          const studied =
            studiedDays.has(
              dominicanDateKeyOffset(
                dayOffset
              )
            );

          if (
            studied &&
            dayOffset <= 0
          ) {

            weekDays += 1;
          }

          return `

            <div
              style="
                flex:1;
                text-align:center;
              "
            >

              <div
                style="
                  font-size:12px;
                  opacity:.7;
                "
              >
                ${label}
              </div>

              <div
                style="
                  width:34px;
                  height:34px;
                  margin:6px auto 0;
                  border-radius:50%;
                  display:flex;
                  align-items:center;
                  justify-content:center;
                  background:rgba(148,163,184,.1);
                "
              >
                ${
                  studied
                    ? "✅"
                    : dayOffset > 0
                      ? "·"
                      : "—"
                }
              </div>

            </div>

          `;
        }
      )
      .join("");

  $("streakContent").innerHTML = `

    <div
      style="
        display:flex;
        justify-content:space-between;
        gap:14px;
        flex-wrap:wrap;
      "
    >

      <div>
        <div
          style="
            font-size:20px;
            font-weight:800;
          "
        >
          🔥 Tu racha
        </div>

        <div
          style="
            opacity:.8;
            margin-top:5px;
          "
        >
          Cada día que estudias mantiene tu racha.
        </div>
      </div>

      <div style="text-align:right;">
        <div
          style="
            font-size:28px;
            font-weight:900;
          "
        >
          ${streak}
        </div>

        <div
          style="
            font-size:12px;
            opacity:.75;
          "
        >
          ${
            streak === 1
              ? "día seguido"
              : "días seguidos"
          }
        </div>
      </div>

    </div>

    <div
      style="
        display:flex;
        margin-top:18px;
        gap:4px;
      "
    >
      ${weekHtml}
    </div>

    <div
      style="
        margin-top:12px;
        font-size:13px;
      "
    >
      📅 Esta semana:
      <strong>
        ${weekDays} días
      </strong>
      con estudio.
    </div>

  `;
}


/* ============================================================
   RANKING
   ============================================================ */

async function loadWeeklyRanking() {

  if (
    !currentProfile ||
    currentProfile.is_admin
  ) {

    return;
  }

  ensureMotivationCard();

  const {
    data,
    error
  } =
    await supabase.rpc(
      "get_weekly_study_ranking"
    );

  if (error) {

    $("rankingContent").innerHTML =
      "No se pudo cargar el ranking.";

    return;
  }

  const ranking =
    (data || [])
      .map(
        (
          row,
          index
        ) => ({
          ...row,
          position:
            index + 1
        })
      );

  const me =
    ranking.find(
      row =>
        row.user_id ===
        currentProfile.id
    );

  const medal =
    position =>
      position === 1
        ? "🥇"
        : position === 2
          ? "🥈"
          : position === 3
            ? "🥉"
            : `${position}.`;

  let rows =
    ranking
      .slice(
        0,
        10
      )
      .map(
        row => {

          const isMe =
            row.user_id ===
            currentProfile.id;

          return `

            <div
              style="
                display:grid;
                grid-template-columns:
                  42px minmax(0,1fr) auto;
                gap:8px;
                align-items:center;
                padding:11px 10px;
                margin-top:7px;
                border-radius:12px;
                background:${
                  isMe
                    ? "rgba(59,130,246,.15)"
                    : "rgba(15,23,42,.20)"
                };
              "
            >

              <strong>
                ${medal(
                  row.position
                )}
              </strong>

              <div
                style="
                  overflow:hidden;
                  text-overflow:ellipsis;
                  white-space:nowrap;
                "
              >
                ${escapeHtml(
                  row.display_name ||
                  "Estudiante"
                )}
                ${
                  isMe
                    ? " ← Tú"
                    : ""
                }
              </div>

              <strong>
                ${formatRankingMinutes(
                  row.active_seconds
                )}
              </strong>

            </div>

          `;
        }
      )
      .join("");

  if (
    me &&
    me.position > 10
  ) {

    rows += `

      <div
        style="
          display:grid;
          grid-template-columns:
            42px minmax(0,1fr) auto;
          gap:8px;
          margin-top:12px;
          padding:11px 10px;
          border-radius:12px;
          background:rgba(59,130,246,.15);
        "
      >

        <strong>
          ${me.position}.
        </strong>

        <div>
          ${escapeHtml(
            me.display_name
          )}
          ← Tú
        </div>

        <strong>
          ${formatRankingMinutes(
            me.active_seconds
          )}
        </strong>

      </div>

    `;
  }

  $("rankingContent").innerHTML = `

    <div
      style="
        display:flex;
        justify-content:space-between;
        gap:12px;
      "
    >

      <div>

        <div
          style="
            font-size:20px;
            font-weight:800;
          "
        >
          🏆 Ranking semanal
        </div>

        <div
          style="
            opacity:.8;
            margin-top:5px;
          "
        >
          Ranking por minutos de estudio.
        </div>

      </div>

      ${
        me
          ? `
              <strong
                style="
                  font-size:22px;
                "
              >
                #${me.position}
              </strong>
            `
          : ""
      }

    </div>

    <div style="margin-top:14px;">
      ${rows}
    </div>

  `;
}


async function loadMotivationPanel() {

  await Promise.all([
    loadStreak(),
    loadWeeklyRanking()
  ]);
}


/* ============================================================
   LOGIN / VISTAS
   ============================================================ */

function setAuthTab(
  mode
) {

  const login =
    mode === "login";

  $("loginForm")
    .classList
    .toggle(
      "hidden",
      !login
    );

  $("signupForm")
    .classList
    .toggle(
      "hidden",
      login
    );

  $("loginTab")
    .classList
    .toggle(
      "active",
      login
    );

  $("signupTab")
    .classList
    .toggle(
      "active",
      !login
    );
}


$("loginTab").onclick =
  () =>
    setAuthTab(
      "login"
    );


$("signupTab").onclick =
  () =>
    setAuthTab(
      "signup"
    );



function showOnly(
  view
) {

  [
    "authView",
    "pendingView",
    "portalView"
  ]
  .forEach(
    id =>
      $(id)
        .classList
        .add(
          "hidden"
        )
  );

  $(view)
    .classList
    .remove(
      "hidden"
    );

  createFoxyMascot(
    view === "portalView"
  );
}


/* ============================================================
   FOXY — MASCOTA FLOTANTE
   ============================================================ */

function createFoxyMascot(
  visible = true
) {

  let mascot =
    document.getElementById(
      "foxyFloatingMascot"
    );

  if (!mascot) {

    const style =
      document.createElement("style");

    style.id =
      "foxyFloatingMascotStyle";

    style.textContent = `

      #foxyFloatingMascot {
        position: fixed;
        right: 14px;
        bottom: 12px;
        width: 125px;
        height: 165px;
        z-index: 9999;
        border: 0;
        padding: 0;
        background: transparent;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        animation: foxyFloat 3s ease-in-out infinite;
        transition: transform .2s ease;
      }

      #foxyFloatingMascot:hover {
        transform: scale(1.06);
      }

      #foxyFloatingMascot img {
        width: 100%;
        height: 100%;
        object-fit: contain;
        display: block;
        pointer-events: none;
      }

      #foxyFloatingMascot .foxy-message {
        position: absolute;
        right: 90px;
        bottom: 110px;
        width: max-content;
        max-width: 170px;
        padding: 9px 12px;
        border-radius: 14px;
        background: #0866d8;
        color: white;
        font-size: 12px;
        font-weight: 700;
        box-shadow: 0 4px 16px #0004;
      }

      @keyframes foxyFloat {
        0%, 100% {
          transform: translateY(0);
        }
        50% {
          transform: translateY(-7px);
        }
      }

      @media(max-width:600px) {
        #foxyFloatingMascot {
          width: 95px;
          height: 130px;
          right: 5px;
          bottom: 8px;
        }
      }

    `;

    document.head.appendChild(style);

    mascot =
      document.createElement("button");

    mascot.id =
      "foxyFloatingMascot";

    mascot.type =
      "button";

    mascot.setAttribute(
      "aria-label",
      "Abrir Foxy's Chunk Quest"
    );

    mascot.innerHTML = `
      <img
        src="./foxy-mascot.gif"
        alt="Foxy, mascota de Learn English with Joan"
      >
      <span class="foxy-message">
        ¡Vamos a aprender!
      </span>
    `;

    mascot.addEventListener(
      "click",
      () => openCourse("FOXYQUEST")
    );

    document.body.appendChild(mascot);
  }

  mascot.style.display =
    visible ? "flex" : "none";
}



/* ============================================================
   PERFIL
   ============================================================ */

async function getProfile(
  userId
) {

  const {
    data,
    error
  } =
    await supabase
      .from(
        "profiles"
      )
      .select(
        "id,email,display_name,is_admin,is_active,activated_at,auto_blocked,blocked_at,blocked_reason"
      )
      .eq(
        "id",
        userId
      )
      .single();

  if (error) {

    throw error;
  }

  return data;
}


function showInactiveAccount(
  profile
) {

  showOnly(
    "pendingView"
  );

  if (
    !profile?.auto_blocked
  ) {

    return;
  }

  $("pendingView").innerHTML = `

    <div
      class="panel"
      style="
        max-width:720px;
        margin:40px auto;
        text-align:center;
        padding:28px 22px;
        overflow:hidden;
      "
    >

      <div
        style="
          display:flex;
          justify-content:center;
          align-items:center;
          margin:0 auto 12px;
        "
      >
        <img
          src="./foxy-shield-sad.gif"
          alt="Foxy llorando porque el Foxy's Shield se ha agotado"
          style="
            display:block;
            width:min(230px, 70vw);
            height:auto;
            object-fit:contain;
          "
        >
      </div>

      <h2>
        🛡️ Tu acceso ha sido bloqueado
      </h2>

      <p>
        Tu Foxy's Shield ha llegado a
        <strong>0 puntos</strong> debido a la inactividad.
      </p>

      <p>
        Para recuperar el acceso a tus cursos, comunícate con tu profesor.
        El administrador deberá reactivar tu cuenta.
      </p>

    </div>

  `;
}


/* ============================================================
   PERMISOS DE CURSOS
   ============================================================ */

async function getMyCourseAccess() {

  const {
    data,
    error
  } =
    await supabase
      .from(
        "course_access"
      )
      .select(
        "course_code"
      )
      .eq(
        "user_id",
        currentProfile.id
      );

  if (error) {

    return new Set();
  }

  return new Set(
    (data || [])
      .map(
        row =>
          row.course_code
      )
  );
}


/* ============================================================
   MOSTRAR ÚLTIMO PUNTO EN CADA CURSO
   ============================================================ */

function getSavedPlaceText(
  course,
  progress
) {

  if (!progress) {

    return null;
  }


  if (
    course.code ===
    "VERBS5000" &&
    Number(
      progress.completed_items
    ) > 0
  ) {

    return `Verbo ${progress.completed_items} / 5000`;
  }


  if (
    course.code ===
    "LISTENING" &&
    progress.last_file
  ) {

    return (
      LISTENING_TITLES[
        progress.last_file
      ] ||
      progress.last_section ||
      "Listening"
    );
  }


  if (
    course.code ===
    "SPEAKING" &&
    progress.last_file
  ) {

    return (
      SPEAKING_TITLES[
        progress.last_file
      ] ||
      progress.last_section ||
      "Speaking"
    );
  }


  if (
    progress.last_section
  ) {

    return progress.last_section;
  }


  return null;
}


/* ============================================================
   TARJETAS DE CURSOS
   ============================================================ */

function courseCardHtml(
  course,
  accessSet
) {

  const allowed =
    currentProfile?.is_admin ||
    accessSet.has(
      course.code
    );

  if (!allowed) {
  return "";
}
  
  const progress =
    !currentProfile?.is_admin
      ? progressCache.get(
          course.code
        )
      : null;

  const savedPlace =
    getSavedPlaceText(
      course,
      progress
    );

  return `

    <article
      class="course-card"
    >

      <span class="status active">
        ${escapeHtml(
          course.badge
        )}
      </span>

      <h3>
        ${escapeHtml(
          course.title
        )}
      </h3>

      <p>
        ${escapeHtml(
          course.description
        )}
      </p>


      ${
        allowed &&
        savedPlace

          ? `

              <div
                class="course-last-place"
              >

                <strong>
                  📍 Donde te quedaste
                </strong>

                ${escapeHtml(
                  savedPlace
                )}

              </div>

            `

          : ""
      }


      ${
        allowed

          ? `

              <div
                class="course-buttons"
              >

                <button
                  class="
                    primary
                    open-course
                  "
                  data-code="${course.code}"
                >
                  Abrir curso
                </button>

                ${
                  savedPlace

                    ? `

                        <button
                          class="
                            primary
                            continue-course
                          "
                          data-code="${course.code}"
                        >
                          ▶ Continuar
                        </button>

                      `

                    : ""
                }

              </div>

            `

          : `

              <span
                class="status pending"
              >
                Sin acceso asignado
              </span>

            `
      }

    </article>

  `;
}


async function renderCourses() {

  const accessSet =
    await getMyCourseAccess();

  const grammar =
    COURSES.filter(
      course =>
        course.type ===
        "grammar"
    );

  const extra =
    COURSES.filter(
      course =>
        course.type ===
        "extra"
    );

  const labs =
    COURSES.filter(
      course =>
        course.type ===
        "lab"
    );

  const grammarGrid =
    $("grammarGrid");

  const courseGrid =
    $("courseGrid");

  const labGrid =
    $("labGrid");


  if (grammarGrid) {

    grammarGrid.innerHTML =
      grammar
        .map(
          course =>
            courseCardHtml(
              course,
              accessSet
            )
        )
        .join("");
  }


  if (courseGrid) {

    courseGrid.innerHTML =
      extra
        .map(
          course =>
            courseCardHtml(
              course,
              accessSet
            )
        )
        .join("");
  }


  if (labGrid) {

    labGrid.innerHTML =
      labs
        .map(
          course =>
            courseCardHtml(
              course,
              accessSet
            )
        )
        .join("");

  } else if (
    courseGrid &&
    labs.length
  ) {

    courseGrid.insertAdjacentHTML(
      "beforeend",
      labs
        .map(
          course =>
            courseCardHtml(
              course,
              accessSet
            )
        )
        .join("")
    );
  }


  document
    .querySelectorAll(
      ".open-course"
    )
    .forEach(
      button => {

        button.onclick =
          () =>
            openCourse(
              button.dataset.code,
              false
            );

      }
    );


  document
    .querySelectorAll(
      ".continue-course"
    )
    .forEach(
      button => {

        button.onclick =
          () =>
            openCourse(
              button.dataset.code,
              true
            );

      }
    );
}


/* ============================================================
   ABRIR CURSO / CONTINUAR
   ============================================================ */

async function openCourse(
  courseCode,
  resume = false
) {

  const course =
    COURSES.find(
      item =>
        item.code ===
        courseCode
    );

  if (!course) {

    return;
  }

  if (
    !currentProfile.is_admin
  ) {

    const access =
      await getMyCourseAccess();

    if (
      !access.has(
        courseCode
      )
    ) {

      alert(
        "No tienes acceso autorizado a este curso."
      );

      return;
    }
  }

  const progress =
    resume
      ? await getCourseProgress(
          courseCode
        )
      : null;

  let fileName =
    course.file;

  if (
    resume &&
    courseCode ===
      "LISTENING" &&
    progress?.last_file &&
    LISTENING_FILES.has(
      progress.last_file
    )
  ) {

    fileName =
      progress.last_file;
  }

  if (
    resume &&
    courseCode ===
      "SPEAKING" &&
    progress?.last_file &&
    SPEAKING_FILES.has(
      progress.last_file
    )
  ) {

    fileName =
      progress.last_file;
  }

  currentCourseCode =
    courseCode;

  currentCourseFile =
    fileName;

  currentCourseTitle =
    course.title;

  // Poner en azul oscuro toda la pantalla, incluidos los laterales.
  document.documentElement.classList.add("course-open");
  document.body.classList.add("course-open");

  $("courseView")
    .classList
    .remove(
      "hidden"
    );
// Ocultar a Foxy al entrar al curso.
const foxyMascot =
  document.getElementById("foxyFloatingMascot");

if (foxyMascot) {
  foxyMascot.style.display = "none";
}
  await startStudySession(
    courseCode,
    resume &&
    progress?.last_section
      ? progress.last_section
      : course.title
  );

  // Foxy's Shield abrirá su sesión al recibir la primera señal académica válida.
  await loadPrivateCourseFile(
    fileName,
    course.title,
    courseCode,
    progress
  );
}


/* ============================================================
   CARGAR CURSO PRIVADO
   ============================================================ */

async function loadPrivateCourseFile(
  fileName,
  titleText,
  courseCode,
  restoreProgress = null
) {

  $("courseStatus").textContent =
    "Cargando contenido privado...";


  const {
    data,
    error
  } =
    await supabase.storage
      .from(
        "courses"
      )
      .download(
        fileName
      );

  if (error) {

    console.error(
      error
    );

    $("courseStatus").textContent =
      "No se pudo abrir el contenido.";

    return;
  }

  let htmlText =
    await data.text();

  htmlText =
    preparePrivateCourseHtml(
      htmlText,
      fileName,
      courseCode
    );

  const frame =
    $("courseFrame");

  frame.setAttribute(
    "allow",
    "microphone"
  );

  frame.removeAttribute(
    "src"
  );

  frame.onload =
    () => {

      if (
        restoreProgress
      ) {

        setTimeout(
          () => {

            frame.contentWindow
              ?.postMessage(
                {
                  type:
                    "RESTORE_COURSE_PROGRESS",

                  section:
                    restoreProgress
                      .last_section ||
                    "",

                  position:
                    Number(
                      restoreProgress
                        .last_position
                    ) || 0,

                  completedItems:
                    Number(
                      restoreProgress
                        .completed_items
                    ) || 0

                },
                "*"
              );

          },
          500
        );
      }
    };

  frame.srcdoc =
    htmlText;

  $("courseStatus").textContent =
    restoreProgress
      ? "Continuando donde te quedaste"
      : "Curso cargado";
}


/* ============================================================
   SEGUIMIENTO DENTRO DE CADA CURSO
   ============================================================ */

function preparePrivateCourseHtml(
  htmlText,
  currentFile,
  courseCode
) {

  const parser =
    new DOMParser();

  const doc =
    parser.parseFromString(
      htmlText,
      "text/html"
    );


  if (
    LISTENING_FILES.has(
      currentFile
    )
  ) {

    doc
      .querySelectorAll(
        "a[href]"
      )
      .forEach(
        link => {

          const href =
            (
              link.getAttribute(
                "href"
              ) || ""
            )
            .trim()
            .split("?")[0]
            .split("#")[0]
            .replace(
              /^\.\//,
              ""
            );

          const file =
            href
              .split("/")
              .pop();

          if (
            !LISTENING_FILES.has(
              file
            )
          ) {

            return;
          }

          link.setAttribute(
            "href",
            "#"
          );

          link.setAttribute(
            "data-private-listening-file",
            file
          );
        }
      );
  }


  // En English Collocations, aclara los títulos de sección (por ejemplo, MAKE)
  // para que se lean sobre el fondo azul oscuro. No cambia tarjetas ni controles.
  if (courseCode === "COLLOCATIONS") {
    const collocationsHeadingFix = doc.createElement("style");
    collocationsHeadingFix.id = "leoj-collocations-heading-contrast";
    collocationsHeadingFix.textContent = `
      h1, h2, h3, h4, h5, h6,
      .category-title, .section-title, .group-title,
      .collocation-category, .category-heading,
      [class*="category"] h1, [class*="category"] h2,
      [class*="category"] h3, [class*="section"] h2,
      [class*="section"] h3 {
        color: #FFFFFF !important;
      }
    `;
    (doc.head || doc.documentElement).appendChild(collocationsHeadingFix);
  }

  // En English Connectors in Context, hace blancos los encabezados de categoría
  // (por ejemplo, ADICIÓN y CONTRASTE / OPOSICIÓN) para que contrasten con el fondo azul.
  // No modifica las tarjetas, los botones ni los controles.
  if (courseCode === "CONNECTORS") {
    const connectorsHeadingFix = doc.createElement("style");
    connectorsHeadingFix.id = "leoj-connectors-heading-contrast";
    connectorsHeadingFix.textContent = `
      h1, h2, h3, h4, h5, h6,
      .category-title, .section-title, .group-title,
      .category-heading, .section-heading,
      [class*="category"] h1, [class*="category"] h2,
      [class*="category"] h3, [class*="section"] h2,
      [class*="section"] h3 {
        color: #FFFFFF !important;
      }
    `;
    (doc.head || doc.documentElement).appendChild(connectorsHeadingFix);
  }

  // Cambia solo el fondo vacío/general de estos cursos a azul oscuro.
  // Conserva tarjetas, botones, controles, textos y encabezados internos.
  if (
    courseCode === "CHUNKS" ||
    courseCode === "CONNECTORS" ||
    courseCode === "COLLOCATIONS" ||
    courseCode === "SPEAKING"
  ) {
    const generalBlueBackground = doc.createElement("style");
    generalBlueBackground.id = "leoj-general-blue-background";
    generalBlueBackground.textContent = `
      html,
      body {
        background: #071B33 !important;
        background-color: #071B33 !important;
        background-image: none !important;
      }

      /* Solo los contenedores raíz que forman el fondo vacío de la página.
         No se seleccionan tarjetas ni elementos de contenido interiores. */
      body > #root,
      body > #app,
      body > .app,
      body > .page-root,
      body > .page-wrapper,
      body > .site-wrapper,
      body > .main-wrapper,
      body > main#app,
      body > main.page-root {
        background: #071B33 !important;
        background-color: #071B33 !important;
        background-image: none !important;
      }
    `;
    (doc.head || doc.documentElement).appendChild(generalBlueBackground);
  }


  const script =
    doc.createElement(
      "script"
    );

  const safeFile =
    JSON.stringify(
      currentFile
    );

  const safeCode =
    JSON.stringify(
      courseCode
    );


  script.textContent = `

    (function () {

      const COURSE_CODE =
        ${safeCode};

      const CURRENT_FILE =
        ${safeFile};

      let timer =
        null;


      function cleanText(
        element
      ) {

        return String(
          element?.textContent ||
          ""
        )
        .replace(
          /\\s+/g,
          " "
        )
        .trim()
        .slice(
          0,
          160
        );
      }


      function normalize(
        value
      ) {

        return String(
          value || ""
        )
        .replace(
          /\\s+/g,
          " "
        )
        .trim()
        .toLowerCase();
      }


      function lessonCandidates() {

        const topics =
          Array.from(
            document.querySelectorAll(
              "details.topic > summary"
            )
          );

        if (
          topics.length
        ) {

          return topics;
        }


        const summaries =
          Array.from(
            document.querySelectorAll(
              "details > summary"
            )
          );

        if (
          summaries.length
        ) {

          return summaries;
        }


        const headings =
          Array.from(
            document.querySelectorAll(
              "h2,h3"
            )
          );

        if (
          headings.length
        ) {

          return headings;
        }


        return Array.from(
          document.querySelectorAll(
            "h1,h2,h3,h4,h5,h6"
          )
        );
      }


      function currentLesson() {

        const candidates =
          lessonCandidates();

        let current =
          "";


        for (
          const element
          of candidates
        ) {

          const rect =
            element
              .getBoundingClientRect();


          if (
            rect.top <= 180
          ) {

            const text =
              cleanText(
                element
              );


            if (text) {

              current =
                text;
            }

          } else {

            break;
          }
        }


        if (
          !current &&
          candidates[0]
        ) {

          current =
            cleanText(
              candidates[0]
            );
        }


        return current;
      }


      function openParents(
        element
      ) {

        let details =
          element.closest(
            "details"
          );


        while (
          details
        ) {

          details.open =
            true;


          details =
            details.parentElement
              ?.closest(
                "details"
              ) ||
            null;
        }
      }


      function findLesson(
        savedSection
      ) {

        const target =
          normalize(
            savedSection
          );


        if (!target) {

          return null;
        }


        const candidates =
          Array.from(
            document.querySelectorAll(
              "details.topic > summary, details > summary, h1, h2, h3, h4, h5, h6"
            )
          );


        let found =
          candidates.find(
            element =>
              normalize(
                cleanText(
                  element
                )
              ) ===
              target
          );


        if (found) {

          return found;
        }


        return candidates.find(
          element => {

            const text =
              normalize(
                cleanText(
                  element
                )
              );


            return (
              text &&
              (
                text.includes(
                  target
                ) ||
                target.includes(
                  text
                )
              )
            );
          }
        ) || null;
      }


      function restoreExactLesson(
        section
      ) {

        const lesson =
          findLesson(
            section
          );


        if (!lesson) {

          return false;
        }


        openParents(
          lesson
        );


        if (
          lesson.tagName ===
          "SUMMARY" &&
          lesson.parentElement
            ?.tagName ===
          "DETAILS"
        ) {

          lesson.parentElement.open =
            true;
        }


        setTimeout(
          function () {

            lesson.scrollIntoView(
              {
                behavior:
                  "auto",

                block:
                  "start"
              }
            );


            window.scrollBy(
              0,
              -90
            );

          },
          250
        );


        return true;
      }


      function sendStudyActivityPing() {
        if (document.hidden) return;
        parent.postMessage({ type: "STUDY_ACTIVITY_PING" }, "*");
      }

      function sendShieldAcademicSignal() {
        if (document.hidden) return;
        parent.postMessage({ type: "SHIELD_ACTIVITY", signalType: "academic" }, "*");
      }

      function sendActivity() {
        sendStudyActivityPing();
        sendShieldAcademicSignal();
      }

      // El contador histórico recibe una señal cada 15 segundos para no
      // depender de una ventana de 60 segundos entre señales de lectura.
      setInterval(sendStudyActivityPing, 15000);

      // Foxy's Shield conserva su frecuencia de señal de 60 segundos para
      // evitar aumentar las llamadas RPC de Shield.
      setInterval(sendShieldAcademicSignal, 60000);

      function sendShieldMediaSignal(signalType) {
        if (document.hidden) return;
        parent.postMessage({ type: "SHIELD_ACTIVITY", signalType: signalType }, "*");
      }

      // Foxy's Shield: detectar también la voz generada por speechSynthesis.
      // Se envía una señal al comenzar y se detiene al pausar/cancelar/terminar.
      (function installSpeechSynthesisTracking() {
        if (!window.speechSynthesis || window.__foxyShieldSpeechTracking) return;
        window.__foxyShieldSpeechTracking = true;
        const synth = window.speechSynthesis;
        const originalSpeak = synth.speak.bind(synth);
        const originalCancel = synth.cancel.bind(synth);
        const originalPause = synth.pause.bind(synth);
        const originalResume = synth.resume.bind(synth);
        let finishTimer = null;
        let activeUtterances = 0;

        function reportFinishedWhenQueueEmpty() {
          clearTimeout(finishTimer);
          finishTimer = setTimeout(function () {
            if (activeUtterances <= 0 && !synth.speaking && !synth.pending) {
              sendShieldMediaSignal("media_stopped");
            }
          }, 180);
        }

        synth.speak = function (utterance) {
          if (utterance && typeof utterance.addEventListener === "function" && !utterance.__foxyShieldTracked) {
            utterance.__foxyShieldTracked = true;
            let started = false;
            utterance.addEventListener("start", function () {
              started = true;
              activeUtterances++;
              clearTimeout(finishTimer);
              sendShieldMediaSignal("media_playing");
            });
            const finish = function () {
              if (started) activeUtterances = Math.max(0, activeUtterances - 1);
              reportFinishedWhenQueueEmpty();
            };
            utterance.addEventListener("end", finish);
            utterance.addEventListener("error", finish);
          }
          return originalSpeak(utterance);
        };

        synth.cancel = function () {
          activeUtterances = 0;
          const result = originalCancel();
          sendShieldMediaSignal("media_stopped");
          return result;
        };
        synth.pause = function () {
          const result = originalPause();
          sendShieldMediaSignal("media_paused");
          return result;
        };
        synth.resume = function () {
          const result = originalResume();
          if (synth.speaking || synth.pending) sendShieldMediaSignal("media_playing");
          return result;
        };
      })();

      // Eventos reales del reproductor; el progreso automático no genera señales académicas.
      document.addEventListener("play", function (event) {
        if (event.target && (event.target.tagName === "AUDIO" || event.target.tagName === "VIDEO")) {
          sendShieldMediaSignal("media_playing");
        }
      }, true);
      document.addEventListener("pause", function (event) {
        if (event.target && (event.target.tagName === "AUDIO" || event.target.tagName === "VIDEO")) {
          const anyPlaying = Array.from(document.querySelectorAll("audio, video")).some(m => !m.paused && !m.ended);
          sendShieldMediaSignal(anyPlaying ? "media_playing" : "media_paused");
        }
      }, true);
      document.addEventListener("ended", function (event) {
        if (event.target && (event.target.tagName === "AUDIO" || event.target.tagName === "VIDEO")) {
          const anyPlaying = Array.from(document.querySelectorAll("audio, video")).some(m => !m.paused && !m.ended);
          sendShieldMediaSignal(anyPlaying ? "media_playing" : "media_stopped");
        }
      }, true);


      function sendProgress() {

        const root =
          document.scrollingElement ||
          document.documentElement;


        const maxScroll =
          Math.max(
            0,
            root.scrollHeight -
            window.innerHeight
          );


        let position =
          maxScroll > 0
            ? (
                root.scrollTop /
                maxScroll
              ) * 100
            : 0;


        let section =
          currentLesson();


        let completedItems =
          0;


        let totalItems =
          0;


        if (
          COURSE_CODE ===
          "VERBS5000"
        ) {

          let currentIndex =
            0;


          try {

            if (
              typeof index !==
              "undefined"
            ) {

              currentIndex =
                Number(index);

            } else {

              currentIndex =
                Number(
                  localStorage.getItem(
                    "lewjoan_verbs5000_index"
                  ) ||
                  0
                );
            }

          } catch (
            error
          ) {}


          completedItems =
            Math.max(
              1,
              Math.min(
                5000,
                currentIndex + 1
              )
            );


          totalItems =
            5000;


          section =
            "Verbo " +
            completedItems +
            " / 5000";
        }


        parent.postMessage(
          {
            type:
              "COURSE_PROGRESS_UPDATE",

            courseCode:
              COURSE_CODE,

            file:
              CURRENT_FILE,

            section:
              section,

            position:
              Math.max(
                0,
                Math.min(
                  100,
                  position
                )
              ),

            completedItems:
              completedItems,

            totalItems:
              totalItems
          },
          "*"
        );
      }


      function changed() {

        sendActivity();


        clearTimeout(
          timer
        );


        timer =
          setTimeout(
            sendProgress,
            450
          );
      }


      // Foxy's Shield: audio, video y voz automática cuentan
      // como actividad multimedia mientras la pestaña está visible.
      setInterval(function () {
        if (document.hidden) return;

        const mediaPlaying = Array.from(
          document.querySelectorAll("audio, video")
        ).some(function (media) {
          return !media.paused && !media.ended && media.currentTime > 0;
        });

        const speechPlaying =
          !!window.speechSynthesis &&
          (
            window.speechSynthesis.speaking ||
            window.speechSynthesis.pending
          );

        if (mediaPlaying || speechPlaying) {
          sendShieldMediaSignal("media_playing");
        }
      }, 15000);


      [
        "mousedown",
        "keydown",
        "touchstart",
        "scroll",
        "click"
      ]
      .forEach(
        function (
          eventName
        ) {

          document.addEventListener(
            eventName,
            changed,
            {
              passive: true
            }
          );

        }
      );


      document.addEventListener(
        "toggle",
        function () {

          setTimeout(
            sendProgress,
            200
          );

        },
        true
      );


      setInterval(
        sendProgress,
        5000
      );


      window.addEventListener(
        "message",
        function (event) {

          const message =
            event.data;


          if (!message) {

            return;
          }


          if (
            message.type ===
            "REQUEST_PROGRESS_SAVE"
          ) {

            sendProgress();

            return;
          }


          if (
            message.type !==
            "RESTORE_COURSE_PROGRESS"
          ) {

            return;
          }


          if (
            COURSE_CODE ===
              "VERBS5000" &&
            Number(
              message.completedItems
            ) > 0
          ) {

            const targetIndex =
              Math.max(
                0,
                Math.min(
                  4999,
                  Number(
                    message.completedItems
                  ) - 1
                )
              );


            try {

              localStorage.setItem(
                "lewjoan_verbs5000_index",
                String(
                  targetIndex
                )
              );


              if (
                typeof index !==
                "undefined"
              ) {

                index =
                  targetIndex;


                if (
                  typeof render ===
                  "function"
                ) {

                  render();
                }
              }

            } catch (
              error
            ) {}


            return;
          }


          const restored =
            restoreExactLesson(
              message.section ||
              ""
            );


          if (
            restored
          ) {

            return;
          }


          const position =
            Math.max(
              0,
              Math.min(
                100,
                Number(
                  message.position
                ) || 0
              )
            );


          setTimeout(
            function () {

              const root =
                document.scrollingElement ||
                document.documentElement;


              const maxScroll =
                Math.max(
                  0,
                  root.scrollHeight -
                  window.innerHeight
                );


              window.scrollTo(
                0,
                maxScroll *
                (
                  position /
                  100
                )
              );

            },
            300
          );

        }
      );


      document.addEventListener(
        "click",
        function (event) {

          const link =
            event.target.closest(
              "a[data-private-listening-file]"
            );


          if (!link) {

            return;
          }


          event.preventDefault();

          event.stopPropagation();


          sendProgress();


          parent.postMessage(
            {
              type:
                "OPEN_PRIVATE_LISTENING_FILE",

              file:
                link.getAttribute(
                  "data-private-listening-file"
                )
            },
            "*"
          );

        },
        true
      );

    })();

  `;


  (
    doc.body ||
    doc.documentElement
  )
  .appendChild(
    script
  );


  return (
    "<!doctype html>\n" +
    doc.documentElement.outerHTML
  );
}


/* ============================================================
   MENSAJES DESDE LOS CURSOS
   ============================================================ */

window.addEventListener(
  "message",
  async event => {

    const frame =
      $("courseFrame");


    if (
      !frame ||
      event.source !==
      frame.contentWindow
    ) {

      return;
    }


    const message =
      event.data;


    if (!message) {

      return;
    }


    if (message.type === "SHIELD_ACTIVITY") {
      if (currentProfile && !currentProfile.is_admin && !document.hidden) {
        sendShieldActivitySignal(message.signalType);
        // La reproducción activa en el curso también mantiene viva la sesión
        // histórica; las señales de pausa o detención no renuevan la actividad.
        if (
          message.signalType === "academic" ||
          message.signalType === "media_playing"
        ) {
          markStudyActivity();
        }
      }
      return;
    }

    if (
      message.type ===
      "STUDY_ACTIVITY_PING"
    ) {
      markStudyActivity();
      return;
    }
    // American Chunk Builder: cargar progreso del estudiante.
    if (
      message.type === "CHUNK_BUILDER_READY" &&
      currentCourseCode === "CHUNK_BUILDER" &&
      currentProfile
    ) {
      const { data, error } = await supabase
        .from("chunk_builder_progress")
        .select("state")
        .eq("user_id", currentProfile.id)
        .maybeSingle();

      if (error) {
        console.error("Error cargando Chunk Builder:", error);
      }

      if (event.source === $("courseFrame")?.contentWindow) {
        event.source.postMessage(
          {
            type: "CHUNK_BUILDER_RESTORE",
            state: data?.state || null
          },
          "*"
        );
      }

      return;
    }

    // American Chunk Builder: guardar progreso del estudiante.
    if (
      message.type === "CHUNK_BUILDER_SAVE" &&
      currentCourseCode === "CHUNK_BUILDER" &&
      currentProfile &&
      message.state &&
      typeof message.state === "object" &&
      !Array.isArray(message.state)
    ) {
      const { error } = await supabase
        .from("chunk_builder_progress")
        .upsert(
          {
            user_id: currentProfile.id,
            state: message.state,
            updated_at: new Date().toISOString()
          },
          { onConflict: "user_id" }
        );

      if (error) {
        console.error("Error guardando Chunk Builder:", error);
      }

      return;
    }
    // Foxy's Chunk Quest: cargar progreso del estudiante.
    if (
      message.type === "FOXY_QUEST_READY" &&
      currentCourseCode === "FOXYQUEST" &&
      currentProfile
    ) {
      const { data, error } = await supabase
        .from("foxy_chunk_quest_progress")
        .select("progress")
        .eq("user_id", currentProfile.id)
        .maybeSingle();

      if (error) {
        console.error("Error cargando Foxy's Chunk Quest:", error);
      }

      if (event.source === $("courseFrame")?.contentWindow) {
        event.source.postMessage(
          {
            type: "FOXY_QUEST_RESTORE",
            progress: data?.progress || null
          },
          "*"
        );
      }

      return;
    }

    // Foxy's Chunk Quest: guardar progreso del estudiante.
    if (
      message.type === "FOXY_QUEST_SAVE" &&
      currentCourseCode === "FOXYQUEST" &&
      currentProfile &&
      message.progress &&
      typeof message.progress === "object" &&
      !Array.isArray(message.progress)
    ) {
      const { error } = await supabase
        .from("foxy_chunk_quest_progress")
        .upsert(
          {
            user_id: currentProfile.id,
            progress: message.progress,
            updated_at: new Date().toISOString()
          },
          { onConflict: "user_id" }
        );

      if (error) {
        console.error("Error guardando Foxy's Chunk Quest:", error);
      }

      return;
    }
    if (
      message.type ===
      "COURSE_PROGRESS_UPDATE"
    ) {

      if (
        currentCourseCode &&
        message.courseCode ===
        currentCourseCode
      ) {

        queueCourseProgress({

          courseCode:
            currentCourseCode,

          file:
            message.file ||
            currentCourseFile,

          section:
            message.section ||
            currentCourseTitle,

          position:
            Number(
              message.position
            ) || 0,

          completedItems:
            Number(
              message.completedItems
            ) || 0,

          totalItems:
            Number(
              message.totalItems
            ) || 0

        });
      }


      return;
    }


    if (
      message.type ===
      "OPEN_PRIVATE_LISTENING_FILE"
    ) {

      const fileName =
        String(
          message.file ||
          ""
        );


      if (
        !LISTENING_FILES.has(
          fileName
        )
      ) {

        return;
      }


      await flushCourseProgress();


      currentCourseCode =
        "LISTENING";

      currentCourseFile =
        fileName;

      currentCourseTitle =
        LISTENING_TITLES[
          fileName
        ] ||
        "American Listening Lab";


      await startStudySession(
        "LISTENING",
        currentCourseTitle
      );
      // La sesión Shield se abrirá al comenzar una actividad válida dentro del contenido.
      await loadPrivateCourseFile(
        fileName,
        currentCourseTitle,
        "LISTENING",
        null
      );


      return;
    }


    if (
      message.type ===
      "OPEN_PRIVATE_SPEAKING_FILE"
    ) {

      const fileName =
        String(
          message.file ||
          ""
        );


      if (
        !SPEAKING_FILES.has(
          fileName
        )
      ) {

        return;
      }


      await flushCourseProgress();


      currentCourseCode =
        "SPEAKING";

      currentCourseFile =
        fileName;

      currentCourseTitle =
        SPEAKING_TITLES[
          fileName
        ] ||
        "American Speaking Lab";


      await startStudySession(
        "SPEAKING",
        currentCourseTitle
      );
      // La sesión Shield se abrirá al comenzar una actividad válida dentro del contenido.
      await loadPrivateCourseFile(
        fileName,
        currentCourseTitle,
        "SPEAKING",
        null
      );


      return;
    }

  }
);


/* ============================================================
   PEDIR GUARDADO ANTES DE SALIR DEL CURSO
   ============================================================ */

async function requestCurrentProgressSave() {

  const frame =
    $("courseFrame");


  if (
    frame?.contentWindow
  ) {

    frame.contentWindow
      .postMessage(
        {
          type:
            "REQUEST_PROGRESS_SAVE"
        },
        "*"
      );


    await new Promise(
      resolve =>
        setTimeout(
          resolve,
          350
        )
    );
  }


  await flushCourseProgress();
}


/* ============================================================
   VOLVER AL PORTAL
   ============================================================ */

$("backToPortal").onclick =
  async () => {

    await requestCurrentProgressSave();

    await finishStudySession();
    await closeShieldActivitySession();

    currentCourseCode =
      null;

    currentCourseFile =
      null;

    currentCourseTitle =
      null;


    $("courseView")
      .classList
      .add(
        "hidden"
      );

    // Restaurar el fondo normal al regresar al portal.
    document.documentElement.classList.remove("course-open");
    document.body.classList.remove("course-open");

    $("courseFrame")
      .removeAttribute(
        "srcdoc"
      );


    $("courseFrame").src =
      "about:blank";


    if (
      currentProfile &&
      !currentProfile.is_admin
    ) {

      await loadProgressCache();


      await renderCourses();


      await startStudySession(
        "PORTAL",
        "Portal principal"
      );


      await loadMotivationPanel();
    }

  };


/* ============================================================
   ESTADÍSTICAS ADMIN
   ============================================================ */

function buildStudySummary(
  rows
) {

  const ordered =
    [...rows]
      .sort(
        (a, b) =>
          new Date(
            b.started_at
          ) -
          new Date(
            a.started_at
          )
      );


  const studyRows =
    ordered.filter(
      row =>
        row.course_code !==
        "PORTAL"
    );


  let todaySeconds =
    0;

  let weekSeconds =
    0;

  let totalSeconds =
    0;


  const activeDays =
    new Set();


  const today =
    startOfToday();


  const week =
    startOfLast7Days();


  for (
    const row
    of studyRows
  ) {

    const seconds =
      Math.max(
        0,
        Number(
          row.active_seconds
        ) || 0
      );


    const started =
      new Date(
        row.started_at
      );


    totalSeconds +=
      seconds;


    if (
      started >= today
    ) {

      todaySeconds +=
        seconds;
    }


    if (
      started >= week
    ) {

      weekSeconds +=
        seconds;


      activeDays.add(
        localDayKey(
          row.started_at
        )
      );
    }
  }


  return {

    todaySeconds,

    weekSeconds,

    totalSeconds,

    activeDays:
      activeDays.size

  };
}


function renderStudyStats(
  summary
) {

  return `

    <div
      style="
        margin-top:14px;
        padding:14px;
        border:
          1px solid rgba(148,163,184,.22);
        border-radius:14px;
      "
    >

      <strong>
        📊 Estadísticas de estudio
      </strong>

      <div
        style="
          display:grid;
          grid-template-columns:
            repeat(
              auto-fit,
              minmax(120px,1fr)
            );
          gap:8px;
          margin-top:10px;
        "
      >

        <div class="stat">
          <strong>
            ${formatStudyTime(
              Number(summary.today_seconds) || 0
            )}
          </strong>
          <span>Hoy</span>
        </div>

        <div class="stat">
          <strong>
            ${formatStudyTime(
              Number(summary.week_seconds) || 0
            )}
          </strong>
          <span>Últimos 7 días</span>
        </div>

        <div class="stat">
          <strong>
            ${Number(summary.active_days) || 0}
          </strong>
          <span>Días activos</span>
        </div>

        <div class="stat">
          <strong>
            ${formatStudyTime(
              Number(summary.total_seconds) || 0
            )}
          </strong>
          <span>Total</span>
        </div>

      </div>

    </div>

  `;
}


/* ============================================================
   BUSCADOR ADMIN
   ============================================================ */

function ensureStudentSearchControls() {

  if (
    $("studentSearch")
  ) {

    return;
  }


  const usersList =
    $("usersList");


  if (!usersList) {

    return;
  }


  const wrapper =
    document.createElement(
      "div"
    );


  wrapper.innerHTML = `

    <input
      id="studentSearch"
      type="search"
      placeholder="Buscar estudiante por nombre o correo..."
      style="
        width:100%;
        padding:12px 14px;
        border-radius:12px;
        margin:15px 0;
      "
    >

  `;


  usersList.parentNode
    .insertBefore(
      wrapper,
      usersList
    );


  $("studentSearch")
    .addEventListener(
      "input",
      filterStudentCards
    );
}


function filterStudentCards() {

  const query =
    String(
      $("studentSearch")
        ?.value ||
      ""
    )
    .trim()
    .toLowerCase();


  document
    .querySelectorAll(
      ".student-details-card"
    )
    .forEach(
      card => {

        const search =
          String(
            card.dataset.search ||
            ""
          )
          .toLowerCase();


        card.style.display =
          !query ||
          search.includes(
            query
          )
            ? "block"
            : "none";

      }
    );
}


function setupStudentDropdowns() {

  const cards =
    [
      ...document.querySelectorAll(
        ".student-details-card"
      )
    ];


  cards.forEach(
    card => {

      card.addEventListener(
        "toggle",
        () => {

          if (
            !card.open
          ) {

            return;
          }


          cards.forEach(
            other => {

              if (
                other !== card
              ) {

                other.open =
                  false;
              }

            }
          );

        }
      );

    }
  );
}


function renderVisibilityEvents(summary) {

  // El RPC entrega únicamente el total y los cinco eventos más recientes.
  const eventsCount = Math.max(0, Number(summary?.visibility_count) || 0);
  const recent = Array.isArray(summary?.visibility_recent)
    ? summary.visibility_recent.slice(0, 5)
    : [];
  const formatDate = value => {
    if (!value) return "Sin registrar";
    const date = new Date(value);
    return date.toLocaleString("es-DO", {
      dateStyle: "short",
      timeStyle: "short"
    });
  };
  const formatAway = row => {
    const seconds = Number(row.active_seconds) || 0;
    if (!row.ended_at) return "Aún no se registra el regreso";
    if (seconds < 60) return `${seconds} s fuera de la pestaña`;
    const minutes = Math.floor(seconds / 60);
    const remainder = seconds % 60;
    return `${minutes} min ${remainder} s fuera de la pestaña`;
  };

  return `
    <div style="margin-top:12px;padding:14px;border:1px solid rgba(148,163,184,.22);border-radius:14px;">
      <strong>🧭 Cambios fuera de la pestaña del portal</strong>
      <div style="margin-top:6px;font-size:13px;opacity:.85;">
        Registros detectados: <strong>${eventsCount}</strong>
      </div>
      <div style="margin-top:8px;font-size:12px;opacity:.75;">
        Esto indica que la pestaña quedó oculta o perdió visibilidad; no identifica si abrió TikTok u otra aplicación.
      </div>
      ${recent.length ? recent.map(row => `
        <div style="margin-top:9px;padding-top:9px;border-top:1px solid rgba(148,163,184,.18);font-size:13px;">
          <div><strong>Salida:</strong> ${escapeHtml(formatDate(row.started_at))}</div>
          <div><strong>Duración:</strong> ${escapeHtml(formatAway(row))}</div>
        </div>
      `).join("") : `
        <div style="margin-top:9px;font-size:13px;opacity:.75;">Todavía no hay registros.</div>
      `}
    </div>
  `;
}


/* ============================================================
   PANEL ADMIN
   ============================================================ */

async function loadUsers() {

  ensureStudentSearchControls();


  const {
    data: profiles,
    error
  } =
    await supabase
      .from(
        "profiles"
      )
      .select(
        "id,email,display_name,is_admin,is_active,created_at,auto_blocked"
      )
      .order(
        "created_at",
        {
          ascending:
            false
        }
      );


  if (error) {

    console.error(
      error
    );

    return;
  }

  // Foxy's Shield: resumen de puntos para el panel admin.
  const {
    data: shieldRows,
    error: shieldRowsError
  } = await supabase.rpc("admin_list_foxy_shields");

  if (shieldRowsError) {
    console.error("No se pudieron cargar los escudos para el panel admin:", shieldRowsError);
  }

  const shieldAdminMap = new Map(
    (shieldRows || []).map(row => [row.user_id, row])
  );


  const {
    data: accessRows
  } =
    await supabase
      .from(
        "course_access"
      )
      .select(
        "user_id,course_code"
      );


  // Estadísticas de estudio calculadas en PostgreSQL.
  // El panel recibe una fila resumida por estudiante, no todo study_activity.
  const studyTimezone =
    Intl.DateTimeFormat().resolvedOptions().timeZone ||
    "America/Santo_Domingo";

  const {
    data: studySummaryRows,
    error: studySummaryError
  } = await supabase.rpc("admin_get_study_summaries", {
    p_today_start: startOfToday().toISOString(),
    p_week_start: startOfLast7Days().toISOString(),
    p_timezone: studyTimezone
  });

  if (studySummaryError) {
    console.error(
      "No se pudieron cargar los resúmenes de estudio del panel administrador:",
      studySummaryError
    );
    const statsNotice = $("adminStats");
    if (statsNotice) {
      statsNotice.insertAdjacentHTML(
        "beforeend",
        '<div style="grid-column:1/-1;margin-top:8px;color:#b45309;font-size:13px;">No se pudieron cargar las estadísticas. Verifica que esté instalada la función admin_get_study_summaries.</div>'
      );
    }
    return;
  }

  const studySummaryMap = new Map(
    (studySummaryRows || []).map(row => [row.user_id, row])
  );
  // Foxy's Chunk Quest: cargar progreso de todos los estudiantes.
  const {
    data: foxyProgressRows,
    error: foxyProgressError
  } = await supabase
    .from("foxy_chunk_quest_progress")
    .select("user_id, progress, updated_at");

  if (foxyProgressError) {
    console.error(
      "Error cargando progreso de Foxy's Chunk Quest:",
      foxyProgressError
    );
  }

  const foxyProgressMap = new Map();

  for (const row of foxyProgressRows || []) {
    foxyProgressMap.set(
      row.user_id,
      row.progress
    );
  }

  const accessMap =
    new Map();


  for (
    const row
    of accessRows || []
  ) {

    if (
      !accessMap.has(
        row.user_id
      )
    ) {

      accessMap.set(
        row.user_id,
        new Set()
      );
    }


    accessMap
      .get(
        row.user_id
      )
      .add(
        row.course_code
      );
  }


  const students =
    profiles.filter(
      profile =>
        !profile.is_admin
    );


  $("adminStats").innerHTML = `

    <div class="stat">
      <strong>
        ${students.length}
      </strong>
      <span>Estudiantes</span>
    </div>

    <div class="stat">
      <strong>
        ${
          students.filter(
            student =>
              student.is_active
          ).length
        }
      </strong>
      <span>Activos</span>
    </div>

    <div class="stat">
      <strong>
        ${
          students.filter(
            student =>
              !student.is_active
          ).length
        }
      </strong>
      <span>Bloqueados</span>
    </div>

  `;


  const adminHtml =
    profiles
      .filter(
        profile =>
          profile.is_admin
      )
      .map(
        profile => `

          <div
            class="student-admin-card"
          >

            <strong>
              ${escapeHtml(
                profile.display_name ||
                profile.email
              )}
            </strong>

            <span
              class="status active"
            >
              Administrador
            </span>

          </div>

        `
      )
      .join("");


  const studentHtml =
    students
      .map(
        profile => {

          const userCourses =
            accessMap.get(
              profile.id
            ) ||
            new Set();


          const switches =
            COURSES
              .map(
                course => `

                  <div
                    class="course-switch-row"
                  >

                    <div
                      class="course-switch-copy"
                    >
                      <strong>
                        ${escapeHtml(
                          course.shortTitle
                        )}
                      </strong>
                    </div>

                    <label class="switch">

                      <input
                        type="checkbox"
                        class="course-access-switch"
                        data-id="${profile.id}"
                        data-code="${course.code}"
                        ${
                          userCourses.has(
                            course.code
                          )
                            ? "checked"
                            : ""
                        }
                      >

                      <span
                        class="slider"
                      ></span>

                    </label>

                  </div>

                `
              )
              .join("");

          const foxyProgress =
            foxyProgressMap.get(profile.id) || null;
          
          const stats = studySummaryMap.get(profile.id) || {
            today_seconds: 0,
            week_seconds: 0,
            total_seconds: 0,
            active_days: 0,
            visibility_count: 0,
            visibility_recent: []
          };


          const status =
            profile.is_active
              ? "Activo"
              : profile.auto_blocked
                ? "Bloqueado por inactividad"
                : "Bloqueado";

          const foxyHtml = foxyProgress
            ? `
              <div style="
                margin-top:15px;
                padding:14px;
                border-radius:12px;
                background:rgba(37,99,235,.10);
                border:1px solid rgba(59,130,246,.25);
              ">
                <strong>🦊 Foxy's Chunk Quest</strong>

                <div style="
                  display:grid;
                  grid-template-columns:repeat(auto-fit,minmax(110px,1fr));
                  gap:10px;
                  margin-top:12px;
                ">
                  <div class="stat">
                    <strong>${escapeHtml(String(foxyProgress.currentLevel || "A1"))}</strong>
                    <span>Nivel actual</span>
                  </div>

                  <div class="stat">
                    <strong>${Number(foxyProgress.xp) || 0}</strong>
                    <span>XP</span>
                  </div>

                  <div class="stat">
                    <strong>${Number(foxyProgress.completedChunks) || 0} / ${Number(foxyProgress.totalChunks) || 0}</strong>
                    <span>Chunks completados</span>
                  </div>

                  <div class="stat">
                    <strong>${Number(foxyProgress.completedStages) || 0} / ${Number(foxyProgress.totalStages) || 0}</strong>
                    <span>Etapas completadas</span>
                  </div>
                </div>

                <div style="
                  margin-top:12px;
                  height:9px;
                  background:rgba(128,128,128,.2);
                  border-radius:20px;
                  overflow:hidden;
                ">
                  <div style="
                    width:${Math.max(0,Math.min(100,Number(foxyProgress.progressPercent)||0))}%;
                    height:100%;
                    background:#2563eb;
                    border-radius:20px;
                  "></div>
                </div>

                <small>
                  Progreso global: ${Math.max(0,Math.min(100,Number(foxyProgress.progressPercent)||0))}%
                </small>
              </div>
            `
            : `
              <div style="margin-top:15px;padding:12px;border-radius:12px;background:rgba(128,128,128,.08);">
                <strong>🦊 Foxy's Chunk Quest</strong>
                <p style="margin:6px 0 0;">El estudiante todavía no tiene progreso guardado.</p>
              </div>
            `;


          return `

            <details
              class="
                student-admin-card
                student-details-card
              "
              data-search="${escapeHtml(
                `${
                  profile.display_name ||
                  ""
                } ${
                  profile.email ||
                  ""
                } ${status}`
              )}"
            >

              <summary
                class="student-admin-head"
                style="
                  cursor:pointer;
                "
              >

                <div class="user-meta">

                  <strong>
                    ${escapeHtml(
                      profile.display_name ||
                      "Sin nombre"
                    )}
                  </strong>

                  <span>
                    ${escapeHtml(
                      profile.email
                    )}
                  </span>

                </div>

                <span
                  class="status ${
                    profile.is_active
                      ? "active"
                      : "blocked"
                  }"
                >
                  ${status}
                </span>

              </summary>


              <div
                style="
                  margin-top:15px;
                "
              >

                <div
                  class="
                    student-account-control
                  "
                >

                  <strong>
                    Cuenta
                  </strong>

                  <label class="switch">

                    <input
                      type="checkbox"
                      class="student-active-switch"
                      data-id="${profile.id}"
                      ${
                        profile.is_active
                          ? "checked"
                          : ""
                      }
                    >

                    <span
                      class="slider"
                    ></span>

                  </label>

                </div>


                <div
                  class="course-access-list"
                >
                  ${switches}
                </div>

               ${foxyHtml}

${(() => {
  const shieldAdmin = shieldAdminMap.get(profile.id);
  const hasShield = !!shieldAdmin;
  const shieldPoints = hasShield ? Math.max(0, Math.min(100, Number(shieldAdmin.points) || 0)) : 0;
  return `
    <section class="foxy-admin-points" style="margin-top:15px;padding:14px;border-radius:14px;border:1px solid rgba(59,130,246,.28);background:rgba(37,99,235,.07);">
      <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:center;">
        <strong>🛡️ Foxy's Shield — Puntos manuales</strong>
        <strong>${hasShield ? `${shieldPoints.toFixed(2)} / 100 puntos` : "Sin escudo inicializado"}</strong>
      </div>
      ${hasShield ? `
        <div style="height:8px;margin-top:9px;border-radius:99px;background:rgba(128,128,128,.18);overflow:hidden;">
          <div style="height:100%;width:${shieldPoints}%;background:#2563eb;border-radius:99px;"></div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:9px;margin-top:12px;">
          <label style="font-size:12px;display:grid;gap:5px;">Cantidad de puntos
            <input type="number" class="foxy-admin-amount" data-id="${profile.id}" min="0.01" max="100" step="0.01" placeholder="Ej. 10" style="width:100%;box-sizing:border-box;padding:9px;border-radius:8px;">
          </label>
          <label style="font-size:12px;display:grid;gap:5px;">Motivo
            <input type="text" class="foxy-admin-reason" data-id="${profile.id}" maxlength="250" placeholder="Motivo del ajuste" style="width:100%;box-sizing:border-box;padding:9px;border-radius:8px;">
          </label>
        </div>
        <button type="button" class="foxy-admin-add-button" data-id="${profile.id}" style="margin-top:10px;padding:10px 15px;border:0;border-radius:9px;background:#2563eb;color:white;font-weight:700;cursor:pointer;">Agregar puntos</button>
        <div class="foxy-admin-feedback" data-id="${profile.id}" role="status" aria-live="polite" style="margin-top:8px;font-size:12px;"></div>
        ${shieldAdmin.is_depleted ? `<div style="margin-top:7px;font-size:12px;color:#b45309;">El escudo figura agotado. Agregar puntos no activa una cuenta bloqueada; la activación se administra por separado.</div>` : ""}
      ` : `<p style="margin:8px 0 0;font-size:13px;opacity:.8;">Este estudiante todavía no tiene una fila en student_shields. No se puede agregar puntos desde aquí hasta que su escudo sea inicializado.</p>`}
    </section>
  `;
})()}

               
                ${renderStudyStats(
                  stats
                )}

                ${renderVisibilityEvents(stats)}

              </div>

            </details>

          `;
        }
      )
      .join("");


  $("usersList").innerHTML =
    adminHtml +
    studentHtml;


  setupStudentDropdowns();

  filterStudentCards();

  // Agregar puntos manuales mediante RPC segura; el servidor registra
  // el movimiento en shield_history dentro de la misma transacción.
  document.querySelectorAll(".foxy-admin-add-button").forEach(button => {
    button.addEventListener("click", async () => {
      const userId = button.dataset.id;
      const amountInput = document.querySelector(`.foxy-admin-amount[data-id="${userId}"]`);
      const reasonInput = document.querySelector(`.foxy-admin-reason[data-id="${userId}"]`);
      const feedback = document.querySelector(`.foxy-admin-feedback[data-id="${userId}"]`);
      const amount = Number(amountInput?.value);
      const reason = String(reasonInput?.value || "").trim();

      if (!Number.isFinite(amount) || amount <= 0 || amount > 100) {
        if (feedback) feedback.textContent = "Indica una cantidad mayor que 0 y no superior a 100.";
        return;
      }
      if (reason.length < 3 || reason.length > 250) {
        if (feedback) feedback.textContent = "Escribe un motivo de entre 3 y 250 caracteres.";
        return;
      }

      button.disabled = true;
      button.textContent = "Agregando...";
      if (feedback) feedback.textContent = "Procesando ajuste seguro...";

      try {
        const { data, error: addError } = await supabase.rpc("admin_add_foxy_shield_points", {
          p_target_user: userId,
          p_points: amount,
          p_reason: reason
        });
        if (addError) throw addError;

        const result = Array.isArray(data) ? data[0] : data;
        if (!result) throw new Error("La operación no devolvió el resultado esperado.");

        const added = Number(result.points_added) || 0;
        const after = Number(result.points_after) || 0;
        if (feedback) {
          feedback.textContent = `Se agregaron ${added.toFixed(2)} puntos. Nuevo saldo: ${after.toFixed(2)} / 100.`;
          feedback.style.color = "#15803d";
        }
        if (amountInput) amountInput.value = "";
        if (reasonInput) reasonInput.value = "";
        await loadUsers();
      } catch (err) {
        console.error("Foxy's Shield: no se pudieron agregar puntos:", err);
        if (feedback) {
          feedback.textContent = err?.message || "No se pudieron agregar los puntos.";
          feedback.style.color = "#b91c1c";
        }
      } finally {
        if (button.isConnected) {
          button.disabled = false;
          button.textContent = "Agregar puntos";
        }
      }
    });
  });


  document
    .querySelectorAll(
      ".student-active-switch"
    )
    .forEach(
      input => {

        input.onchange =
          async () => {

            const newStatus =
              input.checked;


            input.disabled =
              true;


            const {
              error
            } =
              await supabase.rpc(
                "set_student_active",
                {
                  p_target_user:
                    input.dataset.id,

                  p_active:
                    newStatus
                }
              );


            if (error) {

              input.checked =
                !newStatus;
            }


            input.disabled =
              false;


            await loadUsers();
          };

      }
    );


  document
    .querySelectorAll(
      ".course-access-switch"
    )
    .forEach(
      input => {

        input.onchange =
          async () => {

            const userId =
              input.dataset.id;

            const code =
              input.dataset.code;

            const checked =
              input.checked;


            input.disabled =
              true;


            let error;


            if (checked) {

              ({
                error
              } =
                await supabase
                  .from(
                    "course_access"
                  )
                  .insert({
                    user_id:
                      userId,

                    course_code:
                      code
                  }));

            } else {

              ({
                error
              } =
                await supabase
                  .from(
                    "course_access"
                  )
                  .delete()
                  .eq(
                    "user_id",
                    userId
                  )
                  .eq(
                    "course_code",
                    code
                  ));
            }


            if (error) {

              input.checked =
                !checked;

              console.error(
                error
              );
            }


            input.disabled =
              false;
          };

      }
    );
}


$("refreshUsers").onclick =
  loadUsers;


/* ============================================================
   CARGAR SESIÓN
   ============================================================ */

async function loadSession() {

  const {
    data: {
      session
    }
  } =
    await supabase.auth
      .getSession();


  if (!session) {

    currentProfile =
      null;


    $("logoutBtn")
      .classList
      .add(
        "hidden"
      );


    showOnly(
      "authView"
    );


    return;
  }


  $("logoutBtn")
    .classList
    .remove(
      "hidden"
    );


  try {

    currentProfile =
      await getProfile(
        session.user.id
      );

  } catch (
    error
  ) {

    await supabase.auth
      .signOut();

    showOnly(
      "authView"
    );

    return;
  }


  if (
    !currentProfile.is_active
  ) {

    showInactiveAccount(
      currentProfile
    );

    return;
  }


  showOnly(
    "portalView"
  );


  $("roleBadge").textContent =
    currentProfile.is_admin
      ? "Administrador"
      : "Estudiante";


  $("roleBadge").className =
    "status " +
    (
      currentProfile.is_admin
        ? "admin"
        : "active"
    );


  $("welcomeTitle").textContent =
    "Hola, " +
    (
      currentProfile.display_name ||
      currentProfile.email
    );


  $("welcomeEmail").textContent =
    currentProfile.email;


  if (
    !currentProfile.is_admin
  ) {

    await loadProgressCache();
  }


  await renderCourses();


  if (
    currentProfile.is_admin
  ) {

    $("foxyShieldCard")
      ?.remove();

    $("motivationCard")
      ?.remove();


    $("adminPanel")
      .classList
      .remove(
        "hidden"
      );


    await loadUsers();

  } else {

    $("adminPanel")
      .classList
      .add(
        "hidden"
      );


    await closeOldStudySessions();


    await startStudySession(
      "PORTAL",
      "Portal principal"
    );


    await loadFoxyShieldPanel();


    await loadMotivationPanel();
  }
}


/* ============================================================
   LOGIN
   ============================================================ */

$("loginForm")
  .addEventListener(
    "submit",
    async event => {

      event.preventDefault();


      $("loginMsg").textContent =
        "Entrando...";


      const {
        error
      } =
        await supabase.auth
          .signInWithPassword({
            email:
              $("loginEmail")
                .value
                .trim(),

            password:
              $("loginPassword")
                .value
          });


      if (error) {

        $("loginMsg").textContent =
          "Correo o contraseña incorrectos.";

        return;
      }


      $("loginMsg").textContent =
        "";


      await loadSession();
    }
  );


/* ============================================================
   REGISTRO
   ============================================================ */

$("signupForm")
  .addEventListener(
    "submit",
    async event => {

      event.preventDefault();


      $("signupMsg").textContent =
        "Creando cuenta...";


      const {
        error
      } =
        await supabase.auth
          .signUp({
            email:
              $("signupEmail")
                .value
                .trim(),

            password:
              $("signupPassword")
                .value,

            options: {
              data: {
                display_name:
                  $("signupName")
                    .value
                    .trim()
              }
            }
          });


      if (error) {

        $("signupMsg").textContent =
          error.message;

        return;
      }


      $("signupMsg").textContent =
        "Cuenta creada. Joan debe activarla.";
    }
  );


/* ============================================================
   CERRAR SESIÓN
   ============================================================ */

$("logoutBtn").onclick =
  async () => {

    await requestCurrentProgressSave();

    await finishStudySession();
    await closeShieldActivitySession();

    await supabase.auth
      .signOut();


    location.reload();
  };


/* ============================================================
   ACTUALIZACIONES AUTOMÁTICAS
   ============================================================ */

setInterval(
  async () => {

    if (
      currentProfile &&
      !currentProfile.is_admin &&
      currentProfile.is_active
    ) {
    }

  },
  60000
);

setInterval(
  async () => {
    if (currentProfile && !currentProfile.is_admin && currentProfile.is_active) {
      await loadFoxyShieldPanel();
    }
  },
  60000
);



setInterval(
  async () => {

    if (
      currentProfile &&
      !currentProfile.is_admin &&
      currentProfile.is_active
    ) {

      await loadMotivationPanel();
    }

  },
  120000
);


/* ============================================================
   COMPROBAR BLOQUEO EN VIVO
   ============================================================ */

setInterval(
  async () => {

    if (
      !currentProfile ||
      currentProfile.is_admin
    ) {

      return;
    }


    const {
      data
    } =
      await supabase
        .from(
          "profiles"
        )
        .select(
          "is_active,auto_blocked,blocked_at,blocked_reason,activated_at"
        )
        .eq(
          "id",
          currentProfile.id
        )
        .single();


    if (!data) {

      return;
    }


    currentProfile = {
      ...currentProfile,
      ...data
    };


    if (
      !data.is_active
    ) {

      await requestCurrentProgressSave();

      await finishStudySession();


      $("courseView")
        .classList
        .add(
          "hidden"
        );


      $("courseFrame")
        .removeAttribute(
          "srcdoc"
        );


      $("courseFrame").src =
        "about:blank";


      showInactiveAccount(
        currentProfile
      );
    }

  },
  5000
);


/* ============================================================
   AUTH CHANGE
   ============================================================ */

supabase.auth
  .onAuthStateChange(
    (
      _event,
      session
    ) => {

      if (!session) {

        currentProfile =
          null;

        showOnly(
          "authView"
        );
      }
    }
  );


/* ============================================================
   CERRAR PÁGINA
   ============================================================ */

window.addEventListener(
  "pagehide",
  () => {

    flushCourseProgress();

    saveStudyTime(true);
  }
);


/* ============================================================
   INICIAR
   ============================================================ */

await loadSession();
