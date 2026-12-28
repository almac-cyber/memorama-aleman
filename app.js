const STORAGE_KEY = 'catsito_games_progress_v6';
const LEGACY_KEYS = [
  'catsito_games_progress_v5',
  'schachmemory_de_progress_v4',
  'schachmemory_de_progress_v3',
  'schachmemory_de_progress_v2',
  'schachmemory_de_progress_v1'
];
const BACKUP_KEY = 'catsito_games_backup_pre_v6';
const IS_DEV_MODE = window.location.search.includes('dev=1');
const TEST_VOICE_PHRASE = 'Guten Morgen. Heute üben wir Deutsch.';
const DEFAULT_NORMAL_RATE = 1.0;
const SLOW_RATE = 0.75;
const TETRIS_COLS = 4;
const TETRIS_ROWS = 7;
const MCER_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];

const LEGACY_ICON_TO_EMOJI = {
  knight: '🐾',
  book: '📖',
  ship: '🚂',
  stopwatch: '⏱',
  heart: '♥',
  chat: '💬',
  compass: '🧭',
  star: '★'
};

const PAIR_PASTEL_COLORS = [
  '#a7f3d0', // Menta pastel
  '#fed7aa', // Melocotón pastel
  '#bae6fd', // Azul cielo pastel
  '#fbcfe8', // Rosa pastel
  '#fef08a', // Amarillo crema
  '#c4b5fd', // Lavanda
  '#99f6e4', // Turquesa suave
  '#fecaca', // Coral claro
  '#d9f99d', // Pistacho suave
  '#f5d0fe', // Malva rosado
  '#fde68a', // Ámbar crema
  '#bfdbfe'  // Índigo cielo pastel
];

/* Minimal safe fallback if data/mazos.json cannot be fetched (e.g. file:// offline) */
const FALLBACK_LEVELS = {
  A1: {
    id: 'A1',
    name: 'A1 · Fundamentos',
    subtitle: 'A1 (6 pares): Artículos y verbos básicos · 12 vidas · Sin límite.',
    studySummary: 'En A1 domina der/die/das, el cambio masculino en Akkusativ (der → den) y la posición del verbo.',
    initialLives: 12,
    timeLimit: null,
    pairs: [
      { id: 'a1-01', emoji: '🔑', de: 'Der Schlüssel liegt auf dem Tisch', grammarTag: 'Maskulin · Nominativ', esClue: 'Objeto metálico masculino que abre cerraduras, ubicado encima de un mueble.', ruleHint: 'El sujeto lleva artículo masculino en Nominativ (der).', explanation: '«Schlüssel» es masculino. Como sujeto de «liegt», conserva «der».' },
      { id: 'a1-02', emoji: '🔍', de: 'Ich suche den Schlüssel', grammarTag: 'Maskulin · Akkusativ', esClue: 'Alguien intenta encontrar ese mismo objeto masculino para poder abrir la puerta.', ruleHint: 'Tras «suchen», el masculino cambia de «der» a «den».', explanation: '«Suchen» exige Akkusativ masculino: «der» pasa a «den».' },
      { id: 'a1-03', emoji: '🚪', de: 'Die Tür bleibt geschlossen', grammarTag: 'Feminin · Nominativ', esClue: 'Acceso femenino a una habitación que continúa sin abrirse.', ruleHint: 'Sustantivo femenino singular en Nominativ (die).', explanation: '«Tür» es femenino («die Tür»). Mantiene «die» en Nominativ y Akkusativ.' },
      { id: 'a1-04', emoji: '📖', de: 'Das Buch hat viele Seiten', grammarTag: 'Neutrum · Nominativ', esClue: 'Objeto neutro de lectura que destaca por su gran cantidad de hojas.', ruleHint: 'Sustantivo neutro singular como sujeto (das).', explanation: '«Buch» es neutro («das Buch»). Como sujeto va en Nominativ.' },
      { id: 'a1-05', emoji: '🚆', de: 'Ich fahre mit dem Zug', grammarTag: 'Dativ · Präp. mit', esClue: 'Elegir el ferrocarril como medio de transporte para desplazarse.', ruleHint: '«Mit» rige siempre Dativo («der Zug» → «dem Zug»).', explanation: 'Para transportes se usa «mit» + Dativo: «dem Zug».' },
      { id: 'a1-06', emoji: '👋', de: 'Bis bald und mach\'s gut!', grammarTag: 'Modismo · Despedida', esClue: 'Despedida cálida deseando que todo marche bien hasta el próximo encuentro.', ruleHint: 'Expresión coloquial fija para despedirse.', explanation: '«Bis bald» («hasta pronto») y «mach\'s gut» («cuídate») son de uso diario.' }
    ]
  },
  A2: {
    id: 'A2',
    name: 'A2 · Cotidiano',
    subtitle: 'A2 (6 pares): Dativ, Wo?/Wohin? y contracciones · 10 vidas · 90s.',
    studySummary: 'En A2 distingue Wo? (Dativ: im, am) de Wohin? (Akkusativ: ins, ans, aufs).',
    initialLives: 10,
    timeLimit: 90,
    pairs: [
      { id: 'a2-01', emoji: '🎒', de: 'Das Heft liegt im Rucksack', grammarTag: 'Wo? · Dativ (im)', esClue: 'Ubicación en reposo: el cuaderno ya se encuentra guardado dentro de la bolsa escolar.', ruleHint: '«Wo?» usa «in + dem» = «im».', explanation: '«Liegen» marca reposo («Wo?»). «In + dem» forma «im».' },
      { id: 'a2-02', emoji: '🗄️', de: 'Ich lege das Heft ins Regal', grammarTag: 'Wohin? · Akkusativ (ins)', esClue: 'Movimiento con destino: colocar el cuaderno hacia el interior de una estantería.', ruleHint: '«Wohin?» usa «in + das» = «ins».', explanation: '«Legen» indica desplazamiento («Wohin?»). «In + das» pasa a «ins».' },
      { id: 'a2-03', emoji: '🪟', de: 'Wir sitzen am Fenster', grammarTag: 'Wo? · Dativ (am)', esClue: 'Estar acomodados en reposo justo al lado del cristal mirando afuera.', ruleHint: '«Wo?» junto a una ventana usa «an + dem» = «am».', explanation: '«Sitzen» expresa reposo: «an + dem» = «am».' },
      { id: 'a2-04', emoji: '🪑', de: 'Sie setzt sich ans Fenster', grammarTag: 'Wohin? · Akkusativ (ans)', esClue: 'Desplazarse para tomar asiento junto al cristal de la habitación.', ruleHint: '«Wohin?» usa «an + das» = «ans».', explanation: '«Sich setzen» implica movimiento hacia un lugar («ans»).' },
      { id: 'a2-05', emoji: '🧠', de: 'Ich lerne Deutsch, denn es hilft mir', grammarTag: 'Posición 0 · denn', esClue: 'Explicar el motivo de estudiar un idioma por su utilidad práctica.', ruleHint: '«Denn» ocupa la Posición 0 sin alterar el orden.', explanation: 'Tras «denn», sujeto y verbo siguen en posiciones 1 y 2.' },
      { id: 'a2-06', emoji: '🚄', de: 'Züge sind schneller als Busse', grammarTag: 'Comparativo · als', esClue: 'Comparar dos medios terrestres destacando la mayor velocidad de uno.', ruleHint: 'Desigualdad usa comparativo + «als».', explanation: 'El comparativo siempre se enlaza con «als».' }
    ]
  },
  B1: {
    id: 'B1',
    name: 'B1 · Consolidación',
    subtitle: 'B1 (6 pares): Subordinadas weil/dass/wenn y partículas · 10 vidas · 95s.',
    studySummary: 'En B1 el verbo conjugado va al final tras weil/dass/wenn y Posición 1 invierte sujeto y verbo.',
    initialLives: 10,
    timeLimit: 95,
    pairs: [
      { id: 'b1-01', emoji: '🌧️', de: 'Ich bleibe zu Hause, weil es stark regnet', grammarTag: 'Subordinada · weil', esClue: 'Justificar quedarse bajo techo debido a una intensa lluvia exterior.', ruleHint: '«Weil» manda el verbo conjugado al final.', explanation: '«Weil» coloca «regnet» en la última posición.' },
      { id: 'b1-02', emoji: '🧭', de: 'Ich glaube, dass dieser Plan gut ist', grammarTag: 'Subordinada · dass', esClue: 'Expresar una opinión favorable sobre lo acertado de una estrategia.', ruleHint: '«Dass» envía «ist» al cierre de la oración.', explanation: 'Tras «dass», el verbo conjugado va al final.' },
      { id: 'b1-03', emoji: '⏳', de: 'Wenn ich Zeit habe, lese ich weiter', grammarTag: 'Subordinada · wenn', esClue: 'Condición cotidiana: aprovechar cualquier rato libre para retomar una lectura.', ruleHint: 'Si «wenn» abre la frase, la principal empieza con verbo.', explanation: 'La cláusula «Wenn...» ocupa la Posición 1 completa.' },
      { id: 'b1-04', emoji: '🏡', de: 'Es ist spät, deshalb gehe ich jetzt', grammarTag: 'Posición 1 · deshalb', esClue: 'Consecuencia lógica de mirar el reloj: toca marcharse en este instante.', ruleHint: '«Deshalb» ocupa Posición 1 e invierte el verbo.', explanation: '«Deshalb» atrae al verbo conjugado («gehe») al puesto 2.' },
      { id: 'b1-05', emoji: '❓', de: 'Wo wohnst du denn jetzt?', grammarTag: 'Partícula · denn', esClue: 'Pregunta cercana y amistosa interesándose por la dirección actual de alguien.', ruleHint: 'En preguntas, «denn» suaviza el tono.', explanation: 'La partícula «denn» añade cercanía e interés amable.' },
      { id: 'b1-06', emoji: '💬', de: 'Das weißt du doch schon lange!', grammarTag: 'Partícula · doch', esClue: 'Recordar a alguien un dato obvio que ya conocía desde hace tiempo.', ruleHint: '«Doch» apela a un conocimiento compartido.', explanation: 'Recuerda al interlocutor algo que ya sabe.' }
    ]
  },
  B2: {
    id: 'B2',
    name: 'B2 · Precisión',
    subtitle: 'B2 (6 pares): Genitiv, Konjunktiv II, Pasiva y modismos · 10 vidas · 100s.',
    studySummary: 'En B2 destacan Genitivo (trotz, wegen), Konjunktiv II, pasiva y conectores dobles.',
    initialLives: 10,
    timeLimit: 100,
    pairs: [
      { id: 'b2-01', emoji: '⛈️', de: 'Trotz des starken Regens gingen wir aus', grammarTag: 'Genitiv · trotz', esClue: 'Salir de casa igualmente sin dejarse frenar por el mal tiempo.', ruleHint: '«Trotz» rige Genitivo.', explanation: 'El masculino añade «-s» y «des starken Regens» va en Genitivo.' },
      { id: 'b2-02', emoji: '🚧', de: 'Wegen der Baustelle gibt es Stau', grammarTag: 'Genitiv · wegen', esClue: 'Atasco de tráfico provocado por obras en la calzada.', ruleHint: '«Wegen» rige Genitivo femenino («der»).', explanation: '«Die Baustelle» cambia a «der Baustelle» en Genitivo.' },
      { id: 'b2-03', emoji: '💭', de: 'Wenn ich mehr Zeit hätte, würde ich reisen', grammarTag: 'Konjunktiv II', esClue: 'Desear poder viajar por el mundo en caso de disponer de más horas libres.', ruleHint: 'Hipótesis irreal: «hätte» + «würde + infinitivo».', explanation: 'El Konjunktiv II expresa hipótesis irreales en presente.' },
      { id: 'b2-04', emoji: '⚖️', de: 'Je mehr man übt, desto sicherer wird man', grammarTag: 'Doble · je ... desto', esClue: 'Relación proporcional: aumentar la práctica genera mayor confianza al hablar.', ruleHint: '«Je» manda verbo al final; «desto» lo pide justo después.', explanation: '«Je ... desto» significa «cuanto más..., tanto más...».' },
      { id: 'b2-05', emoji: '🕵️', de: 'Wir nehmen das Problem unter die Lupe', grammarTag: 'Modismo · Akkusativ', esClue: 'Analizar un asunto con extremo cuidado y atención al mínimo detalle.', ruleHint: '«Unter die Lupe nehmen» rige Akkusativ.', explanation: 'Equivale a «examinar algo con lupa».' },
      { id: 'b2-06', emoji: '📋', de: 'Eine Entscheidung treffen', grammarTag: 'Nomen-Verb · Akk.', esClue: 'Elegir finalmente un camino tras valorar varias opciones.', ruleHint: 'Colocación fija B2 con «treffen».', explanation: 'En alemán las decisiones «se toman» con «treffen».' }
    ]
  },
  C1: {
    id: 'C1',
    name: 'C1 · Maestría',
    subtitle: 'C1 (6 pares): Nominalización, Participios, Genitivo formal y modismos · 10 vidas · 105s.',
    studySummary: 'En C1 predominan nominalización, atributos participiales, Konjunktiv I y locuciones cultas.',
    initialLives: 10,
    timeLimit: 105,
    pairs: [
      { id: 'c1-01', emoji: '🏛️', de: 'Angesichts der aktuellen Lage handeln wir sofort', grammarTag: 'Genitiv · angesichts', esClue: 'Tomar medidas inmediatas teniendo en cuenta la gravedad del escenario presente.', ruleHint: '«Angesichts» rige Genitivo.', explanation: 'Preposición formal equivalente a «en vista de».' },
      { id: 'c1-02', emoji: '✍️', de: 'Der gestern eingereichte Antrag wurde genehmigt', grammarTag: 'Partizip II atributo', esClue: 'Documento formal entregado el día anterior que finalmente recibió luz verde.', ruleHint: 'Participio pasado declinado delante del sustantivo.', explanation: 'Condensa una oración relativa en atributo participial.' },
      { id: 'c1-03', emoji: '📈', de: 'Die ständig wachsende Nachfrage übersteigt das Angebot', grammarTag: 'Partizip I atributo', esClue: 'Interés del público en aumento continuo que supera lo disponible.', ruleHint: 'Partizip I («wachsend») marca acción simultánea.', explanation: 'Equivale a «die Nachfrage, die ständig wächst».' },
      { id: 'c1-04', emoji: '🗣️', de: 'Die Zeugin erklärte, sie habe nichts gesehen', grammarTag: 'Konjunktiv I', esClue: 'Reproducir con neutralidad la declaración de alguien que afirma no haber visto nada.', ruleHint: 'Estilo indirecto formal con «sie habe».', explanation: 'Marca distancia objetiva en prensa y actas.' },
      { id: 'c1-05', emoji: '🧭', de: 'Es liegt auf der Hand, dass hier etwas fehlt', grammarTag: 'Modismo · Dativ', esClue: 'Resultar tan evidente que nadie necesita explicaciones para notarlo.', ruleHint: '«Auf der Hand liegen» rige Dativo femenino.', explanation: 'Significa «saltar a la vista / ser obvio».' },
      { id: 'c1-06', emoji: '🕊️', de: 'Mit unerschütterlicher Gelassenheit reagieren', grammarTag: 'Dativ · Léxico C1', esClue: 'Responder ante una crisis con serenidad absoluta imposible de alterar.', ruleHint: '«Mit» + Dativo femenino sin artículo toma «-er».', explanation: '«Gelassenheit» significa «serenidad».' }
    ]
  }
};

let LEVELS = structuredCloneFallback(FALLBACK_LEVELS);

function structuredCloneFallback(obj) {
  return JSON.parse(JSON.stringify(obj));
}

/* Web Audio API Synthesizer */
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.unlocked = false;
  }

  ensureContext() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  unlock() {
    const ctx = this.ensureContext();
    if (!ctx || this.unlocked) return;
    try {
      const buffer = ctx.createBuffer(1, 1, 22050);
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(ctx.destination);
      source.start(0);
      this.unlocked = true;
    } catch (_) {
      // Ignore unlock errors
    }
  }

  playTone(freqStart, freqEnd, duration, type = 'sine', volume = 0.08, delay = 0) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    if (freqEnd && freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(freqEnd, now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  flip() {
    this.playTone(300, 440, 0.075, 'triangle', 0.06);
  }

  firstLook() {
    this.playTone(392, 440, 0.11, 'sine', 0.045);
  }

  peek() {
    this.playTone(587.33, 880, 0.16, 'sine', 0.07, 0);
    this.playTone(880, 1046.5, 0.18, 'triangle', 0.06, 0.08);
  }

  hint() {
    this.playTone(659.25, 783.99, 0.14, 'sine', 0.065);
  }

  match() {
    this.playTone(523.25, 523.25, 0.14, 'sine', 0.08, 0);
    this.playTone(659.25, 659.25, 0.22, 'sine', 0.09, 0.09);
  }

  streak() {
    this.playTone(523.25, 523.25, 0.12, 'sine', 0.08, 0);
    this.playTone(659.25, 659.25, 0.12, 'sine', 0.09, 0.08);
    this.playTone(783.99, 783.99, 0.24, 'triangle', 0.09, 0.16);
  }

  mismatch() {
    this.playTone(230, 165, 0.16, 'triangle', 0.07, 0);
  }

  buyLife() {
    this.playTone(987.77, 987.77, 0.11, 'sine', 0.08, 0);
    this.playTone(1318.51, 1318.51, 0.22, 'sine', 0.09, 0.085);
  }

  victory() {
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      this.playTone(freq, freq, 0.25, 'sine', 0.08, i * 0.09);
    });
  }

  gameOver() {
    this.playTone(349.23, 311.13, 0.18, 'triangle', 0.07, 0);
    this.playTone(293.66, 220, 0.32, 'triangle', 0.07, 0.16);
  }
}

const soundFX = new SoundEngine();

/* DOM Elements */
const boardEl = document.getElementById('board');
const deckEmptyStateEl = document.getElementById('deck-empty-state');
const emptyIconEl = document.getElementById('empty-icon');
const emptyTitleEl = document.getElementById('empty-title');
const emptyMessageEl = document.getElementById('empty-message');
const emptyActionBtn = document.getElementById('empty-action-btn');

const mainModeTitleEl = document.getElementById('main-mode-title');
const modeInstructionEl = document.getElementById('mode-instruction');
const levelDescEl = document.getElementById('level-description');
const modeBtns = document.querySelectorAll('.mode-btn');
const memoryModeViewEl = document.getElementById('memory-mode-view');
const tetrisModeViewEl = document.getElementById('tetris-mode-view');
const memoryOnlyEls = document.querySelectorAll('.memory-only');

const tetrisScoreEl = document.getElementById('tetris-score');
const tetrisMatchesEl = document.getElementById('tetris-matches');
const tetrisSpeedEl = document.getElementById('tetris-speed');
const tetrisPauseBtn = document.getElementById('tetris-pause-btn');
const tetrisRestartBtn = document.getElementById('tetris-restart-btn');
const tetrisNextPreviewEl = document.getElementById('tetris-next-preview');
const tetrisBoardEl = document.getElementById('tetris-board');
const tetrisLeftBtn = document.getElementById('tetris-left-btn');
const tetrisDownBtn = document.getElementById('tetris-down-btn');
const tetrisRightBtn = document.getElementById('tetris-right-btn');
const tetrisOutcomeEl = document.getElementById('tetris-outcome');
const tetrisOutcomeSummaryEl = document.getElementById('tetris-outcome-summary');
const tetrisRetryBtn = document.getElementById('tetris-retry-btn');

const levelBtns = document.querySelectorAll('.level-btn');
const weakDeckCountEl = document.getElementById('weak-deck-count');
const customTabTitleEl = document.getElementById('custom-tab-title');
const customDeckCountEl = document.getElementById('custom-deck-count');
const customDeckBarEl = document.getElementById('custom-deck-bar');
const activeCustomDeckSelectEl = document.getElementById('active-custom-deck-select');
const manageDecksInlineBtn = document.getElementById('manage-decks-inline-btn');

const coinsPillEl = document.getElementById('coins-pill');
const coinsCountEl = document.getElementById('coins-count');
const livesPillEl = document.getElementById('lives-pill');
const livesCountEl = document.getElementById('lives-count');
const streakPillEl = document.getElementById('streak-pill');
const streakCountEl = document.getElementById('streak-count');
const timerPillEl = document.getElementById('timer-pill');
const timerDisplayEl = document.getElementById('timer-display');
const matchesEl = document.getElementById('matches-count');
const practiceBadgeEl = document.getElementById('practice-badge');

const buyLifeBtn = document.getElementById('buy-life-btn');
const peekBtn = document.getElementById('peek-btn');
const hintBtn = document.getElementById('hint-btn');
const audioSpeedBtn = document.getElementById('audio-speed-btn');
const autoAudioBtn = document.getElementById('auto-audio-btn');
const voiceSettingsBtn = document.getElementById('voice-settings-btn');
const reviewBtn = document.getElementById('review-btn');
const customCardsBtn = document.getElementById('custom-cards-btn');
const shuffleBtn = document.getElementById('shuffle-btn');
const feedbackBannerEl = document.getElementById('feedback-banner');

const expPanelEl = document.getElementById('explanation-panel');
const expStatusBadgeEl = document.getElementById('exp-status-badge');
const expGrammarTagEl = document.getElementById('exp-grammar-tag');
const expTitleEl = document.getElementById('exp-title');
const expClueEl = document.getElementById('exp-clue');
const expDetailEl = document.getElementById('exp-detail');
const expLinksRowEl = document.getElementById('exp-links-row');
const expReversoLinkEl = document.getElementById('exp-reverso-link');
const expSpeakBtn = document.getElementById('exp-speak-btn');
const expCloseBtn = document.getElementById('exp-close-btn');

const outcomeBannerEl = document.getElementById('outcome-banner');
const outcomeTitleEl = document.getElementById('outcome-title');
const outcomeSummaryEl = document.getElementById('outcome-summary');
const outcomeRetryBtn = document.getElementById('outcome-retry-btn');
const outcomeNextBtn = document.getElementById('outcome-next-btn');

const notesHistoryEl = document.getElementById('notes-history');
const historyListEl = document.getElementById('history-list');
const progressStatusEl = document.getElementById('progress-status');
const devUnlockBtn = document.getElementById('dev-unlock-btn');

/* Modals */
const confirmModalEl = document.getElementById('confirm-modal');
const confirmModalTextEl = document.getElementById('confirm-modal-text');
const confirmCancelXBtn = document.getElementById('confirm-cancel-x');
const confirmStayBtn = document.getElementById('confirm-stay-btn');
const confirmLeaveBtn = document.getElementById('confirm-leave-btn');

const reviewModalEl = document.getElementById('review-modal');
const reviewModeEyebrowEl = document.getElementById('review-mode-eyebrow');
const reviewModalTitleEl = document.getElementById('review-modal-title');
const reviewModeNoteEl = document.getElementById('review-mode-note');
const reviewListEl = document.getElementById('review-list');

const customModalEl = document.getElementById('custom-modal');
const modalDeckSelectEl = document.getElementById('modal-deck-select');
const newDeckBtn = document.getElementById('new-deck-btn');
const renameDeckBtn = document.getElementById('rename-deck-btn');
const deleteDeckBtn = document.getElementById('delete-deck-btn');
const deckInlineEditorEl = document.getElementById('deck-inline-editor');
const deckNameInputEl = document.getElementById('deck-name-input');
const deckEmojiInputEl = document.getElementById('deck-emoji-input');
const deckInlineSaveBtn = document.getElementById('deck-inline-save-btn');
const deckInlineCancelBtn = document.getElementById('deck-inline-cancel-btn');

const customTabBtns = document.querySelectorAll('[data-custom-tab]');
const tabPanelCardsEl = document.getElementById('tab-panel-cards');
const tabPanelImportEl = document.getElementById('tab-panel-import');
const tabPanelExportEl = document.getElementById('tab-panel-export');

const customCardForm = document.getElementById('custom-card-form');
const editingCardIdEl = document.getElementById('editing-card-id');
const inputDeEl = document.getElementById('input-de');
const inputEsEl = document.getElementById('input-es');
const inputGrammarEl = document.getElementById('input-grammar');
const inputEmojiEl = document.getElementById('input-emoji');
const inputExplanationEl = document.getElementById('input-explanation');
const inputAudioUrlEl = document.getElementById('input-audio-url');
const saveCardSubmitBtn = document.getElementById('save-card-submit-btn');
const cancelEditCardBtn = document.getElementById('cancel-edit-card-btn');
const playCustomDeckBtn = document.getElementById('play-custom-deck-btn');
const savedCustomCountEl = document.getElementById('saved-custom-count');
const customSavedListEl = document.getElementById('custom-saved-list');

const importTargetModeEl = document.getElementById('import-target-mode');
const importNewDeckWrapEl = document.getElementById('import-new-deck-wrap');
const importNewDeckNameEl = document.getElementById('import-new-deck-name');
const importTextareaEl = document.getElementById('import-textarea');
const importSummaryEl = document.getElementById('import-summary');
const runImportBtn = document.getElementById('run-import-btn');

const exportTextareaEl = document.getElementById('export-textarea');
const exportFeedbackEl = document.getElementById('export-feedback');
const copyExportBtn = document.getElementById('copy-export-btn');
const downloadExportBtn = document.getElementById('download-export-btn');

const voiceModalEl = document.getElementById('voice-modal');
const voiceSelectEl = document.getElementById('voice-select');
const voiceStatusNoteEl = document.getElementById('voice-status-note');
const testVoiceBtn = document.getElementById('test-voice-btn');

/* Game State */
let activeMode = 'memory'; // 'memory' | 'tetris'
let currentLevelId = 'A1'; // 'A1'..'C1' | 'weak' | 'custom'
let unlockedMcerCount = 1; // 1..5
let completedLevels = [];
let coins = 0;
let customDecks = [];
let selectedCustomDeckId = '';
let migratedLegacyCustom = false;
let activeRoundPairs = [];
let lastRoundPairIdsByLevel = {};
let deckEditorMode = null;

let weakPoints = [];
let audioRate = DEFAULT_NORMAL_RATE;
let autoAudio = false;
let selectedVoiceURI = '';

let roundSeq = 0;
let lives = 12;
let timeLeft = null;
let timerIntervalId = null;

let cards = [];
let flippedIndices = [];
let matchedPairIds = new Set();
let discoveredPairs = [];
let pairColorMap = new Map();
let attempts = 0;
let consecutiveMatches = 0;
let usedHelpThisRound = false;
let isLocked = false;
let isPeeking = false;
let isRoundEnded = false;
let isModalOpen = false;
let currentExplainedPair = null;
let selectedVoice = null;
let activeUtterance = null;
let activeAudioEl = null;
let feedbackTimeoutId = null;
let pendingConfirmAction = null;

/* Tetris State */
let tetrisGrid = [];
let tetrisActive = null;
let tetrisNext = null;
let tetrisNextType = 'de';
let tetrisScore = 0;
let tetrisMatches = 0;
let tetrisStreak = 0;
let tetrisPaused = false;
let tetrisGameOver = false;
let tetrisTimerId = null;
let tetrisPairsPool = [];

function createUniqueId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function normalizeCustomCard(rawCard) {
  const emoji = rawCard.emoji || LEGACY_ICON_TO_EMOJI[rawCard.icon] || '🐾';
  return {
    id: rawCard.id ? String(rawCard.id) : createUniqueId('card'),
    emoji,
    de: String(rawCard.de || '').trim(),
    esClue: String(rawCard.esClue || '').trim(),
    grammarTag: String(rawCard.grammarTag || '').trim(),
    explanation: String(rawCard.explanation || '').trim(),
    audioUrl: String(rawCard.audioUrl || '').trim(),
    mistakes: typeof rawCard.mistakes === 'number' ? rawCard.mistakes : 0,
    practicedCount: typeof rawCard.practicedCount === 'number' ? rawCard.practicedCount : 0
  };
}

function normalizeWeakPoint(rawWeak) {
  const wins = typeof rawWeak.aciertosSeguidos === 'number'
    ? rawWeak.aciertosSeguidos
    : (typeof rawWeak.consecutiveWins === 'number' ? rawWeak.consecutiveWins : 0);
  const lastId = rawWeak.ultimaPartidaId !== undefined
    ? rawWeak.ultimaPartidaId
    : (rawWeak.lastWonRoundId !== undefined ? rawWeak.lastWonRoundId : null);

  return {
    id: rawWeak.id,
    emoji: rawWeak.emoji || LEGACY_ICON_TO_EMOJI[rawWeak.icon] || '🐾',
    de: String(rawWeak.de || ''),
    esClue: String(rawWeak.esClue || ''),
    grammarTag: String(rawWeak.grammarTag || ''),
    ruleHint: String(rawWeak.ruleHint || ''),
    explanation: String(rawWeak.explanation || ''),
    audioUrl: String(rawWeak.audioUrl || ''),
    levelOrigin: rawWeak.levelOrigin || 'A1',
    aciertosSeguidos: wins,
    ultimaPartidaId: lastId
  };
}

function getActiveCustomDeck() {
  if (customDecks.length === 0) {
    const fallbackDeck = {
      id: createUniqueId('deck'),
      name: 'Mis tarjetas',
      emoji: '🐾',
      pairs: []
    };
    customDecks.push(fallbackDeck);
    selectedCustomDeckId = fallbackDeck.id;
  }
  return customDecks.find((d) => d.id === selectedCustomDeckId) || customDecks[0];
}

function getAllCustomPairs() {
  return customDecks.flatMap((d) => d.pairs);
}

/* Persistence & Migration */
function loadProgress() {
  try {
    let raw = window.localStorage.getItem(STORAGE_KEY);
    let fromLegacy = false;

    if (!raw) {
      for (const legacyKey of LEGACY_KEYS) {
        raw = window.localStorage.getItem(legacyKey);
        if (raw) {
          fromLegacy = true;
          if (!window.localStorage.getItem(BACKUP_KEY)) {
            window.localStorage.setItem(BACKUP_KEY, raw);
          }
          break;
        }
      }
    }

    if (raw) {
      const parsed = JSON.parse(raw);
      if (typeof parsed.coins === 'number' && parsed.coins >= 0) {
        coins = Math.floor(parsed.coins);
      }

      if (typeof parsed.unlockedMcerCount === 'number') {
        unlockedMcerCount = Math.min(5, Math.max(1, Math.floor(parsed.unlockedMcerCount)));
      } else if (typeof parsed.unlockedLevel === 'number') {
        unlockedMcerCount = Math.min(5, Math.max(1, Math.floor(parsed.unlockedLevel)));
      }

      if (Array.isArray(parsed.completedLevels)) {
        const legacyMap = { 1: 'A1', 2: 'A2', 3: 'B1', 4: 'B1', 5: 'B2', 6: 'C1' };
        const migratedSet = new Set();
        parsed.completedLevels.forEach((entry) => {
          if (MCER_LEVELS.includes(entry)) {
            migratedSet.add(entry);
          } else if (typeof entry === 'number' && legacyMap[entry]) {
            migratedSet.add(legacyMap[entry]);
          }
        });
        completedLevels = Array.from(migratedSet);
      }

      if (Array.isArray(parsed.weakPoints)) {
        weakPoints = parsed.weakPoints
          .filter((w) => w && w.id !== undefined && w.de && w.esClue)
          .map(normalizeWeakPoint);
      }

      if (parsed.audioRate === SLOW_RATE || parsed.audioRate === DEFAULT_NORMAL_RATE) {
        audioRate = parsed.audioRate;
      } else if (parsed.audioRate === 0.92) {
        audioRate = DEFAULT_NORMAL_RATE;
      }

      if (typeof parsed.autoAudio === 'boolean') {
        autoAudio = parsed.autoAudio;
      }
      if (typeof parsed.selectedVoiceURI === 'string') {
        selectedVoiceURI = parsed.selectedVoiceURI;
      }
      if (typeof parsed.migratedLegacyCustom === 'boolean') {
        migratedLegacyCustom = parsed.migratedLegacyCustom;
      }

      if (Array.isArray(parsed.customDecks)) {
        customDecks = parsed.customDecks
          .filter((d) => d && d.name)
          .map((d) => ({
            id: d.id ? String(d.id) : createUniqueId('deck'),
            name: String(d.name).trim() || 'Mazo sin nombre',
            emoji: d.emoji || '🐾',
            pairs: Array.isArray(d.pairs)
              ? d.pairs.filter((p) => p && p.de && p.esClue).map(normalizeCustomCard)
              : []
          }));
      }
      if (typeof parsed.selectedCustomDeckId === 'string') {
        selectedCustomDeckId = parsed.selectedCustomDeckId;
      }

      if (Array.isArray(parsed.customPairs) && parsed.customPairs.length > 0 && !migratedLegacyCustom) {
        const legacyValid = parsed.customPairs.filter((p) => p && p.de && p.esClue).map(normalizeCustomCard);
        if (legacyValid.length > 0) {
          let targetDeck = customDecks.find((d) => d.name === 'Mis tarjetas');
          if (!targetDeck) {
            targetDeck = {
              id: createUniqueId('deck'),
              name: 'Mis tarjetas',
              emoji: '🐾',
              pairs: []
            };
            customDecks.unshift(targetDeck);
          }
          const existingIds = new Set(targetDeck.pairs.map((p) => p.id));
          legacyValid.forEach((card) => {
            if (!existingIds.has(card.id)) {
              targetDeck.pairs.push(card);
            }
          });
          selectedCustomDeckId = targetDeck.id;
        }
        migratedLegacyCustom = true;
      } else if (fromLegacy) {
        migratedLegacyCustom = true;
      }
    }

    getActiveCustomDeck();
    saveProgress();
  } catch (_) {
    getActiveCustomDeck();
  }
}

function saveProgress() {
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        coins,
        unlockedMcerCount,
        completedLevels,
        customDecks,
        selectedCustomDeckId,
        migratedLegacyCustom,
        weakPoints,
        audioRate,
        autoAudio,
        selectedVoiceURI
      })
    );
  } catch (_) {
    // Ignore storage errors
  }
}

/* External JSON Deck Loader (fetch with safe offline fallback) */
async function loadExternalDecks() {
  try {
    const response = await fetch('./data/mazos.json', { cache: 'no-cache' });
    if (!response.ok) return;
    const data = await response.json();
    if (!data || !data.levels) return;

    MCER_LEVELS.forEach((code) => {
      const lvl = data.levels[code];
      if (lvl && Array.isArray(lvl.pairs) && lvl.pairs.length >= 6) {
        LEVELS[code] = {
          id: code,
          name: lvl.name || code,
          subtitle: lvl.subtitle || `${code} (6 pares aleatorios)`,
          studySummary: lvl.studySummary || '',
          initialLives: typeof lvl.initialLives === 'number' ? lvl.initialLives : 10,
          timeLimit: lvl.timeLimit ?? null,
          pairs: lvl.pairs.map((p) => ({
            id: String(p.id),
            emoji: p.emoji || '🐾',
            de: String(p.de || ''),
            grammarTag: String(p.grammarTag || ''),
            esClue: String(p.esClue || ''),
            ruleHint: String(p.ruleHint || ''),
            explanation: String(p.explanation || ''),
            audioUrl: String(p.audioUrl || '')
          }))
        };
      }
    });
  } catch (_) {
    // Safe fallback already loaded in LEVELS
  }
}

/* Random 6-Pair Selector (avoiding previous round repeats when enough pairs exist) */
function selectRandomPairsForMcer(levelId, bankPairs) {
  const previousIds = new Set(lastRoundPairIdsByLevel[levelId] || []);
  const freshPool = bankPairs.filter((p) => !previousIds.has(p.id));
  let chosen = [];

  if (freshPool.length >= 6) {
    chosen = shuffleArray(freshPool).slice(0, 6);
  } else {
    const remaining = shuffleArray(bankPairs.filter((p) => previousIds.has(p.id)));
    chosen = [...shuffleArray(freshPool), ...remaining.slice(0, Math.max(0, 6 - freshPool.length))];
  }

  lastRoundPairIdsByLevel[levelId] = chosen.map((p) => p.id);
  return chosen;
}

function selectPairsForCustomRound(deckPairs) {
  if (deckPairs.length <= 6) {
    return [...deckPairs];
  }
  const hasStats = deckPairs.some((p) => (p.mistakes || 0) > 0 || (p.practicedCount || 0) > 0);
  const copy = [...deckPairs];
  if (!hasStats) {
    return shuffleArray(copy).slice(0, 6);
  }
  copy.sort((a, b) => {
    const mistakeDiff = (b.mistakes || 0) - (a.mistakes || 0);
    if (mistakeDiff !== 0) return mistakeDiff;
    const practiceDiff = (a.practicedCount || 0) - (b.practicedCount || 0);
    if (practiceDiff !== 0) return practiceDiff;
    return Math.random() - 0.5;
  });
  return copy.slice(0, 6);
}

/* Active Level & Economy Mode */
function isPracticeLevel(levelId) {
  if (levelId === 'custom') return true;
  if (MCER_LEVELS.includes(levelId)) {
    return completedLevels.includes(levelId);
  }
  return false;
}

function getLevelConfig(levelId) {
  if (levelId === 'weak') {
    const roundPairs = activeRoundPairs.length > 0 ? activeRoundPairs : weakPoints.slice(0, 6);
    return {
      id: 'weak',
      name: 'Puntos débiles',
      subtitle: `Puntos débiles (${weakPoints.length} pendientes): acierta cada par en 2 partidas distintas para dominarlo.`,
      studySummary: 'Mazo de refuerzo automático con expresiones en las que perdiste vidas.',
      initialLives: Math.max(8, roundPairs.length * 2),
      timeLimit: null,
      pairs: roundPairs,
      totalPool: weakPoints
    };
  }
  if (levelId === 'custom') {
    const deck = getActiveCustomDeck();
    const roundPairs = activeRoundPairs.length > 0 ? activeRoundPairs : deck.pairs;
    const subsetNote = deck.pairs.length > 6 ? ' (6 elegidas para esta ronda)' : '';
    return {
      id: 'custom',
      name: `${deck.emoji} ${deck.name}`,
      subtitle: `Mazo «${deck.name}» (${deck.pairs.length} pares${subsetNote}): modo práctica con tus tarjetas.`,
      studySummary: `Tarjetas del mazo «${deck.name}».`,
      initialLives: Math.max(10, roundPairs.length + 4),
      timeLimit: null,
      pairs: roundPairs,
      totalPool: deck.pairs
    };
  }
  const base = LEVELS[levelId] || LEVELS.A1;
  const roundPairs = activeRoundPairs.length > 0 ? activeRoundPairs : base.pairs.slice(0, 6);
  return {
    ...base,
    pairs: roundPairs,
    totalPool: base.pairs
  };
}

function hasRoundProgress() {
  if (isRoundEnded) return false;
  const levelConfig = getLevelConfig(currentLevelId);
  if (levelConfig.pairs.length === 0) return false;
  return (
    attempts > 0 ||
    matchedPairIds.size > 0 ||
    flippedIndices.length > 0 ||
    cards.some((c) => c.vistaAntes)
  );
}

/* Improved Voice Selection (de-DE, less robotic) */
function scoreGermanVoice(voice) {
  if (!voice || !voice.lang) return -1;
  const lang = voice.lang.toLowerCase();
  if (!lang.startsWith('de')) return -1;

  let score = lang === 'de-de' ? 60 : 20;
  const name = (voice.name || '').toLowerCase();

  const preferred = ['google', 'microsoft', 'natural', 'premium', 'enhanced', 'katja', 'conrad', 'anna', 'petra'];
  preferred.forEach((kw) => {
    if (name.includes(kw)) score += 25;
  });

  if (name.includes('neural') || name.includes('online')) score += 15;

  const lowQuality = ['compact', 'default', 'espeak', 'festival'];
  lowQuality.forEach((kw) => {
    if (name.includes(kw)) score -= 35;
  });

  if (voice.localService === false) score += 8;
  return score;
}

function getGermanVoicesSorted() {
  if (!('speechSynthesis' in window)) return [];
  return window.speechSynthesis
    .getVoices()
    .map((voice) => ({ voice, score: scoreGermanVoice(voice) }))
    .filter((entry) => entry.score >= 0)
    .sort((a, b) => b.score - a.score);
}

function pickGermanVoice() {
  if (!('speechSynthesis' in window)) return null;
  const allVoices = window.speechSynthesis.getVoices();
  if (selectedVoiceURI) {
    const manual = allVoices.find((v) => v.voiceURI === selectedVoiceURI);
    if (manual) return manual;
  }
  const germanSorted = getGermanVoicesSorted();
  return germanSorted.length > 0 ? germanSorted[0].voice : null;
}

function populateVoiceSelectUI() {
  if (!voiceSelectEl) return;
  const germanSorted = getGermanVoicesSorted();
  const autoBest = germanSorted.length > 0 ? germanSorted[0].voice : null;

  voiceSelectEl.innerHTML = '';
  const autoOpt = document.createElement('option');
  autoOpt.value = '';
  autoOpt.textContent = autoBest
    ? `Automática (${autoBest.name} · ${autoBest.lang})`
    : 'Automática (voz de-DE predeterminada del navegador)';
  voiceSelectEl.appendChild(autoOpt);

  germanSorted.forEach(({ voice }) => {
    const opt = document.createElement('option');
    opt.value = voice.voiceURI;
    opt.textContent = `${voice.name} (${voice.lang})`;
    voiceSelectEl.appendChild(opt);
  });

  voiceSelectEl.value = selectedVoiceURI || '';
  if (voiceSelectEl.value !== (selectedVoiceURI || '')) {
    voiceSelectEl.value = '';
  }

  if (germanSorted.length === 0) {
    voiceStatusNoteEl.textContent = 'No se detectaron voces alemanas dedicadas todavía; se usará la voz de respaldo del navegador.';
  } else {
    const active = pickGermanVoice();
    voiceStatusNoteEl.textContent = active
      ? `Voz activa: ${active.name} (${active.lang}) · Velocidad ${audioRate}x`
      : 'Usando voz de respaldo del sistema.';
  }
}

if ('speechSynthesis' in window) {
  selectedVoice = pickGermanVoice();
  window.speechSynthesis.addEventListener('voiceschanged', () => {
    selectedVoice = pickGermanVoice();
    if (voiceModalEl && !voiceModalEl.hidden) {
      populateVoiceSelectUI();
    }
  });
}

function unlockMobileMedia() {
  soundFX.unlock();
  if ('speechSynthesis' in window) {
    selectedVoice = pickGermanVoice();
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }
  }
}

document.addEventListener('pointerdown', unlockMobileMedia, { once: true, passive: true });
document.addEventListener('touchstart', unlockMobileMedia, { once: true, passive: true });

function stopAllSpeechAndAudio() {
  if (activeAudioEl) {
    try {
      activeAudioEl.pause();
      activeAudioEl.currentTime = 0;
    } catch (_) {
      // Ignore stop errors
    }
    activeAudioEl = null;
  }
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  document.querySelectorAll('.is-speaking').forEach((el) => {
    el.classList.remove('is-speaking');
  });
}

function isValidAudioUrl(url) {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed, window.location.href);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:' || parsed.protocol === 'blob:' || parsed.protocol === 'data:';
  } catch (_) {
    return false;
  }
}

function speakWithSpeechSynthesis(text, triggerButton = null) {
  if (!('speechSynthesis' in window)) return;

  selectedVoice = pickGermanVoice();
  if (window.speechSynthesis.paused) {
    window.speechSynthesis.resume();
  }

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'de-DE';
  utterance.rate = audioRate;
  utterance.pitch = 1.0;
  utterance.volume = 1.0;
  if (selectedVoice) {
    utterance.voice = selectedVoice;
  }

  if (triggerButton) {
    triggerButton.classList.add('is-speaking');
    const clearSpeaking = () => {
      triggerButton.classList.remove('is-speaking');
      activeUtterance = null;
    };
    utterance.addEventListener('end', clearSpeaking);
    utterance.addEventListener('error', clearSpeaking);
  } else {
    utterance.addEventListener('end', () => {
      activeUtterance = null;
    });
  }

  activeUtterance = utterance;
  window.speechSynthesis.speak(utterance);
}

function speakGerman(text, triggerButton = null, audioUrl = '') {
  soundFX.unlock();
  stopAllSpeechAndAudio();

  if (isValidAudioUrl(audioUrl)) {
    const audio = new Audio(audioUrl);
    activeAudioEl = audio;
    if (triggerButton) {
      triggerButton.classList.add('is-speaking');
    }

    const fallbackToTTS = () => {
      if (activeAudioEl === audio) activeAudioEl = null;
      if (triggerButton) triggerButton.classList.remove('is-speaking');
      speakWithSpeechSynthesis(text, triggerButton);
    };

    audio.addEventListener('ended', () => {
      if (activeAudioEl === audio) activeAudioEl = null;
      if (triggerButton) triggerButton.classList.remove('is-speaking');
    });
    audio.addEventListener('error', fallbackToTTS, { once: true });

    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(fallbackToTTS);
    }
    return;
  }

  speakWithSpeechSynthesis(text, triggerButton);
}

/* Helpers */
function shuffleArray(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function triggerPop(element) {
  element.classList.remove('is-pop');
  void element.offsetWidth;
  element.classList.add('is-pop');
}

function showFeedback(message, variant = 'normal', durationMs = 2600) {
  if (feedbackTimeoutId) {
    window.clearTimeout(feedbackTimeoutId);
  }
  feedbackBannerEl.textContent = message;
  feedbackBannerEl.className = 'feedback-banner';
  if (variant === 'loss') feedbackBannerEl.classList.add('is-loss');
  if (variant === 'bonus') feedbackBannerEl.classList.add('is-bonus');
  if (variant === 'fair') feedbackBannerEl.classList.add('is-fair');
  feedbackBannerEl.hidden = false;

  feedbackTimeoutId = window.setTimeout(() => {
    feedbackBannerEl.hidden = true;
  }, durationMs);
}

function buildDeck(levelConfig) {
  const deck = [];
  pairColorMap = new Map();

  levelConfig.pairs.forEach((pair, idx) => {
    const pastelColor = PAIR_PASTEL_COLORS[idx % PAIR_PASTEL_COLORS.length];
    pairColorMap.set(pair.id, pastelColor);

    deck.push({
      uid: `de-${pair.id}`,
      pairId: pair.id,
      type: 'de',
      text: pair.de,
      grammarTag: pair.grammarTag || '',
      emoji: pair.emoji || '🐾',
      audioUrl: pair.audioUrl || '',
      color: pastelColor,
      vistaAntes: false
    });
    deck.push({
      uid: `es-${pair.id}`,
      pairId: pair.id,
      type: 'es',
      text: pair.esClue,
      emoji: pair.emoji || '🐾',
      color: pastelColor,
      vistaAntes: false
    });
  });

  return shuffleArray(deck);
}

function createAudioIconSvg() {
  return `
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
    </svg>
  `;
}

function setCardAccessibilityState(cardEl, index, revealed) {
  const backFace = cardEl.querySelector('.card-back');
  const frontFace = cardEl.querySelector('.card-front');
  const flipBtn = cardEl.querySelector('.card-button');
  const audioBtn = cardEl.querySelector('.btn-audio');

  if (revealed) {
    backFace.setAttribute('aria-hidden', 'true');
    flipBtn.tabIndex = -1;
    frontFace.setAttribute('aria-hidden', 'false');
    frontFace.inert = false;
    if (audioBtn) audioBtn.tabIndex = 0;
  } else {
    backFace.setAttribute('aria-hidden', 'false');
    flipBtn.setAttribute('aria-label', `Carta ${index + 1}, boca abajo`);
    flipBtn.tabIndex = 0;
    frontFace.setAttribute('aria-hidden', 'true');
    frontFace.inert = true;
    if (audioBtn) audioBtn.tabIndex = -1;
  }
}

function renderBoard() {
  const levelConfig = getLevelConfig(currentLevelId);
  boardEl.innerHTML = '';

  const isEmptyWeak = levelConfig.id === 'weak' && weakPoints.length === 0;
  const isEmptyCustom = levelConfig.id === 'custom' && getActiveCustomDeck().pairs.length < 2;
  const showEmpty = isEmptyWeak || isEmptyCustom;

  deckEmptyStateEl.hidden = !showEmpty;
  boardEl.hidden = showEmpty;

  if (isEmptyWeak) {
    emptyIconEl.textContent = '🎯';
    emptyTitleEl.textContent = 'Sin puntos débiles pendientes';
    emptyMessageEl.textContent = 'No tienes pares fallados por reforzar. Cuando pierdas una vida en algún par, aparecerá aquí automáticamente.';
    emptyActionBtn.hidden = true;
    return;
  }

  if (isEmptyCustom) {
    const deck = getActiveCustomDeck();
    emptyIconEl.textContent = deck.emoji || '🐾';
    emptyTitleEl.textContent = `«${deck.name}» necesita al menos 2 pares`;
    emptyMessageEl.textContent = `Este mazo tiene ${deck.pairs.length} par(es). Agrega o importa al menos 2 pares para iniciar la partida.`;
    emptyActionBtn.textContent = '➕ Agregar o importar tarjetas';
    emptyActionBtn.hidden = false;
    return;
  }

  cards.forEach((card, index) => {
    const isMatched = matchedPairIds.has(card.pairId);
    const cardEl = document.createElement('article');
    cardEl.className = 'memory-card';
    cardEl.style.setProperty('--pair-color', card.color);
    if (isMatched) {
      cardEl.classList.add('is-matched');
    }
    cardEl.setAttribute('role', 'listitem');
    cardEl.dataset.index = String(index);

    const backFace = document.createElement('div');
    backFace.className = 'card-face card-back';

    const flipBtn = document.createElement('button');
    flipBtn.type = 'button';
    flipBtn.className = 'card-button';
    flipBtn.innerHTML = `
      <span class="card-emblem" aria-hidden="true">🐾</span>
      <span class="card-back-hint">Carta ${index + 1}</span>
    `;
    flipBtn.addEventListener('click', () => handleCardFlip(index));
    backFace.appendChild(flipBtn);

    const frontFace = document.createElement('div');
    frontFace.className = 'card-face card-front';

    const topRow = document.createElement('div');
    topRow.className = 'card-top-row';

    const langBadge = document.createElement('span');
    langBadge.className = `lang-tag ${card.type === 'de' ? 'lang-tag--de' : 'lang-tag--es'}`;
    langBadge.textContent = card.type === 'de' ? 'DE' : 'ES';
    topRow.appendChild(langBadge);

    if (card.type === 'de' && card.grammarTag) {
      const grammarEl = document.createElement('span');
      grammarEl.className = 'grammar-hint';
      grammarEl.textContent = card.grammarTag;
      grammarEl.title = card.grammarTag;
      topRow.appendChild(grammarEl);
    }

    const bodyEl = document.createElement('div');
    bodyEl.className = 'card-body';

    const iconWrap = document.createElement('span');
    iconWrap.className = 'pair-illustration';
    const emojiEl = document.createElement('span');
    emojiEl.className = 'pair-emoji';
    emojiEl.setAttribute('aria-hidden', 'true');
    emojiEl.textContent = card.emoji || '🐾';
    iconWrap.appendChild(emojiEl);
    bodyEl.appendChild(iconWrap);

    const textEl = document.createElement('p');
    textEl.className = card.type === 'de' ? 'card-text--de' : 'card-text--es';
    textEl.textContent = card.text;
    bodyEl.appendChild(textEl);

    const footerEl = document.createElement('div');
    footerEl.className = 'card-footer';

    if (card.type === 'de') {
      const audioBtn = document.createElement('button');
      audioBtn.type = 'button';
      audioBtn.className = 'btn-audio';
      audioBtn.setAttribute('aria-label', `Escuchar pronunciación de ${card.text}`);
      audioBtn.innerHTML = `${createAudioIconSvg()}<span>Oír</span>`;
      audioBtn.addEventListener('click', (event) => {
        event.stopPropagation();
        speakGerman(card.text, audioBtn, card.audioUrl);
      });
      footerEl.appendChild(audioBtn);
    } else {
      const sublabel = document.createElement('span');
      sublabel.className = 'clue-sublabel';
      sublabel.textContent = 'Pista en español';
      footerEl.appendChild(sublabel);
    }

    frontFace.appendChild(topRow);
    frontFace.appendChild(bodyEl);
    frontFace.appendChild(footerEl);

    const innerEl = document.createElement('div');
    innerEl.className = 'card-inner';
    innerEl.appendChild(backFace);
    innerEl.appendChild(frontFace);

    cardEl.appendChild(innerEl);
    boardEl.appendChild(cardEl);
    setCardAccessibilityState(cardEl, index, isMatched);
  });
}

function renderCustomDeckSelectors() {
  const activeDeck = getActiveCustomDeck();
  [activeCustomDeckSelectEl, modalDeckSelectEl].forEach((selectEl) => {
    if (!selectEl) return;
    selectEl.innerHTML = '';
    customDecks.forEach((deck) => {
      const opt = document.createElement('option');
      opt.value = deck.id;
      opt.textContent = `${deck.emoji} ${deck.name} (${deck.pairs.length}p)`;
      selectEl.appendChild(opt);
    });
    selectEl.value = activeDeck.id;
  });

  if (customDeckBarEl) {
    customDeckBarEl.hidden = currentLevelId !== 'custom';
  }
  if (deleteDeckBtn) {
    deleteDeckBtn.disabled = customDecks.length <= 1;
  }
}

function updateLevelButtonsUI() {
  levelBtns.forEach((btn) => {
    const rawLevel = btn.dataset.level;
    if (rawLevel === 'custom') {
      btn.classList.toggle('is-active', currentLevelId === 'custom');
      btn.classList.remove('is-locked');
      return;
    }
    if (rawLevel === 'weak') {
      btn.classList.toggle('is-active', currentLevelId === 'weak');
      btn.classList.remove('is-locked');
      return;
    }

    const mcerIndex = MCER_LEVELS.indexOf(rawLevel);
    const titleSpan = btn.querySelector('.level-title');
    const isLockedLevel = mcerIndex >= unlockedMcerCount;
    const isDone = completedLevels.includes(rawLevel);

    btn.classList.toggle('is-active', rawLevel === currentLevelId);
    btn.classList.toggle('is-locked', isLockedLevel);
    btn.setAttribute('aria-disabled', isLockedLevel ? 'true' : 'false');

    if (titleSpan) {
      titleSpan.textContent = isLockedLevel ? `🔒 ${rawLevel}` : isDone ? `✓ ${rawLevel}` : rawLevel;
    }
  });

  const activeDeck = getActiveCustomDeck();
  const totalCustomPairs = getAllCustomPairs().length;
  weakDeckCountEl.textContent = `${weakPoints.length}p`;
  customTabTitleEl.textContent = `${activeDeck.emoji} Mis Mazos`;
  customDeckCountEl.textContent = `${customDecks.length}m · ${totalCustomPairs}p`;
  if (progressStatusEl) progressStatusEl.textContent = `Progreso guardado · MCER: ${unlockedMcerCount}/5 · Débiles: ${weakPoints.length} · Mazos: ${customDecks.length}`;
  if (devUnlockBtn) devUnlockBtn.hidden = !IS_DEV_MODE || unlockedMcerCount >= 5;
  renderCustomDeckSelectors();
}

function updateAudioControlsUI() {
  audioSpeedBtn.textContent = audioRate === SLOW_RATE ? '🐢 0.75x' : '🔊 1.0x';
  autoAudioBtn.textContent = autoAudio ? 'Auto-audio: ON' : 'Auto-audio: OFF';
  autoAudioBtn.setAttribute('aria-pressed', autoAudio ? 'true' : 'false');
  autoAudioBtn.classList.toggle('is-active-toggle', autoAudio);
}

function updateAppTitle() {
  const levelConfig = getLevelConfig(currentLevelId);
  const deckTitle = levelConfig.name;
  const modeLabel = activeMode === 'tetris' ? 'Tetris de palabras' : 'GrammatikMemory';

 mainModeTitleEl.textContent = 'Lerne mit Rupert';
  document.title = `Lerne mit Rupert · ${modeLabel} — ${deckTitle}`;
  modeInstructionEl.textContent =
    activeMode === 'tetris'
      ? 'Mueve cada ficha que cae (flechas o tocando una columna) sobre su pareja alemán–español.'
      : 'Empareja cada expresión en alemán con su pista en español.';
}

function updateHud() {
  const levelConfig = getLevelConfig(currentLevelId);
  const activeDeck = getActiveCustomDeck();
  const practice = isPracticeLevel(currentLevelId);

  coinsCountEl.textContent = String(coins);
  livesCountEl.textContent = String(lives);
  streakCountEl.textContent = String(consecutiveMatches);
  matchesEl.textContent = `${matchedPairIds.size} / ${levelConfig.pairs.length}`;

  const playable =
    activeMode === 'memory' &&
    !isRoundEnded &&
    !(currentLevelId === 'custom' && activeDeck.pairs.length < 2) &&
    !(currentLevelId === 'weak' && weakPoints.length === 0);

  const canSpendCoins = playable && !practice;

  livesPillEl.classList.toggle('is-low', lives <= 3);
  practiceBadgeEl.hidden = !practice;

  buyLifeBtn.disabled = coins < 25 || !canSpendCoins;
  buyLifeBtn.classList.toggle('is-suggested', lives <= 3 && coins >= 25 && canSpendCoins);
  buyLifeBtn.title = practice ? 'Desactivado en modo práctica' : '';
  peekBtn.disabled = coins < 15 || !canSpendCoins || isLocked || isPeeking;
  peekBtn.title = practice ? 'Desactivado en modo práctica' : '';
  hintBtn.disabled = coins < 10 || !canSpendCoins || isLocked || isPeeking || flippedIndices.length !== 1;
  hintBtn.title = practice ? 'Desactivado en modo práctica' : '';

  if (timeLeft === null) {
    timerDisplayEl.textContent = 'Sin límite';
    timerPillEl.classList.remove('is-timer-warning');
  } else {
    timerDisplayEl.textContent = formatTime(timeLeft);
    timerPillEl.classList.toggle('is-timer-warning', timeLeft <= 15 && !isRoundEnded);
  }
}

function stopTimer() {
  if (timerIntervalId) {
    window.clearInterval(timerIntervalId);
    timerIntervalId = null;
  }
}

function startTimerIfNeeded() {
  stopTimer();
  const levelConfig = getLevelConfig(currentLevelId);
  if (levelConfig.timeLimit === null) return;

  timerIntervalId = window.setInterval(() => {
    if (isRoundEnded || isModalOpen || isPeeking) return;
    timeLeft = Math.max(0, timeLeft - 1);
    updateHud();

    if (timeLeft <= 0) {
      endRound(false, '¡Se acabó el tiempo! El reloj llegó a cero.');
    }
  }, 1000);
}

/* Explanation Panel (Fixed floating overlay — never pushes board) */
function showMatchExplanation(pair) {
  currentExplainedPair = pair;
  const pairColor = pairColorMap.get(pair.id) || '#c4b5fd';

  expPanelEl.className = 'explanation-panel explanation-panel--floating';
  expPanelEl.style.setProperty('--pair-color', pairColor);
  expStatusBadgeEl.textContent = 'Par encontrado';
  expGrammarTagEl.textContent = pair.grammarTag || '';
  expGrammarTagEl.hidden = !pair.grammarTag;
  expTitleEl.textContent = pair.de;
  expClueEl.textContent = `«${pair.esClue}»`;
  expDetailEl.textContent = pair.explanation || '';
  expDetailEl.hidden = !pair.explanation;
  expReversoLinkEl.href = `https://context.reverso.net/traduccion/aleman-espanol/${encodeURIComponent(pair.de)}`;
  expLinksRowEl.hidden = false;
  expSpeakBtn.hidden = false;
  expPanelEl.hidden = false;
}

function showFailureExplanation(reasonText) {
  currentExplainedPair = null;
  expPanelEl.className = 'explanation-panel explanation-panel--floating is-fail';
  expPanelEl.style.removeProperty('--pair-color');
  expStatusBadgeEl.textContent = 'Vida perdida';
  expGrammarTagEl.textContent = 'Regla justa';
  expGrammarTagEl.hidden = false;
  expTitleEl.textContent = reasonText;
  expClueEl.textContent = 'Consejo: los pares fallados se guardan en 🎯 Débiles para reforzarlos.';
  expDetailEl.textContent = 'Puedes continuar sin perder tu progreso.';
  expDetailEl.hidden = false;
  expLinksRowEl.hidden = true;
  expSpeakBtn.hidden = true;
  expPanelEl.hidden = false;
}

function showHintExplanation(pair) {
  currentExplainedPair = null;
  expPanelEl.className = 'explanation-panel explanation-panel--floating is-hint';
  expPanelEl.style.removeProperty('--pair-color');
  expStatusBadgeEl.textContent = 'Pista (-10 🪙)';
  expGrammarTagEl.textContent = pair.grammarTag || 'Sin regla';
  expGrammarTagEl.hidden = false;
  expTitleEl.textContent = 'Regla gramatical de la carta abierta';
  expClueEl.textContent = pair.ruleHint || (pair.grammarTag ? `Estructura: ${pair.grammarTag}.` : 'Esta tarjeta no tiene regla adicional guardada.');
  expDetailEl.textContent = 'La pareja y su posición siguen ocultas. Usa esta regla para deducirla.';
  expDetailEl.hidden = false;
  expLinksRowEl.hidden = true;
  expSpeakBtn.hidden = true;
  expPanelEl.hidden = false;
}

function hideExplanationPanel() {
  currentExplainedPair = null;
  if (expPanelEl) expPanelEl.hidden = true;
}

function renderHistory() {
  if (discoveredPairs.length === 0) {
    notesHistoryEl.hidden = true;
    historyListEl.innerHTML = '';
    return;
  }

  notesHistoryEl.hidden = false;
  historyListEl.innerHTML = '';

  discoveredPairs.forEach((pair) => {
    const pairColor = pairColorMap.get(pair.id) || '#c4b5fd';
    const itemBtn = document.createElement('button');
    itemBtn.type = 'button';
    itemBtn.className = 'history-item';
    itemBtn.style.setProperty('--pair-color', pairColor);

    const topDiv = document.createElement('div');
    topDiv.className = 'history-item-top';
    const deSpan = document.createElement('span');
    deSpan.className = 'history-item-de';
    deSpan.textContent = pair.de;
    topDiv.appendChild(deSpan);

    if (pair.grammarTag) {
      const tagSpan = document.createElement('span');
      tagSpan.className = 'history-item-tag';
      tagSpan.textContent = pair.grammarTag;
      topDiv.appendChild(tagSpan);
    }

    const esP = document.createElement('p');
    esP.className = 'history-item-es';
    esP.textContent = pair.esClue;

    itemBtn.appendChild(topDiv);
    itemBtn.appendChild(esP);
    itemBtn.addEventListener('click', () => {
      showMatchExplanation(pair);
      speakGerman(pair.de, null, pair.audioUrl || '');
    });
    historyListEl.appendChild(itemBtn);
  });
}

/* Weak Points Tracking (aciertosSeguidos + ultimaPartidaId) */
function findPairByIdAnywhere(pairId) {
  for (const lvl of Object.values(LEVELS)) {
    const found = lvl.pairs.find((p) => p.id === pairId);
    if (found) return { pair: found, origin: lvl.id };
  }
  const customFound = getAllCustomPairs().find((p) => p.id === pairId);
  if (customFound) return { pair: customFound, origin: 'custom' };
  const weakFound = weakPoints.find((w) => w.id === pairId);
  if (weakFound) return { pair: weakFound, origin: weakFound.levelOrigin || 'A1' };
  return null;
}

function updateCustomCardStats(pairId, isMistake) {
  for (const deck of customDecks) {
    const card = deck.pairs.find((p) => p.id === pairId);
    if (card) {
      if (isMistake) {
        card.mistakes = (card.mistakes || 0) + 1;
      } else {
        card.practicedCount = (card.practicedCount || 0) + 1;
      }
      saveProgress();
      return;
    }
  }
}

function recordWeakPoint(pairId) {
  const existing = weakPoints.find((w) => w.id === pairId);
  if (existing) {
    existing.aciertosSeguidos = 0;
    saveProgress();
    updateLevelButtonsUI();
    return;
  }

  const found = findPairByIdAnywhere(pairId);
  if (!found) return;

  weakPoints.push(
    normalizeWeakPoint({
      ...found.pair,
      levelOrigin: found.origin,
      aciertosSeguidos: 0,
      ultimaPartidaId: null
    })
  );
  saveProgress();
  updateLevelButtonsUI();
}

function handleWeakPointMatch(pairId) {
  const item = weakPoints.find((w) => w.id === pairId);
  if (!item) return null;

  if (item.ultimaPartidaId !== roundSeq) {
    item.aciertosSeguidos += 1;
    item.ultimaPartidaId = roundSeq;

    if (item.aciertosSeguidos >= 2) {
      weakPoints = weakPoints.filter((w) => w.id !== pairId);
      saveProgress();
      updateLevelButtonsUI();
      return `✨ ¡Dominado! «${item.de}» salió de Puntos débiles.`;
    }

    saveProgress();
    updateLevelButtonsUI();
  }
  return null;
}

function endRound(won, message) {
  isRoundEnded = true;
  isLocked = true;
  stopTimer();

  if (won && MCER_LEVELS.includes(currentLevelId)) {
    if (!completedLevels.includes(currentLevelId)) {
      completedLevels.push(currentLevelId);
    }
    const idx = MCER_LEVELS.indexOf(currentLevelId);
    if (idx + 1 >= unlockedMcerCount && unlockedMcerCount < 5) {
      unlockedMcerCount = idx + 2;
    }
    saveProgress();
    updateLevelButtonsUI();
  }

  updateHud();

  outcomeBannerEl.hidden = false;
  outcomeBannerEl.classList.toggle('is-defeat', !won);

  if (won) {
    soundFX.victory();
    const levelConfig = getLevelConfig(currentLevelId);
    outcomeTitleEl.textContent =
      currentLevelId === 'weak'
        ? '¡Ronda de Puntos débiles completada!'
        : currentLevelId === 'custom'
          ? '¡Mazo personal completado!'
          : currentLevelId === 'C1'
            ? '¡Nivel C1 completado! Maestría en Deutsch'
            : `¡Nivel ${levelConfig.id} completado!`;
    outcomeSummaryEl.textContent = message;
    const mcerIdx = MCER_LEVELS.indexOf(currentLevelId);
    outcomeNextBtn.hidden = mcerIdx === -1 || mcerIdx >= MCER_LEVELS.length - 1;
  } else {
    soundFX.gameOver();
    outcomeTitleEl.textContent = 'Partida terminada';
    outcomeSummaryEl.textContent = message;
    outcomeNextBtn.hidden = true;
  }
}

function handleCardFlip(index) {
  if (isLocked || isPeeking || isRoundEnded) return;

  soundFX.unlock();

  const card = cards[index];
  const cardEl = boardEl.children[index];

  if (!cardEl || flippedIndices.includes(index) || matchedPairIds.has(card.pairId)) {
    return;
  }

  soundFX.flip();
  cardEl.classList.add('is-flipped');
  setCardAccessibilityState(cardEl, index, true);
  flippedIndices.push(index);

  if (autoAudio && card.type === 'de') {
    speakGerman(card.text, cardEl.querySelector('.btn-audio'), card.audioUrl);
  }

  if (flippedIndices.length < 2) {
    updateHud();
    return;
  }

  const [firstIdx, secondIdx] = flippedIndices;
  const firstCard = cards[firstIdx];
  const secondCard = cards[secondIdx];

  if (firstCard.pairId === secondCard.pairId) {
    attempts += 1;
    firstCard.vistaAntes = true;
    secondCard.vistaAntes = true;
    matchedPairIds.add(firstCard.pairId);

    [firstIdx, secondIdx].forEach((idx) => {
      const el = boardEl.children[idx];
      el.classList.add('is-matched');
      setCardAccessibilityState(el, idx, true);
    });

    flippedIndices = [];
    consecutiveMatches += 1;

    const practiceMode = isPracticeLevel(currentLevelId);
    const hasStreakBonus = consecutiveMatches >= 2 && !usedHelpThisRound;
    let earnedCoins = 0;

    if (!practiceMode) {
      earnedCoins = hasStreakBonus ? 25 : 10;
      coins += earnedCoins;
      saveProgress();
    }

    const clearedMsg = handleWeakPointMatch(firstCard.pairId);
    if (currentLevelId === 'custom') {
      updateCustomCardStats(firstCard.pairId, false);
    }

    if (practiceMode) {
      soundFX.match();
      showFeedback(clearedMsg || '¡Par correcto! (Modo práctica: sin monedas extra)');
    } else if (hasStreakBonus) {
      soundFX.streak();
      showFeedback(
        clearedMsg || `¡Racha x${consecutiveMatches}! +10 🪙 y bono +15 🪙 (+${earnedCoins} 🪙)`,
        'bonus'
      );
      triggerPop(coinsPillEl);
    } else if (consecutiveMatches >= 2 && usedHelpThisRound) {
      soundFX.match();
      showFeedback(clearedMsg || '¡Par correcto! +10 🪙 (sin bono de racha por ayuda)');
      triggerPop(coinsPillEl);
    } else {
      soundFX.match();
      showFeedback(clearedMsg || '¡Par correcto! +10 🪙');
      triggerPop(coinsPillEl);
    }

    triggerPop(streakPillEl);
    updateHud();

    const levelConfig = getLevelConfig(currentLevelId);
    const matchedPair = levelConfig.pairs.find((p) => p.id === firstCard.pairId);
    if (matchedPair) {
      discoveredPairs.push(matchedPair);
      showMatchExplanation(matchedPair);
      renderHistory();
    }

    if (matchedPairIds.size === levelConfig.pairs.length) {
      endRound(
        true,
        `Resolviste los ${levelConfig.pairs.length} pares en ${attempts} intentos con ${lives} vidas restantes.`
      );
    }
  } else {
    const firstSeen = firstCard.vistaAntes;
    const secondSeen = secondCard.vistaAntes;
    const isFirstViewForBoth = !firstSeen && !secondSeen;

    firstCard.vistaAntes = true;
    secondCard.vistaAntes = true;
    isLocked = true;

    if (isFirstViewForBoth) {
      soundFX.firstLook();
      showFeedback('Carta descubierta — ¡memorízala!', 'fair', 1700);
      updateHud();

      window.setTimeout(() => {
        [firstIdx, secondIdx].forEach((idx) => {
          const el = boardEl.children[idx];
          if (el) {
            el.classList.remove('is-flipped');
            setCardAccessibilityState(el, idx, false);
          }
        });
        flippedIndices = [];
        isLocked = false;
        updateHud();
      }, 1500);
    } else {
      attempts += 1;
      consecutiveMatches = 0;
      lives = Math.max(0, lives - 1);
      soundFX.mismatch();
      triggerPop(livesPillEl);

      let reasonMsg = '−1 vida: ya habías visto esta carta';
      if (firstSeen && secondSeen) {
        reasonMsg = '−1 vida: ya habías visto ambas cartas';
      } else if (firstSeen) {
        reasonMsg = '−1 vida: ya habías visto la primera carta';
      }

      if (firstSeen) recordWeakPoint(firstCard.pairId);
      if (secondSeen && secondCard.pairId !== firstCard.pairId) recordWeakPoint(secondCard.pairId);
      if (currentLevelId === 'custom') {
        if (firstSeen) updateCustomCardStats(firstCard.pairId, true);
        if (secondSeen && secondCard.pairId !== firstCard.pairId) updateCustomCardStats(secondCard.pairId, true);
      }

      showFeedback(reasonMsg, 'loss', 2600);
      showFailureExplanation(reasonMsg);
      updateHud();

      window.setTimeout(() => {
        [firstIdx, secondIdx].forEach((idx) => {
          const el = boardEl.children[idx];
          if (el) {
            el.classList.remove('is-flipped');
            setCardAccessibilityState(el, idx, false);
          }
        });
        flippedIndices = [];

        if (lives <= 0) {
          endRound(false, 'Te quedaste sin vidas en este nivel. ¡Usa tus monedas para comprar vidas extra o repasa en Puntos débiles!');
        } else {
          isLocked = false;
          updateHud();
        }
      }, 1050);
    }
  }
}

function handleBuyLife() {
  if (coins < 25 || isRoundEnded || isPracticeLevel(currentLevelId)) return;
  soundFX.unlock();
  coins -= 25;
  lives += 1;
  saveProgress();
  soundFX.buyLife();
  triggerPop(livesPillEl);
  triggerPop(coinsPillEl);
  triggerPop(buyLifeBtn);
  updateHud();
  showFeedback('¡+1 Vida añadida! (-25 🪙)', 'bonus', 2200);
}

function handleQuickPeek() {
  if (coins < 15 || isRoundEnded || isLocked || isPeeking || isPracticeLevel(currentLevelId)) return;
  soundFX.unlock();
  coins -= 15;
  saveProgress();
  soundFX.peek();
  triggerPop(coinsPillEl);
  triggerPop(peekBtn);

  isPeeking = true;
  isLocked = true;
  flippedIndices = [];
  updateHud();
  showFeedback('👁️ ¡Vistazo rápido (3 segundos)! Memoriza las cartas (-15 🪙).', 'fair', 3000);

  cards.forEach((card, idx) => {
    const el = boardEl.children[idx];
    if (!el) return;
    el.classList.add('is-flipped');
    setCardAccessibilityState(el, idx, true);
  });

  window.setTimeout(() => {
    cards.forEach((card, idx) => {
      const el = boardEl.children[idx];
      if (!el) return;
      const isMatched = matchedPairIds.has(card.pairId);
      if (!isMatched) {
        el.classList.remove('is-flipped');
        setCardAccessibilityState(el, idx, false);
      }
    });
    isPeeking = false;
    isLocked = false;
    updateHud();
  }, 3000);
}

function handleGrammarHint() {
  if (coins < 10 || isRoundEnded || isLocked || isPeeking || flippedIndices.length !== 1 || isPracticeLevel(currentLevelId)) return;
  const openCard = cards[flippedIndices[0]];
  const levelConfig = getLevelConfig(currentLevelId);
  const pair = levelConfig.pairs.find((p) => p.id === openCard.pairId);
  if (!pair) return;

  soundFX.unlock();
  coins -= 10;
  saveProgress();
  soundFX.hint();
  triggerPop(coinsPillEl);
  triggerPop(hintBtn);
  updateHud();

  showHintExplanation(pair);
  showFeedback(`💡 Pista gramatical mostrada (-10 🪙): ${pair.grammarTag || 'Regla'}`, 'bonus', 2400);
}

/* Modals & Confirmations */
function openModal(modalEl) {
  isModalOpen = true;
  document.body.classList.add('modal-open');
  modalEl.hidden = false;
}

function closeModal(modalEl) {
  modalEl.hidden = true;
  isModalOpen = !reviewModalEl.hidden || !customModalEl.hidden || !confirmModalEl.hidden || !voiceModalEl.hidden;
  if (!isModalOpen) {
    document.body.classList.remove('modal-open');
  }
}

function requestConfirmAction(message, onConfirm) {
  pendingConfirmAction = onConfirm;
  confirmModalTextEl.textContent = message;
  openModal(confirmModalEl);
}

function openReviewModal() {
  const levelConfig = getLevelConfig(currentLevelId);
  const inActiveRound = hasRoundProgress();

  reviewListEl.innerHTML = '';

  if (inActiveRound) {
    usedHelpThisRound = true;
    reviewModeEyebrowEl.textContent = 'Ayuda en partida · Temporizador pausado · Sin bono de racha';
    reviewModalTitleEl.textContent = `Repaso parcial (${discoveredPairs.length} / ${levelConfig.pairs.length} resueltos)`;
    reviewModeNoteEl.textContent = `Ayuda activada (sin bono de racha en esta ronda). Solo ves pares ya resueltos y la guía: ${levelConfig.studySummary}`;
    reviewModeNoteEl.hidden = false;

    if (discoveredPairs.length === 0) {
      reviewListEl.innerHTML = '<p style="color: var(--text-muted); margin: 0;">Aún no has resuelto ningún par en esta ronda. Encuentra un par o usa «💡 Pista (10 🪙)».</p>';
    } else {
      discoveredPairs.forEach((pair, idx) => {
        reviewListEl.appendChild(createReviewCardElement(pair, idx));
      });
    }
  } else {
    reviewModeEyebrowEl.textContent = 'Estudiar antes';
    reviewModalTitleEl.textContent = `${levelConfig.name} (${levelConfig.pairs.length} pares)`;
    reviewModeNoteEl.textContent = levelConfig.studySummary;
    reviewModeNoteEl.hidden = false;

    if (levelConfig.pairs.length === 0) {
      reviewListEl.innerHTML = '<p style="color: var(--text-muted); margin: 0;">No hay tarjetas en este mazo todavía.</p>';
    } else {
      levelConfig.pairs.forEach((pair, idx) => {
        reviewListEl.appendChild(createReviewCardElement(pair, idx));
      });
    }
  }

  openModal(reviewModalEl);
}

function createReviewCardElement(pair, idx) {
  const pairColor = pairColorMap.get(pair.id) || PAIR_PASTEL_COLORS[idx % PAIR_PASTEL_COLORS.length];
  const itemEl = document.createElement('article');
  itemEl.className = 'review-card';
  itemEl.style.setProperty('--pair-color', pairColor);

  const headEl = document.createElement('div');
  headEl.className = 'review-card-head';

  const titleWrap = document.createElement('div');
  titleWrap.className = 'review-card-title-wrap';

  const iconSpan = document.createElement('span');
  iconSpan.className = 'review-icon';
  const emojiEl = document.createElement('span');
  emojiEl.className = 'pair-emoji';
  emojiEl.setAttribute('aria-hidden', 'true');
  emojiEl.textContent = pair.emoji || '🐾';
  iconSpan.appendChild(emojiEl);

  const textGroup = document.createElement('div');
  const deH3 = document.createElement('h3');
  deH3.className = 'review-de';
  deH3.textContent = pair.de;
  textGroup.appendChild(deH3);

  if (pair.grammarTag) {
    const tagSpan = document.createElement('span');
    tagSpan.className = 'review-tag';
    tagSpan.textContent = pair.grammarTag;
    textGroup.appendChild(tagSpan);
  }

  titleWrap.appendChild(iconSpan);
  titleWrap.appendChild(textGroup);

  const speakBtn = document.createElement('button');
  speakBtn.type = 'button';
  speakBtn.className = 'btn-audio-inline';
  speakBtn.setAttribute('aria-label', `Escuchar pronunciación de ${pair.de}`);
  speakBtn.innerHTML = `${createAudioIconSvg()} Oír`;
  speakBtn.addEventListener('click', () => speakGerman(pair.de, speakBtn, pair.audioUrl || ''));

  headEl.appendChild(titleWrap);
  headEl.appendChild(speakBtn);

  const esP = document.createElement('p');
  esP.className = 'review-es';
  esP.textContent = `«${pair.esClue}»`;

  itemEl.appendChild(headEl);
  itemEl.appendChild(esP);

  if (pair.explanation) {
    const expP = document.createElement('p');
    expP.className = 'review-exp';
    expP.textContent = pair.explanation;
    itemEl.appendChild(expP);
  }

  return itemEl;
}

function resetCardForm() {
  editingCardIdEl.value = '';
  customCardForm.reset();
  inputEmojiEl.value = getActiveCustomDeck().emoji || '🐾';
  saveCardSubmitBtn.textContent = 'Guardar tarjeta';
  cancelEditCardBtn.hidden = true;
}

function startEditingCard(pair) {
  editingCardIdEl.value = pair.id;
  inputDeEl.value = pair.de;
  inputEsEl.value = pair.esClue;
  inputGrammarEl.value = pair.grammarTag || '';
  inputEmojiEl.value = pair.emoji || '🐾';
  inputExplanationEl.value = pair.explanation || '';
  inputAudioUrlEl.value = pair.audioUrl || '';
  saveCardSubmitBtn.textContent = 'Guardar cambios';
  cancelEditCardBtn.hidden = false;
  switchCustomModalTab('cards');
  inputDeEl.focus();
}

function renderCustomSavedList() {
  const deck = getActiveCustomDeck();
  savedCustomCountEl.textContent = String(deck.pairs.length);
  customSavedListEl.innerHTML = '';

  if (deck.pairs.length === 0) {
    const emptyMsg = document.createElement('p');
    emptyMsg.style.cssText = 'color: var(--text-muted); font-size: 0.85rem; margin: 0;';
    emptyMsg.textContent = 'Este mazo todavía no tiene tarjetas. Agrega una arriba o usa «Pegar lista rápida».';
    customSavedListEl.appendChild(emptyMsg);
    return;
  }

  deck.pairs.forEach((pair) => {
    const row = document.createElement('div');
    row.className = 'custom-saved-item';

    const infoDiv = document.createElement('div');
    infoDiv.className = 'custom-saved-info';

    const deDiv = document.createElement('div');
    deDiv.className = 'custom-saved-de';
    deDiv.textContent = `${pair.emoji || '🐾'} ${pair.de} `;
    if (pair.grammarTag) {
      const tagBadge = document.createElement('span');
      tagBadge.className = 'badge-grammar';
      tagBadge.textContent = pair.grammarTag;
      deDiv.appendChild(tagBadge);
    }

    const esDiv = document.createElement('div');
    esDiv.className = 'custom-saved-es';
    esDiv.textContent = pair.esClue;

    infoDiv.appendChild(deDiv);
    infoDiv.appendChild(esDiv);

    const actionsDiv = document.createElement('div');
    actionsDiv.className = 'custom-saved-actions';

    const audioBtn = document.createElement('button');
    audioBtn.type = 'button';
    audioBtn.className = 'btn-icon-mini';
    audioBtn.setAttribute('aria-label', `Escuchar ${pair.de}`);
    audioBtn.textContent = '🔊';
    audioBtn.addEventListener('click', () => speakGerman(pair.de, audioBtn, pair.audioUrl || ''));

    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.className = 'btn-icon-mini';
    editBtn.setAttribute('aria-label', `Editar ${pair.de}`);
    editBtn.textContent = '✏️';
    editBtn.addEventListener('click', () => startEditingCard(pair));

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'btn-delete-custom';
    delBtn.setAttribute('aria-label', `Eliminar ${pair.de}`);
    delBtn.textContent = '🗑️';
    delBtn.addEventListener('click', () => {
      requestConfirmAction(
        `¿Seguro que quieres borrar la tarjeta «${pair.de}»?`,
        () => {
          deck.pairs = deck.pairs.filter((p) => p.id !== pair.id);
          weakPoints = weakPoints.filter((w) => w.id !== pair.id);
          if (editingCardIdEl.value === pair.id) {
            resetCardForm();
          }
          saveProgress();
          updateLevelButtonsUI();
          renderCustomSavedList();
          refreshExportTextarea();
          if (currentLevelId === 'custom' && !hasRoundProgress() && !hasTetrisProgress()) {
            startActiveMode('custom');
          }
        }
      );
    });

    actionsDiv.appendChild(audioBtn);
    actionsDiv.appendChild(editBtn);
    actionsDiv.appendChild(delBtn);

    row.appendChild(infoDiv);
    row.appendChild(actionsDiv);
    customSavedListEl.appendChild(row);
  });
}

function buildExportText(deck) {
  return deck.pairs
    .map((p) => `${p.de} | ${p.esClue} | ${p.grammarTag || ''} | ${p.explanation || ''}`)
    .join('\n');
}

function refreshExportTextarea() {
  const deck = getActiveCustomDeck();
  exportTextareaEl.value = buildExportText(deck);
  exportFeedbackEl.hidden = true;
}

function switchCustomModalTab(tabKey) {
  customTabBtns.forEach((btn) => {
    const active = btn.dataset.customTab === tabKey;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', active ? 'true' : 'false');
  });
  tabPanelCardsEl.hidden = tabKey !== 'cards';
  tabPanelImportEl.hidden = tabKey !== 'import';
  tabPanelExportEl.hidden = tabKey !== 'export';
  if (tabKey === 'export') {
    refreshExportTextarea();
  }
}

function openDeckInlineEditor(mode) {
  deckEditorMode = mode;
  const activeDeck = getActiveCustomDeck();
  if (mode === 'rename') {
    deckNameInputEl.value = activeDeck.name;
    deckEmojiInputEl.value = activeDeck.emoji || '🐾';
  } else {
    deckNameInputEl.value = '';
    deckEmojiInputEl.value = '🐾';
  }
  deckInlineEditorEl.hidden = false;
  deckNameInputEl.focus();
}

function closeDeckInlineEditor() {
  deckEditorMode = null;
  deckInlineEditorEl.hidden = true;
}

function openCustomModal() {
  closeDeckInlineEditor();
  importTargetModeEl.value = 'current';
  importNewDeckWrapEl.hidden = true;
  importSummaryEl.hidden = true;
  renderCustomDeckSelectors();
  resetCardForm();
  renderCustomSavedList();
  refreshExportTextarea();
  openModal(customModalEl);
}

function openVoiceModal() {
  populateVoiceSelectUI();
  openModal(voiceModalEl);
}

/* =========================
   MODE 2: TETRIS DE PALABRAS (4 cols, fair queue)
   ========================= */
function stopTetrisTimer() {
  if (tetrisTimerId) {
    window.clearInterval(tetrisTimerId);
    tetrisTimerId = null;
  }
}

function getTetrisSpeedLevel() {
  return 1 + Math.floor(tetrisMatches / 10);
}

function getTetrisTickMs() {
  const speedLevel = getTetrisSpeedLevel();
  return Math.max(380, 1100 - (speedLevel - 1) * 140);
}

function hasTetrisProgress() {
  if (activeMode !== 'tetris' || tetrisGameOver) return false;
  if (tetrisMatches > 0) return true;
  return tetrisGrid.some((row) => row.some((cell) => cell !== null));
}
let lastTetrisPairId = null;
 function createNextTetrisPiece(pairsPool) {
  const type = tetrisNextType;
  tetrisNextType = tetrisNextType === 'de' ? 'es' : 'de';

  const oppositeType = type === 'de' ? 'es' : 'de';
  const sameTypeQueuedIds = new Set();
  if (tetrisActive && tetrisActive.type === type) sameTypeQueuedIds.add(tetrisActive.pairId);
  if (tetrisNext && tetrisNext.type === type) sameTypeQueuedIds.add(tetrisNext.pairId);

  const waitingOppositeIds = [];
  for (let r = TETRIS_ROWS - 1; r >= 0; r -= 1) {
    for (let c = 0; c < TETRIS_COLS; c += 1) {
      const cell = tetrisGrid[r]?.[c];
      if (cell && cell.type === oppositeType && !sameTypeQueuedIds.has(cell.pairId)) {
        waitingOppositeIds.push(cell.pairId);
      }
    }
  }

  let chosenPair = null;
  const mustMatch = waitingOppositeIds.length >= 4;
  const shouldMatch = waitingOppositeIds.length > 0 && (mustMatch || Math.random() < 0.4);

  if (shouldMatch) {
    const candidates = waitingOppositeIds.filter((id) => id !== lastTetrisPairId);
    const poolIds = candidates.length > 0 ? candidates : waitingOppositeIds;
    const targetId = poolIds[Math.floor(Math.random() * poolIds.length)];
    chosenPair = pairsPool.find((p) => p.id === targetId) || null;
  }

  if (!chosenPair) {
    const freshPool = pairsPool.filter((p) => p.id !== lastTetrisPairId);
    const source = freshPool.length > 0 ? freshPool : pairsPool;
    chosenPair = source[Math.floor(Math.random() * source.length)];
  }

  lastTetrisPairId = chosenPair.id;
  const pairIndex = pairsPool.findIndex((p) => p.id === chosenPair.id);
  const color = PAIR_PASTEL_COLORS[Math.max(0, pairIndex) % PAIR_PASTEL_COLORS.length];

  return {
    pairId: chosenPair.id,
    type,
    text: type === 'de' ? chosenPair.de : chosenPair.esClue,
    color,
    audioUrl: chosenPair.audioUrl || '',
    pair: chosenPair
  };
}

function restartTetrisInterval() {
  stopTetrisTimer();
  if (tetrisGameOver || tetrisPaused || activeMode !== 'tetris') return;
  tetrisTimerId = window.setInterval(() => {
    if (tetrisPaused || tetrisGameOver || isModalOpen || activeMode !== 'tetris') return;
    stepTetrisDown();
  }, getTetrisTickMs());
}

function updateTetrisHud() {
  if (tetrisScoreEl) tetrisScoreEl.textContent = String(tetrisScore);
  tetrisMatchesEl.textContent = String(tetrisMatches);
  tetrisSpeedEl.textContent = `${getTetrisSpeedLevel()}x`;
  tetrisPauseBtn.textContent = tetrisPaused ? '▶ Reanudar' : '⏸ Pausar';
  tetrisPauseBtn.disabled = tetrisGameOver || tetrisPairsPool.length === 0;

  if (tetrisNext) {
    const tag = tetrisNext.type === 'de' ? 'DE' : 'ES';
    tetrisNextPreviewEl.textContent = `[${tag}] ${tetrisNext.text}`;
  } else {
    tetrisNextPreviewEl.textContent = '—';
  }
}

function renderTetrisBoard() {
  if (!tetrisBoardEl) return;
  tetrisBoardEl.innerHTML = '';

  for (let r = 0; r < TETRIS_ROWS; r += 1) {
    for (let c = 0; c < TETRIS_COLS; c += 1) {
      const isActiveCell = tetrisActive && tetrisActive.row === r && tetrisActive.col === c;
      const tile = isActiveCell ? tetrisActive : tetrisGrid[r]?.[c] || null;

      const cellBtn = document.createElement('button');
      cellBtn.type = 'button';
      cellBtn.className = 'tetris-cell';
      cellBtn.setAttribute('role', 'gridcell');
      cellBtn.setAttribute('aria-label', `Columna ${c + 1}, fila ${r + 1}`);

      if (tetrisActive && tetrisActive.col === c && !tile) {
        cellBtn.classList.add('is-target-col');
      }

      if (tile) {
        cellBtn.classList.add('has-tile', tile.type === 'de' ? 'is-de' : 'is-es');
        cellBtn.style.setProperty('--pair-color', tile.color);
        if (isActiveCell) {
          cellBtn.classList.add('is-active-tile');
        }

        const tagSpan = document.createElement('span');
        tagSpan.className = `tetris-tile-tag ${tile.type === 'de' ? 'tetris-tile-tag--de' : 'tetris-tile-tag--es'}`;
        tagSpan.textContent = tile.type === 'de' ? 'DE' : 'ES';

        const textP = document.createElement('p');
        textP.className = 'tetris-tile-text';
        textP.textContent = tile.text;

        cellBtn.appendChild(tagSpan);
        cellBtn.appendChild(textP);
      }

      cellBtn.addEventListener('click', () => moveTetrisToColumn(c));
      tetrisBoardEl.appendChild(cellBtn);
    }
  }
}

function endTetrisGame() {
  tetrisGameOver = true;
  tetrisActive = null;
  stopTetrisTimer();
  soundFX.gameOver();
  updateTetrisHud();
  renderTetrisBoard();

  tetrisOutcomeSummaryEl.textContent = `Parejas resueltas: ${tetrisMatches} · Puntos: ${tetrisScore} · Velocidad alcanzada: ${getTetrisSpeedLevel()}x.`;
  tetrisOutcomeEl.hidden = false;
}

function spawnTetrisPiece() {
  if (tetrisPairsPool.length === 0) return;

  const piece = tetrisNext || createNextTetrisPiece(tetrisPairsPool);
  tetrisNext = createNextTetrisPiece(tetrisPairsPool);

  const freeCols = [];
  for (let c = 0; c < TETRIS_COLS; c += 1) {
    if (tetrisGrid[0][c] === null) freeCols.push(c);
  }

  if (freeCols.length === 0) {
    endTetrisGame();
    return;
  }

  const spawnCol = freeCols[Math.floor(Math.random() * freeCols.length)];
  tetrisActive = {
    ...piece,
    row: 0,
    col: spawnCol
  };

  updateTetrisHud();
  renderTetrisBoard();
  restartTetrisInterval();
}

function stepTetrisDown() {
  if (!tetrisActive || tetrisPaused || tetrisGameOver) return;

  const { row, col } = tetrisActive;
  const nextRow = row + 1;

  if (nextRow < TETRIS_ROWS && tetrisGrid[nextRow][col] === null) {
    tetrisActive.row = nextRow;
    renderTetrisBoard();
    return;
  }

  const belowTile = nextRow < TETRIS_ROWS ? tetrisGrid[nextRow][col] : null;
  if (belowTile && belowTile.pairId === tetrisActive.pairId && belowTile.type !== tetrisActive.type) {
    const matchedPair = belowTile.pair || tetrisActive.pair;
    const prevSpeed = getTetrisSpeedLevel();

    tetrisGrid[nextRow][col] = null;
    tetrisActive = null;
    tetrisMatches += 1;
    tetrisStreak += 1;
    
    playTetrisMatchSound();

    const bonus = tetrisStreak >= 2 ? 15 : 0;
    const pointsEarned = 10 + bonus;
    tetrisScore += pointsEarned;

    const practice = isPracticeLevel(currentLevelId);
    if (!practice) {
      coins += pointsEarned;
      saveProgress();
      triggerPop(coinsPillEl);
    }
playTetrisWrongSound();
    const clearedMsg = handleWeakPointMatch(matchedPair.id);
    if (currentLevelId === 'custom') {
      updateCustomCardStats(matchedPair.id, false);
    }

    if (tetrisStreak >= 2) {
      soundFX.streak();
    } else {
      soundFX.match();
    }

    speakGerman(matchedPair.de, null, matchedPair.audioUrl || '');

    const newSpeed = getTetrisSpeedLevel();
    if (newSpeed > prevSpeed) {
      showFeedback(`⚡ ¡Velocidad subida a ${newSpeed}x! (+${pointsEarned} pts)`, 'bonus', 2400);
    } else if (clearedMsg) {
      showFeedback(clearedMsg, 'bonus', 2200);
    } else {
      showFeedback(`✓ ¡Pareja eliminada! +${pointsEarned} pts${practice ? '' : ` (+${pointsEarned} 🪙)`}`, 'normal', 1600);
    }

    updateHud();
    spawnTetrisPiece();
    return;
  }

  tetrisGrid[row][col] = { ...tetrisActive };
  const stackedPairId = tetrisActive.pairId;
  tetrisActive = null;

  if (belowTile !== null) {
    tetrisStreak = 0;
    soundFX.mismatch();
    recordWeakPoint(stackedPairId);
    if (currentLevelId === 'custom') {
      updateCustomCardStats(stackedPairId, true);
    }
    showFeedback('No coincide: se apiló (guardado en 🎯 Débiles)', 'loss', 1800);
  } else {
    soundFX.flip();
  }

  if (row === 0) {
    endTetrisGame();
    return;
  }

  spawnTetrisPiece();
}

function moveTetrisHorizontal(deltaCol) {
  if (!tetrisActive || tetrisPaused || tetrisGameOver || isModalOpen) return;
  const targetCol = tetrisActive.col + deltaCol;
  if (targetCol < 0 || targetCol >= TETRIS_COLS) return;
  if (tetrisGrid[tetrisActive.row][targetCol] !== null) return;
  tetrisActive.col = targetCol;
  renderTetrisBoard();
}

function moveTetrisToColumn(targetCol) {
  if (!tetrisActive || tetrisPaused || tetrisGameOver || isModalOpen) return;
  if (targetCol === tetrisActive.col) {
    stepTetrisDown();
    return;
  }
  const step = targetCol > tetrisActive.col ? 1 : -1;
  let c = tetrisActive.col;
  while (c !== targetCol) {
    const nextC = c + step;
    if (tetrisGrid[tetrisActive.row][nextC] !== null) break;
    c = nextC;
  }
  if (c !== tetrisActive.col) {
    tetrisActive.col = c;
    renderTetrisBoard();
  }
}

function startTetrisGame(levelId = currentLevelId) {
  roundSeq += 1;
  currentLevelId = levelId;
  activeMode = 'tetris';
  stopTimer();
  stopTetrisTimer();
  stopAllSpeechAndAudio();

  if (MCER_LEVELS.includes(levelId)) {
    activeRoundPairs = LEVELS[levelId].pairs;
  } else if (levelId === 'weak') {
    activeRoundPairs = weakPoints;
  } else {
    activeRoundPairs = getActiveCustomDeck().pairs;
  }

  const levelConfig = getLevelConfig(levelId);
  tetrisPairsPool = [...levelConfig.totalPool];

  updateLevelButtonsUI();
  updateAudioControlsUI();
  updateAppTitle();
  levelDescEl.textContent = levelConfig.subtitle;

  const isEmptyWeak = levelId === 'weak' && tetrisPairsPool.length === 0;
  const isEmptyCustom = levelId === 'custom' && tetrisPairsPool.length < 2;
  const showEmpty = isEmptyWeak || isEmptyCustom;

  deckEmptyStateEl.hidden = !showEmpty;
  if (tetrisModeViewEl) tetrisModeViewEl.hidden = false;
  memoryModeViewEl.hidden = true;
  if (tetrisOutcomeEl) tetrisOutcomeEl.hidden = true;
  feedbackBannerEl.hidden = true;
  hideExplanationPanel();
  updateHud();

  if (isEmptyWeak) {
    emptyIconEl.textContent = '🎯';
    emptyTitleEl.textContent = 'Sin puntos débiles pendientes';
    emptyMessageEl.textContent = 'No tienes pares fallados por reforzar. Cuando falles alguno, aparecerá aquí automáticamente.';
    emptyActionBtn.hidden = true;
    return;
  }

  if (isEmptyCustom) {
    const deck = getActiveCustomDeck();
    emptyIconEl.textContent = deck.emoji || '🐾';
    emptyTitleEl.textContent = `«${deck.name}» necesita al menos 2 pares`;
    emptyMessageEl.textContent = `Este mazo tiene ${deck.pairs.length} par(es). Agrega o importa al menos 2 pares para jugar Tetris de palabras.`;
    emptyActionBtn.textContent = '➕ Agregar o importar tarjetas';
    emptyActionBtn.hidden = false;
    return;
  }

  tetrisGrid = Array.from({ length: TETRIS_ROWS }, () => Array(TETRIS_COLS).fill(null));
  tetrisActive = null;
  tetrisNextType = 'de';
  tetrisNext = null;
  tetrisNext = createNextTetrisPiece(tetrisPairsPool);
  tetrisScore = 0;
  tetrisMatches = 0;
  tetrisStreak = 0;
  tetrisPaused = false;
  tetrisGameOver = false;

  spawnTetrisPiece();
}

function startActiveMode(levelId = currentLevelId) {
  if (activeMode === 'tetris') {
    startTetrisGame(levelId);
  } else {
    startLevel(levelId);
  }
}

function switchGameMode(targetMode) {
  if (targetMode === activeMode) return;

  const confirmMsg =
    activeMode === 'tetris'
      ? 'Tienes una partida de Tetris en curso. ¿Seguro que quieres cambiar a GrammatikMemory?'
      : 'Tienes una partida de GrammatikMemory en curso. ¿Seguro que quieres cambiar a Tetris de palabras?';

  const applySwitch = () => {
    activeMode = targetMode;
    document.body.dataset.mode = targetMode;
    stopTimer();
    stopTetrisTimer();
    stopAllSpeechAndAudio();
  
    if (typeof musicInterval !== 'undefined' && musicInterval) {
      clearInterval(musicInterval);
      musicInterval = null;
    }
const memView = document.getElementById('memory-mode-view');
    const tetView = document.getElementById('tetris-mode-view');
    const hmView  = document.getElementById('hangman-mode-view');

    if (memView) {
      memView.hidden = (activeMode !== 'memory');
      memView.style.setProperty('display', activeMode === 'memory' ? 'block' : 'none', 'important');
    }
    if (tetView) {
      tetView.hidden = (activeMode !== 'tetris');
      tetView.style.setProperty('display', activeMode === 'tetris' ? 'block' : 'none', 'important');
    }
    if (hmView) {
      hmView.hidden = (activeMode !== 'hangman');
      hmView.style.setProperty('display', activeMode === 'hangman' ? 'block' : 'none', 'important');
    }
    modeBtns.forEach((btn) => {
      const isTarget = btn.dataset.mode === activeMode;
      btn.classList.toggle('is-active', isTarget);
      btn.setAttribute('aria-selected', isTarget ? 'true' : 'false');
    });

    memoryOnlyEls.forEach((el) => {
      el.hidden = activeMode !== 'memory';
    });

   if (memoryModeViewEl) memoryModeViewEl.hidden = activeMode !== 'memory';
if (tetrisModeViewEl) tetrisModeViewEl.hidden = activeMode !== 'tetris';

    const titleEl = document.querySelector("header h1, h1");
    const descEl  = document.querySelector("header p, .header-desc, .header-subtitle");

    if (targetMode === "hangman") {
      if (titleEl) titleEl.textContent = 'Lerne mit Rupert';
      if (descEl)  descEl.textContent  = "Adivina la palabra en alemán letra por letra usando la pista.";
    } else if (targetMode === "tetris") {
      if (titleEl) titleEl.textContent = "Tetris de palabras";
      if (descEl)  descEl.textContent  = "Empareja las fichas antes de que lleguen arriba.";
    } else {
      if (titleEl) titleEl.textContent = "GrammatikMemory · A1 · Fundamentos";
      if (descEl)  descEl.textContent  = "Empareja cada expresión en alemán con su pista en español.";
    }

    if (targetMode !== "hangman") {
      startActiveMode(currentLevelId);
    }
  };

  if ((activeMode === 'memory' && hasRoundProgress()) || (activeMode === 'tetris' && hasTetrisProgress())) {
    requestConfirmAction(confirmMsg, applySwitch);
  } else {
    applySwitch();
  }
}

function startLevel(levelId) {
  roundSeq += 1;
  currentLevelId = levelId;
  activeMode = 'memory';
  stopTetrisTimer();

  if (MCER_LEVELS.includes(levelId)) {
    activeRoundPairs = selectRandomPairsForMcer(levelId, LEVELS[levelId].pairs);
  } else if (levelId === 'weak') {
    activeRoundPairs = weakPoints.length > 6 ? shuffleArray(weakPoints).slice(0, 6) : [...weakPoints];
  } else if (levelId === 'custom') {
    const deck = getActiveCustomDeck();
    activeRoundPairs = deck.pairs.length >= 2 ? selectPairsForCustomRound(deck.pairs) : [];
    } else if (levelId === 'online') {
    activeRoundPairs = window.onlinePairsCache || [];
  } else {
    activeRoundPairs = [];
  }

  const levelConfig = getLevelConfig(levelId);

  stopAllSpeechAndAudio();
  stopTimer();

  memoryModeViewEl.hidden = false;

  memoryOnlyEls.forEach((el) => {
    el.hidden = false;
  });

  updateLevelButtonsUI();
  updateAudioControlsUI();
  updateAppTitle();
  levelDescEl.textContent = levelConfig.subtitle;

  lives = levelConfig.initialLives;
  timeLeft = levelConfig.timeLimit;
  cards = buildDeck(levelConfig);
  flippedIndices = [];
  matchedPairIds = new Set();
  discoveredPairs = [];
  attempts = 0;
  consecutiveMatches = 0;
  usedHelpThisRound = false;
  isLocked = false;
  isPeeking = false;
  isRoundEnded = false;

  feedbackBannerEl.hidden = true;
  outcomeBannerEl.hidden = true;
  hideExplanationPanel();
  renderHistory();
  updateHud();
  renderBoard();
  startTimerIfNeeded();
}

/* Event Listeners */
modeBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    switchGameMode(btn.dataset.mode);
    document.body.dataset.mode = btn.dataset.mode;
    if (activeMode === 'hangman' && typeof startHangmanGame === 'function') {
      startHangmanGame();
    }
  });
});

tetrisPauseBtn?.addEventListener('click', () => {
  if (tetrisGameOver) return;
  tetrisPaused = !tetrisPaused;
  updateTetrisHud();
  if (!tetrisPaused) {
    restartTetrisInterval();
  }
});

tetrisRestartBtn?.addEventListener('click', () => {
  if (hasTetrisProgress()) {
    requestConfirmAction(
      '¿Seguro que quieres reiniciar esta partida de Tetris de palabras?',
      () => startTetrisGame(currentLevelId)
    );
  } else {
    startTetrisGame(currentLevelId);
  }
});

tetrisRetryBtn?.addEventListener('click', () => startTetrisGame(currentLevelId));
tetrisLeftBtn?.addEventListener('click', () => moveTetrisHorizontal(-1));
tetrisRightBtn?.addEventListener('click', () => moveTetrisHorizontal(1));
tetrisDownBtn?.addEventListener('click', () => stepTetrisDown());

levelBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const targetLevel = btn.dataset.level;
    if (targetLevel === currentLevelId) return;

    const mcerIdx = MCER_LEVELS.indexOf(targetLevel);
    if (mcerIdx !== -1 && mcerIdx >= unlockedMcerCount) {
      const prevCode = MCER_LEVELS[mcerIdx - 1];
      showFeedback(`Completa el nivel ${prevCode} para desbloquear ${targetLevel}.`, 'normal', 2600);
      return;
    }

    const label = targetLevel === 'custom' ? 'Mis Mazos' : targetLevel === 'weak' ? 'Puntos débiles' : `nivel ${targetLevel}`;
    const hasProgress = activeMode === 'tetris' ? hasTetrisProgress() : hasRoundProgress();
    if (hasProgress) {
      requestConfirmAction(
        `Tienes una partida en curso. ¿Seguro que quieres cambiar a ${label}?`,
        () => startActiveMode(targetLevel)
      );
    } else {
      startActiveMode(targetLevel);
    }
  });
});

devUnlockBtn?.addEventListener('click', () => {
  unlockedMcerCount = 5;
  saveProgress();
  updateLevelButtonsUI();
  showFeedback('[Dev] Todos los niveles MCER desbloqueados.', 'bonus', 2200);
});

buyLifeBtn.addEventListener('click', handleBuyLife);
peekBtn.addEventListener('click', handleQuickPeek);
hintBtn.addEventListener('click', handleGrammarHint);

audioSpeedBtn.addEventListener('click', () => {
  audioRate = audioRate === DEFAULT_NORMAL_RATE ? SLOW_RATE : DEFAULT_NORMAL_RATE;
  saveProgress();
  updateAudioControlsUI();
  showFeedback(`Velocidad de audio: ${audioRate === SLOW_RATE ? '0.75x (lenta)' : '1.0x (normal)'}`, 'normal', 1600);
});

autoAudioBtn.addEventListener('click', () => {
  autoAudio = !autoAudio;
  saveProgress();
  updateAudioControlsUI();
  showFeedback(`Auto-audio al voltear (solo alemán): ${autoAudio ? 'Activado' : 'Desactivado'}`, 'normal', 1600);
});

voiceSettingsBtn.addEventListener('click', openVoiceModal);

voiceSelectEl?.addEventListener('change', () => {
  selectedVoiceURI = voiceSelectEl.value;
  selectedVoice = pickGermanVoice();
  saveProgress();
  populateVoiceSelectUI();
});

testVoiceBtn?.addEventListener('click', () => {
  speakGerman(TEST_VOICE_PHRASE, testVoiceBtn);
});

shuffleBtn.addEventListener('click', () => {
  if (hasRoundProgress()) {
    requestConfirmAction(
      'Tienes una partida empezada. ¿Seguro que quieres mezclar de nuevo y reiniciar esta ronda?',
      () => startLevel(currentLevelId)
    );
  } else {
    startLevel(currentLevelId);
  }
});

outcomeRetryBtn.addEventListener('click', () => startLevel(currentLevelId));
outcomeNextBtn.addEventListener('click', () => {
  const idx = MCER_LEVELS.indexOf(currentLevelId);
  if (idx !== -1 && idx < MCER_LEVELS.length - 1) {
    startLevel(MCER_LEVELS[idx + 1]);
  }
});

expSpeakBtn?.addEventListener('click', () => {
  if (currentExplainedPair) {
    speakGerman(currentExplainedPair.de, expSpeakBtn, currentExplainedPair.audioUrl || '');
  }
});

expCloseBtn?.addEventListener('click', hideExplanationPanel);

reviewBtn.addEventListener('click', openReviewModal);
customCardsBtn.addEventListener('click', openCustomModal);
manageDecksInlineBtn.addEventListener('click', openCustomModal);
emptyActionBtn.addEventListener('click', openCustomModal);

activeCustomDeckSelectEl.addEventListener('change', () => {
  const nextId = activeCustomDeckSelectEl.value;
  if (nextId === selectedCustomDeckId) return;
  const hasProgress = activeMode === 'tetris' ? hasTetrisProgress() : hasRoundProgress();
  const applyDeckSwitch = () => {
    selectedCustomDeckId = nextId;
    saveProgress();
    startActiveMode('custom');
  };
  if (hasProgress) {
    requestConfirmAction(
      'Tienes una partida en curso. ¿Seguro que quieres cambiar de mazo personalizado?',
      applyDeckSwitch
    );
    activeCustomDeckSelectEl.value = selectedCustomDeckId;
  } else {
    applyDeckSwitch();
  }
});

modalDeckSelectEl.addEventListener('change', () => {
  selectedCustomDeckId = modalDeckSelectEl.value;
  saveProgress();
  closeDeckInlineEditor();
  resetCardForm();
  renderCustomDeckSelectors();
  renderCustomSavedList();
  refreshExportTextarea();
  updateAppTitle();
  if (currentLevelId === 'custom' && !hasRoundProgress() && !hasTetrisProgress()) {
    startActiveMode('custom');
  }
});

newDeckBtn.addEventListener('click', () => openDeckInlineEditor('create'));
renameDeckBtn.addEventListener('click', () => openDeckInlineEditor('rename'));
deckInlineCancelBtn.addEventListener('click', closeDeckInlineEditor);

deckInlineSaveBtn.addEventListener('click', () => {
  const name = deckNameInputEl.value.trim();
  const emoji = deckEmojiInputEl.value || '🐾';
  if (!name) {
    deckNameInputEl.focus();
    return;
  }

  if (deckEditorMode === 'create') {
    const newDeck = {
      id: createUniqueId('deck'),
      name,
      emoji,
      pairs: []
    };
    customDecks.push(newDeck);
    selectedCustomDeckId = newDeck.id;
  } else if (deckEditorMode === 'rename') {
    const deck = getActiveCustomDeck();
    deck.name = name;
    deck.emoji = emoji;
  }

  saveProgress();
  closeDeckInlineEditor();
  updateLevelButtonsUI();
  updateAppTitle();
  renderCustomSavedList();
  refreshExportTextarea();
  if (currentLevelId === 'custom' && !hasRoundProgress() && !hasTetrisProgress()) {
    startActiveMode('custom');
  }
});

deleteDeckBtn.addEventListener('click', () => {
  if (customDecks.length <= 1) return;
  const deck = getActiveCustomDeck();
  requestConfirmAction(
    `¿Seguro que quieres borrar el mazo «${deck.name}» y sus ${deck.pairs.length} tarjetas? Esta acción no se puede deshacer.`,
    () => {
      const removedIds = new Set(deck.pairs.map((p) => p.id));
      customDecks = customDecks.filter((d) => d.id !== deck.id);
      weakPoints = weakPoints.filter((w) => !removedIds.has(w.id));
      selectedCustomDeckId = customDecks[0].id;
      saveProgress();
      resetCardForm();
      updateLevelButtonsUI();
      updateAppTitle();
      renderCustomSavedList();
      refreshExportTextarea();
      if (currentLevelId === 'custom') {
        startActiveMode('custom');
      }
    }
  );
});

customTabBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    switchCustomModalTab(btn.dataset.customTab);
  });
});

cancelEditCardBtn.addEventListener('click', resetCardForm);

importTargetModeEl.addEventListener('change', () => {
  importNewDeckWrapEl.hidden = importTargetModeEl.value !== 'new';
});

runImportBtn.addEventListener('click', () => {
  const rawText = importTextareaEl.value || '';
  const targetMode = importTargetModeEl.value;
  const newDeckName = importNewDeckNameEl.value.trim();

  if (targetMode === 'new' && !newDeckName) {
    importSummaryEl.textContent = 'Escribe un nombre para el mazo nuevo antes de importar.';
    importSummaryEl.className = 'import-summary has-errors';
    importSummaryEl.hidden = false;
    importNewDeckNameEl.focus();
    return;
  }

  const lines = rawText.split(/\r?\n/);
  const parsedCards = [];
  let ignoredCount = 0;

  lines.forEach((line) => {
    if (!line.trim()) return;
    const parts = line.split('|').map((s) => s.trim());
    const de = parts[0] || '';
    const esClue = parts[1] || '';
    const grammarTag = parts[2] || '';
    const explanation = parts[3] || '';

    if (!de || !esClue) {
      ignoredCount += 1;
      return;
    }

    parsedCards.push(
      normalizeCustomCard({
        id: createUniqueId('imp'),
        emoji: '🐾',
        de,
        esClue,
        grammarTag,
        explanation,
        audioUrl: ''
      })
    );
  });

  if (parsedCards.length === 0) {
    importSummaryEl.textContent =
      ignoredCount > 0
        ? `No se importaron tarjetas. Líneas ignoradas: ${ignoredCount} (falta frase en alemán o pista en español).`
        : 'Pega al menos una línea con el formato: Frase | Pista | Regla | Explicación';
    importSummaryEl.className = 'import-summary has-errors';
    importSummaryEl.hidden = false;
    return;
  }

  let targetDeck = getActiveCustomDeck();
  if (targetMode === 'new') {
    targetDeck = {
      id: createUniqueId('deck'),
      name: newDeckName,
      emoji: '📖',
      pairs: []
    };
    customDecks.push(targetDeck);
    selectedCustomDeckId = targetDeck.id;
    importNewDeckNameEl.value = '';
  }

  targetDeck.pairs.push(...parsedCards);
  saveProgress();
  updateLevelButtonsUI();
  updateAppTitle();
  renderCustomSavedList();
  refreshExportTextarea();
  importTextareaEl.value = '';

  const reasonNote =
    ignoredCount > 0
      ? ` Líneas ignoradas: ${ignoredCount} (faltaba frase en alemán o pista en español).`
      : '';
  importSummaryEl.textContent = `¡Importación lista en «${targetDeck.name}»! Tarjetas importadas: ${parsedCards.length}.${reasonNote}`;
  importSummaryEl.className = ignoredCount > 0 ? 'import-summary has-errors' : 'import-summary';
  importSummaryEl.hidden = false;
  soundFX.buyLife();

  if (currentLevelId === 'custom' && !hasRoundProgress() && !hasTetrisProgress()) {
    startActiveMode('custom');
  }
});

copyExportBtn.addEventListener('click', async () => {
  const text = exportTextareaEl.value;
  if (!text) {
    exportFeedbackEl.textContent = 'Este mazo está vacío, no hay tarjetas para copiar.';
    exportFeedbackEl.hidden = false;
    return;
  }
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      exportTextareaEl.select();
      document.execCommand('copy');
    }
    exportFeedbackEl.textContent = '✓ Respaldo copiado al portapapeles.';
  } catch (_) {
    exportTextareaEl.select();
    exportFeedbackEl.textContent = 'Selecciona el texto de arriba para copiarlo manualmente.';
  }
  exportFeedbackEl.hidden = false;
});

downloadExportBtn.addEventListener('click', () => {
  const text = exportTextareaEl.value;
  if (!text) {
    exportFeedbackEl.textContent = 'Este mazo está vacío, no hay tarjetas para descargar.';
    exportFeedbackEl.hidden = false;
    return;
  }
  const deck = getActiveCustomDeck();
  const safeName = deck.name.toLowerCase().replace(/[^a-z0-9-_]+/gi, '-') || 'mazo';
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${safeName}.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  exportFeedbackEl.textContent = `✓ Descargado ${safeName}.txt`;
  exportFeedbackEl.hidden = false;
});

function cancelConfirmModal() {
  pendingConfirmAction = null;
  closeModal(confirmModalEl);
}

confirmCancelXBtn.addEventListener('click', cancelConfirmModal);
confirmStayBtn.addEventListener('click', cancelConfirmModal);
confirmLeaveBtn.addEventListener('click', () => {
  const action = pendingConfirmAction;
  pendingConfirmAction = null;
  closeModal(confirmModalEl);
  if (action) action();
});

document.querySelectorAll('[data-close-modal]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const modal = document.getElementById(btn.dataset.closeModal);
    if (modal) closeModal(modal);
  });
});

[confirmModalEl, reviewModalEl, customModalEl, voiceModalEl].forEach((modalEl) => {
  modalEl.addEventListener('click', (event) => {
    if (event.target === modalEl) {
      if (modalEl === confirmModalEl) {
        cancelConfirmModal();
      } else {
        closeModal(modalEl);
      }
    }
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    if (!confirmModalEl.hidden) cancelConfirmModal();
    if (!reviewModalEl.hidden) closeModal(reviewModalEl);
    if (!customModalEl.hidden) closeModal(customModalEl);
    if (!voiceModalEl.hidden) closeModal(voiceModalEl);
    return;
  }

  if (activeMode === 'tetris' && !isModalOpen && !tetrisGameOver && !tetrisPaused) {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      moveTetrisHorizontal(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      moveTetrisHorizontal(1);
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      stepTetrisDown();
    }
  }
});

customCardForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const de = inputDeEl.value.trim();
  const esClue = inputEsEl.value.trim();
  const grammarTag = inputGrammarEl.value.trim();
  const emoji = inputEmojiEl.value || '🐾';
  const explanation = inputExplanationEl.value.trim();
  const audioUrl = inputAudioUrlEl.value.trim();

  if (!de || !esClue) return;

  const deck = getActiveCustomDeck();
  const editId = editingCardIdEl.value;

  if (editId) {
    const existing = deck.pairs.find((p) => p.id === editId);
    if (existing) {
      existing.de = de;
      existing.esClue = esClue;
      existing.grammarTag = grammarTag;
      existing.emoji = emoji;
      existing.explanation = explanation;
      existing.audioUrl = audioUrl;
    }
    showFeedback(`Tarjeta «${de}» actualizada en «${deck.name}».`, 'bonus', 2200);
  } else {
    deck.pairs.push(
      normalizeCustomCard({
        id: createUniqueId('card'),
        emoji,
        de,
        grammarTag,
        esClue,
        explanation,
        audioUrl
      })
    );
    showFeedback(`Tarjeta «${de}» guardada en «${deck.name}».`, 'bonus', 2200);
  }

  saveProgress();
  resetCardForm();
  updateLevelButtonsUI();
  renderCustomSavedList();
  refreshExportTextarea();
  soundFX.buyLife();

  if (currentLevelId === 'custom' && !hasRoundProgress() && !hasTetrisProgress()) {
    startActiveMode('custom');
  }
});

playCustomDeckBtn.addEventListener('click', () => {
  closeModal(customModalEl);
  const deck = getActiveCustomDeck();
  const hasProgress = activeMode === 'tetris' ? hasTetrisProgress() : hasRoundProgress();
  if (currentLevelId === 'custom') {
    if (!hasProgress) startActiveMode('custom');
    return;
  }
  if (hasProgress) {
    requestConfirmAction(
      `Tienes una partida en curso. ¿Seguro que quieres jugar con «${deck.name}»?`,
      () => startActiveMode('custom')
    );
  } else {
    startActiveMode('custom');
  }
});

/* PWA Service Worker Registration */
if (
  'serviceWorker' in navigator &&
  (window.location.protocol === 'https:' ||
    window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1')
) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js').catch(() => {});
  });
}

/* Initialize */
  async function initApp() {
  loadProgress();
  await loadExternalDecks();
  startLevel('A1');
}
initApp();
/* ============================================
   MOTOR DE AUDIO Y MÚSICA (Web Audio API)
   ============================================ */
let audioCtx = null;
let tetrisCombo = 0;
let musicInterval = null;
let isMusicOn = false;

function getAudioCtx() {
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContext();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

function playTone(freq, duration = 0.14, type = 'sine', volume = 0.12, delay = 0) {
  try {
    const ctx = getAudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);

    gain.gain.setValueAtTime(0.001, ctx.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(volume, ctx.currentTime + delay + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime + delay);
    osc.stop(ctx.currentTime + delay + duration + 0.02);
  } catch (e) {
    // Silencioso si el navegador bloquea audio antes de interacción
  }
}

/* Sonido según la racha de aciertos (combo) */
function playTetrisMatchSound() {
  tetrisCombo += 1;
  if (tetrisCombo === 1) {
    // 1 acierto: ding alegre
    playTone(523.25, 0.18, 'triangle', 0.16, 0); // Do5
  } else if (tetrisCombo === 2) {
    // Combo x2: dos notas subiendo
    playTone(523.25, 0.12, 'triangle', 0.16, 0);    // Do5
    playTone(659.25, 0.22, 'triangle', 0.18, 0.09); // Mi5
  } else {
    // Combo x3 o más: arpegio brillante que sube con la racha
    const boost = Math.min(tetrisCombo - 3, 5) * 40;
    playTone(523.25 + boost, 0.1, 'triangle', 0.16, 0);    // Do5
    playTone(659.25 + boost, 0.1, 'triangle', 0.16, 0.07); // Mi5
    playTone(783.99 + boost, 0.1, 'triangle', 0.17, 0.14); // Sol5
    playTone(1046.5 + boost, 0.28, 'sine', 0.2, 0.21);     // Do6
  }
}

/* Sonido suave de error (y reinicia el combo) */
function playTetrisWrongSound() {
  tetrisCombo = 0;
  playTone(190, 0.18, 'sawtooth', 0.08, 0);
  playTone(145, 0.24, 'sawtooth', 0.07, 0.11);
}

/* Música de fondo estilo 8-bit suave (bucle) */
const TETRIS_MELODY = [
  329.63, 246.94, 261.63, 293.66, 261.63, 246.94, 220.00, 220.00,
  261.63, 329.63, 293.66, 261.63, 246.94, 246.94, 261.63, 293.66
];
let melodyStep = 0;

function toggleTetrisMusic() {
  const btn = document.getElementById('btn-tetris-music');
  if (isMusicOn) {
    clearInterval(musicInterval);
    musicInterval = null;
    isMusicOn = false;
    if (btn) btn.textContent = '🎵 Música: OFF';
  } else {
    getAudioCtx();
    isMusicOn = true;
    melodyStep = 0;
    if (btn) btn.textContent = '🎶 Música: ON';
    musicInterval = setInterval(() => {
      if (!isMusicOn) return;
      const freq = TETRIS_MELODY[melodyStep % TETRIS_MELODY.length];
      playTone(freq, 0.18, 'square', 0.025, 0); // volumen bajito para no tapar la voz alemana
      melodyStep += 1;
    }, 260);
  }
}

/* ============================================
   LÓGICA Y AUDIO DEL AHORCADO (Galgenmännchen)
   ============================================ */
var HANGMAN_WORDS = [
  { word: "SCHLÜSSEL", clue: "Ein kleines Metallobjekt, mit dem man eine Tür öffnet.", tag: "der Schlüssel · Masculino · Llave", emoji: "🔑" },
  { word: "KOFFER", clue: "Du packst deine Kleidung hinein, wenn du verreist.", tag: "der Koffer · Masculino · Maleta", emoji: "🧳" },
  { word: "SUPERMARKT", clue: "Ein großes Geschäft, in dem man Lebensmittel kauft.", tag: "der Supermarkt · Masculino · Supermercado", emoji: "🛒" },
  { word: "KUCHEN", clue: "Ein süßes Gebäck, das man oft mit Kaffee isst.", tag: "der Kuchen · Masculino · Pastel", emoji: "🍰" },
  { word: "FAHRRAD", clue: "Ein Fahrzeug mit zwei Rädern ohne Motor.", tag: "das Fahrrad · Neutro · Bicicleta", emoji: "🚲" },
  { word: "ARZT", clue: "Eine Person, zu der man geht, wenn man krank ist.", tag: "der Arzt · Masculino · Médico", emoji: "🩺" },
  { word: "BERGE", clue: "Sehr hohe Naturlandschaften (Plural).", tag: "die Berge · Plural · Montañas", emoji: "⛰️" },
  { word: "GEHEIMNIS", clue: "Etwas, das niemand anderes erfahren soll.", tag: "das Geheimnis · Neutro · Secreto", emoji: "🤫" },
// --- Frases complejas A2 / B1 ---
  {
    word: "ICH GEHE INS BETT WEIL ICH MÜDE BIN",
    clue: "Es ist schon spät und ich brauche Schlaf.",
    tag: "Nebensatz (weil) · A2 · Me voy a la cama porque estoy cansado",
    emoji: "😴"
  },
  {
    word: "ICH HOFFE DASS DU BALD URLAUB BEKOMMST",
    clue: "Ich wünsche mir, dass du bald nicht arbeiten musst.",
    tag: "Nebensatz (dass) · A2 · Espero que pronto tengas vacaciones",
    emoji: "🏖️"
  },
  {
    word: "WENN ICH ZEIT HABE GEHE ICH SPAZIEREN",
    clue: "An freien Tagen laufe ich gern draußen im Park.",
    tag: "Nebensatz (wenn) · A2 · Si tengo tiempo, salgo a caminar",
    emoji: "🌳"
  },
  {
    word: "ICH KAUFE HEUTE OBST UND GEMÜSE EIN",
    clue: "Im Supermarkt hole ich frische Äpfel und Tomaten.",
    tag: "Trennbares Verb · A2 · Hoy hago la compra de fruta y verdura",
    emoji: "🥦"
  },
  {
    word: "AM MORGEN STEHE ICH IMMER FRÜH AUF",
    clue: "Mein Wecker klingelt jeden Tag schon um sechs Uhr.",
    tag: "Trennbares Verb · A1/A2 · Por la mañana siempre me levanto temprano",
    emoji: "⏰"
  },
  {
    word: "ICH HABE MEINEN SCHLÜSSEL ZU HAUSE VERGESSEN",
    clue: "Ich stehe vor der Tür und kann sie nicht öffnen.",
    tag: "Perfekt · A2 · He olvidado mis llaves en casa",
    emoji: "🔑"
  },
  {
    word: "ICH HELFE DIR WENN DU PROBLEME HAST",
    clue: "Du kannst mich immer fragen, ich unterstütze dich.",
    tag: "Dativ + wenn · A2/B1 · Te ayudo cuando tienes problemas",
    emoji: "🤝"
  },
  {
    word: "DAS AUTO IST SCHNELLER ALS DAS FAHRRAD",
    clue: "Mit dem Wagen komme ich früher an als mit dem Rad.",
    tag: "Komparativ · A2 · El coche es más rápido que la bicicleta",
    emoji: "🚗"
  },
  {
    word: "ICH HABE GESTERN MIT MEINEM FREUND TELEFONIERT",
    clue: "Wir haben uns lange am Handy unterhalten.",
    tag: "Perfekt + Dativ · A2 · Ayer hablé por teléfono con mi amigo",
    emoji: "📞"
  },
  {
    word: "ICH MUSS SCHNELL ARBEITEN WEIL DAS MEETING ANFÄNGT",
    clue: "In fünf Minuten beginnt die Besprechung im Büro.",
    tag: "Modalverb + weil · B1 · Tengo que trabajar rápido porque empieza la reunión",
    emoji: "💼"
  },
  {
    word: "DIESER FILM GEFÄLLT MIR BESSER ALS DER ANDERE",
    clue: "Ich finde den ersten Film interessanter.",
    tag: "Dativ + Komparativ · B1 · Esta película me gusta más que la otra",
    emoji: "🎬"
  },
  {
    word: "OBWOHL ES REGNET GEHEN WIR HEUTE RAUS",
    clue: "Das Wetter ist schlecht, trotzdem bleiben wir nicht drinnen.",
    tag: "Konzessivsatz · B1 · Aunque llueva, hoy salimos",
    emoji: "🌧️"
  }
];

var HM_LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÜß".split("");
var hmCurrent = null;
var hmGuessed = new Set();
var hmLives = 6;
var hmOver = false;
let hmAudioCtx = null;

function getHmAudioCtx() {
  if (!hmAudioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) hmAudioCtx = new AudioCtx();
  }
  if (hmAudioCtx && hmAudioCtx.state === "suspended") hmAudioCtx.resume();
  return hmAudioCtx;
}

function playHmTone(freq, duration, type = "sine", volume = 0.08, delay = 0) {
  const ctx = getHmAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(volume, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration);
}

function playHmSound(kind) {
  if (kind === "click") playHmTone(520, 0.05, "triangle", 0.05);
  if (kind === "correct") {
    playHmTone(523.25, 0.12, "triangle", 0.09, 0);
    playHmTone(659.25, 0.16, "triangle", 0.09, 0.08);
  }
  if (kind === "wrong") {
    playHmTone(220, 0.14, "sawtooth", 0.06, 0);
    playHmTone(174.61, 0.22, "sawtooth", 0.06, 0.1);
  }
  if (kind === "win") {
    playHmTone(523.25, 0.12, "triangle", 0.1, 0);
    playHmTone(659.25, 0.12, "triangle", 0.1, 0.1);
    playHmTone(783.99, 0.14, "triangle", 0.1, 0.2);
    playHmTone(1046.5, 0.3, "triangle", 0.11, 0.32);
  }
  if (kind === "lose") {
    playHmTone(293.66, 0.18, "sawtooth", 0.06, 0);
    playHmTone(261.63, 0.18, "sawtooth", 0.06, 0.16);
    playHmTone(220, 0.35, "sawtooth", 0.07, 0.32);
  }
}
let hmStreak = Number(localStorage.getItem("hm_streak") || 0);
let hmBestStreak = Number(localStorage.getItem("hm_best_streak") || 0);

function speakGermanWord(text) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "de-DE";
  utter.rate = 0.9;
  window.speechSynthesis.speak(utter);
}
function startHangmanGame() {
  hmCurrent = HANGMAN_WORDS[Math.floor(Math.random() * HANGMAN_WORDS.length)];
  hmGuessed = new Set();
  hmLives = 6;
  hmOver = false;
  playHmSound("click");
  renderHangman();
}

function renderHangman() {

  const livesEl = document.getElementById("hm-lives");
  const stageEl = document.getElementById("hm-stage");
  const clueEl = document.getElementById("hm-clue");
  const tagEl = document.getElementById("hm-tag");
  const streakEl = document.getElementById("hm-streak");
if (streakEl) streakEl.textContent = hmStreak;
  if (livesEl) livesEl.textContent = hmLives;
if (stageEl) stageEl.textContent = `${"❤️".repeat(hmLives)}${"🖤".repeat(6 - hmLives)}`;
// Gatito Rupert reactivo según vidas
  if (hmLives <= 0) {
    setRupertMood('dead');
  } else if (hmLives >= 5) {
    setRupertMood('idle');
  } else if (hmLives >= 3) {
    setRupertMood('confident');
  } else {
    setRupertMood('scared');
  }

// Barra de progreso de nivel (cada 5 aciertos sube)
const barEl = document.getElementById("hm-level-bar");
if (barEl) {
  const progressPct = ((hmStreak % 5) / 5) * 100;
  barEl.style.width = `${progressPct}%`;
}
if (clueEl) clueEl.textContent = `${hmCurrent.emoji} ${hmCurrent.clue}`;
if (tagEl) tagEl.textContent = hmOver ? hmCurrent.tag : "Adivina la palabra letra por letra";

const wordEl = document.getElementById("hm-word");
const msgEl = document.getElementById("hm-message");
  wordEl.innerHTML = "";
  hmCurrent.word.split("").forEach((ch) => {
    const slot = document.createElement("span");
    if (ch === " ") {
      slot.className = "hm-letter-slot is-space";
      slot.textContent = " ";
      slot.style.borderBottom = "none";
      slot.style.width = "16px";
    } else {
      slot.className = "hm-letter-slot" + (hmGuessed.has(ch) || hmOver ? " is-revealed" : "");
      slot.textContent = hmGuessed.has(ch) || hmOver ? ch : "";
    }
    wordEl.appendChild(slot);
  });

  const won = hmCurrent.word.split("").every((ch) => ch === " " || hmGuessed.has(ch));
  msgEl.className = "hm-message";
  if (won && !hmOver) {
    hmOver = true;
    hmStreak += 1;
    localStorage.setItem("hm_streak", hmStreak);
    if (streakEl) streakEl.textContent = hmStreak;
    if (hmStreak > hmBestStreak) {
  hmBestStreak = hmStreak;
  localStorage.setItem("hm_best_streak", hmBestStreak);
}

    if (typeof coins !== "undefined") {
      coins += 10;
      const coinEl = document.getElementById("coins-count");
      if (coinEl) coinEl.textContent = coins;
    }

    playHmSound("win");
    speakGermanWord(hmCurrent.word);
    msgEl.classList.add("is-win");
    tagEl.textContent = hmCurrent.tag;
    // Colorear tag según género gramatical
    tagEl.classList.remove("hm-tag-der", "hm-tag-die", "hm-tag-das", "hm-tag-plural");
    const t = hmCurrent.tag.toLowerCase();
    if (t.includes("plural")) tagEl.classList.add("hm-tag-plural");
    else if (t.startsWith("der ")) tagEl.classList.add("hm-tag-der");
    else if (t.startsWith("die ")) tagEl.classList.add("hm-tag-die");
    else if (t.startsWith("das ")) tagEl.classList.add("hm-tag-das");

    // Gatito feliz al ganar
    if (catEl) catEl.textContent = "😻";

    // Mensaje motivacional en alemán según racha
    const cheer = hmStreak >= 5 ? "Unglaublich! Du bist ein Profi!" : hmStreak >= 3 ? "Super! Weiter so!" : "Gut gemacht!";
    msgEl.textContent = `🎉 ${cheer} «${hmCurrent.word}» · 🔥 Racha: ${hmStreak} (Récord: ${hmBestStreak})`;
    const levelEl = document.getElementById("hm-level");
    if (levelEl) {
      const levels = ["A1", "A2", "B1", "B2", "C1"];
      const lvlIdx = Math.min(Math.floor(hmStreak / 5), levels.length - 1);
      levelEl.textContent = levels[lvlIdx];
    }

    // Avanza automáticamente a la siguiente palabra tras 1.8 segundos
    setTimeout(() => {
      if (activeMode === "hangman" && hmOver) {
        startHangmanGame();
      }
    }, 1800);
  } else if (hmLives <= 0 && !hmOver) {
    hmOver = true;
    hmStreak = 0;
    localStorage.setItem("hm_streak", 0);
    if (streakEl) streakEl.textContent = hmStreak;

    playHmSound("lose");
    msgEl.classList.add("is-lose");
    msgEl.textContent = `😵 Sin vidas. La palabra era «${hmCurrent.word}». Racha reiniciada.`;
    tagEl.textContent = hmCurrent.tag;
  
  } else {
    msgEl.textContent = "";
  }
const kbEl = document.getElementById("hm-keyboard");
if (!kbEl) return;
  kbEl.innerHTML = "";
  HM_LETTERS.forEach((letter) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "hm-key";
    btn.textContent = letter;
    const used = hmGuessed.has(letter);
    btn.disabled = used || hmOver;
    if (used) {
      btn.classList.add(hmCurrent.word.includes(letter) ? "correct" : "wrong");
    }
    btn.onclick = () => guessHangmanLetter(letter);
    kbEl.appendChild(btn);
  });
}

function guessHangmanLetter(letter) {
  if (hmOver || hmGuessed.has(letter)) return;
  hmGuessed.add(letter);
  const hit = hmCurrent.word.includes(letter);
  if (hit) playHmSound("correct");
  
    else {
    hmLives -= 1;
    playHmSound("wrong");
    const stageEl = document.getElementById("hm-stage");
    if (stageEl) {
      stageEl.classList.remove("hm-shake");
      void stageEl.offsetWidth; // reinicia animación
      stageEl.classList.add("hm-shake");
    }
  }
  
  const won = hmCurrent.word.split("").every((ch) => ch === " " || hmGuessed.has(ch));
  if (won) playHmSound("win");
  else if (hmLives <= 0) playHmSound("lose");
  renderHangman();
}

function switchMode(mode) {
  const memoryView = document.getElementById("memory-mode-view");
  const tetrisView = document.getElementById("tetris-mode-view");
  const hmView = document.getElementById("hangman-mode-view");
  const hmBtn = document.getElementById("mode-hangman-btn");
  const otherBtns = document.querySelectorAll(".mode-btn:not(#mode-hangman-btn)");

  if (!hmView) return;

  if (mode === "hangman") {
    try {
  if (musicInterval) {
    clearInterval(musicInterval);
    musicInterval = null;
  }
} catch (e) {}
    if (memoryView) memoryView.hidden = true;
    if (tetrisView) tetrisView.hidden = true;
    hmView.hidden = false;

    otherBtns.forEach((b) => {
      b.classList.remove("is-active");
      b.setAttribute("aria-selected", "false");
    });
    if (hmBtn) {
      hmBtn.classList.add("is-active");
      hmBtn.setAttribute("aria-selected", "true");
    }
    startHangmanGame();
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    hmView.hidden = true;
    if (hmBtn) {
      hmBtn.classList.remove("is-active");
      hmBtn.setAttribute("aria-selected", "false");
    }
  }
}
document.querySelectorAll('.mode-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const mode = btn.dataset.mode;
    const memView = document.getElementById('memory-mode-view');
    const tetView = document.getElementById('tetris-mode-view');
    const hmView  = document.getElementById('hangman-mode-view');

    // 1. Actualizar botones activos
    document.querySelectorAll('.mode-btn').forEach((b) => {
      const isTarget = b.dataset.mode === mode;
      b.classList.toggle('is-active', isTarget);
      b.setAttribute('aria-selected', isTarget ? 'true' : 'false');
    });

    // 2. Ocultar / mostrar vistas de forma forzada
    if (memView) memView.style.setProperty('display', mode === 'memory' ? 'block' : 'none', 'important');
    if (tetView) tetView.style.setProperty('display', mode === 'tetris' ? 'block' : 'none', 'important');
    if (hmView)  hmView.style.setProperty('display', mode === 'hangman' ? 'block' : 'none', 'important');

    // 3. Arrancar el juego de Ahorcado para quitar "Cargando pista..."
    if (mode === 'hangman' && typeof startHangmanGame === 'function') {
      startHangmanGame();
    }
  });
});
document.querySelectorAll('.mode-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const mode = btn.dataset.mode;
    if (mode === activeMode) return;

    const ok = confirm('Tienes una partida en curso. ¿Seguro que quieres cambiar de juego?');
    if (!ok) return;

    activeMode = mode;

    const memView = document.getElementById('memory-mode-view');
    const tetView = document.getElementById('tetris-mode-view');
    const hmView  = document.getElementById('hangman-mode-view');

    document.querySelectorAll('.mode-btn').forEach((b) => {
      const isTarget = b.dataset.mode === mode;
      b.classList.toggle('is-active', isTarget);
      b.setAttribute('aria-selected', isTarget ? 'true' : 'false');
    });

    if (memView) memView.style.setProperty('display', mode === 'memory' ? 'block' : 'none', 'important');
    if (tetView) tetView.style.setProperty('display', mode === 'tetris' ? 'block' : 'none', 'important');
    if (hmView)  hmView.style.setProperty('display', mode === 'hangman' ? 'block' : 'none', 'important');

    if (mode === 'hangman' && typeof startHangmanGame === 'function') {
      startHangmanGame();
    }
  });
});
// Botón Escuchar en alemán
document.getElementById("hm-speak-btn")?.addEventListener("click", () => {
  document.getElementById("hm-speak-btn")?.addEventListener("click", () => {
  if (!hmCurrent) return;
  if (hmOver) {
    speakGermanWord(hmCurrent.word);
  } else {
    speakGermanWord(hmCurrent.clue);
  }
});
});

// Botón Revelar 1 letra (cuesta 10 monedas)
document.getElementById("hm-hint-btn")?.addEventListener("click", () => {
  if (hmOver || !hmCurrent) return;
  if (typeof coins !== "undefined" && coins < 10) {
    alert("Necesitas al menos 10 monedas para usar una pista.");
    return;
  }
  const hiddenLetters = hmCurrent.word.split("").filter((ch) => !hmGuessed.has(ch));
  if (hiddenLetters.length === 0) return;

  const reveal = hiddenLetters[Math.floor(Math.random() * hiddenLetters.length)];
  hmGuessed.add(reveal);

  if (typeof coins !== "undefined") {
    coins -= 10;
    const coinEl = document.getElementById("coins-count");
    if (coinEl) coinEl.textContent = coins;
  }

  playHmSound("correct");
  renderHangman();
});

// Soporte para teclado físico
document.addEventListener("keydown", (e) => {
  if (activeMode !== "hangman" || hmOver) return;
  const key = e.key.toUpperCase();
  if (typeof HM_LETTERS !== "undefined" && HM_LETTERS.includes(key)) {
    const btns = Array.from(document.querySelectorAll(".hm-key"));
    const targetBtn = btns.find((b) => b.textContent === key && !b.disabled);
    if (targetBtn) targetBtn.click();
  }
});
// ===== DICCIONARIO / FRASES EN LÍNEA (Tatoeba API) =====
const ONLINE_SEEDS = [
  "Hund", "Katze", "Haus", "Buch", "Wasser", "Kaffee", "Stadt", "Zeit",
  "Freund", "Musik", "Schule", "Arbeit", "Auto", "Essen", "Tag", "Nacht"
];

async function fetchOnlineGermanPairs(count = 6) {
  const seed = ONLINE_SEEDS[Math.floor(Math.random() * ONLINE_SEEDS.length)];
  const targetUrl = `https://tatoeba.org/es/api_v0/search?from=deu&to=spa&query=${encodeURIComponent(seed)}&trans_filter=limit&trans_to=spa&sort=random`;
const url = `https://corsproxy.io/?${encodeURIComponent(targetUrl)}`;


  const res = await fetch(url);
  if (!res.ok) throw new Error("No se pudo conectar con Tatoeba");
  const data = await res.json();

  const pairs = [];
  let idx = 1;
  for (const item of data.results || []) {
    const de = (item.text || "").trim();
    const es = item.translations?.[0]?.[0]?.text?.trim() || "";
    if (de && es && de.length <= 36 && es.length <= 40) {
      pairs.push({
        id: `online-${Date.now()}-${idx++}`,
        de,
        esClue: es,
        grammarTag: `Tatoeba · ${seed}`,
        explanation: `Frase real en alemán obtenida en línea con la palabra clave "${seed}".`
      });
    }
    if (pairs.length >= count) break;
  }
  return pairs;
}

const loadOnlineBtn = document.getElementById("load-online-btn");
if (loadOnlineBtn) {
  loadOnlineBtn.addEventListener("click", async () => {
    const originalText = loadOnlineBtn.textContent;
    loadOnlineBtn.textContent = "⏳ Buscando...";
    loadOnlineBtn.disabled = true;

    try {
      const onlinePairs = await fetchOnlineGermanPairs(6);
      if (onlinePairs.length === 0) throw new Error("Sin resultados");

      window.onlinePairsCache = onlinePairs;
      startLevel('online');
    } catch (err) {
      alert("No se pudo cargar en línea ahora. Seguimos con tu mazo local.");
      console.error(err);
    } finally {
      loadOnlineBtn.textContent = originalText;
      loadOnlineBtn.disabled = false;
    }
  });
}
const RUPERT_SPRITES = {
  idle: 'assets/rupert/rupert-idle.png',
  confident: 'assets/rupert/rupert-confident.png',
  surprised: 'assets/rupert/rupert-surprised.png',
  scared: 'assets/rupert/rupert-scared.png',
  dead: 'assets/rupert/rupert-dead.png'
};

function setRupertMood(mood) {
  const catImg = document.getElementById('hangman-cat-img');
  if (!catImg || !RUPERT_SPRITES[mood]) return;
  catImg.src = RUPERT_SPRITES[mood];
}