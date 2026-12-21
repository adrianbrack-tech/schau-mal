import { CATALOG, CUSTOM_COLORS, DEFAULT_CATEGORY_IDS, DEFAULT_SETTINGS, HOLD_CHOICES } from './data.js';
import { ART, isEmojiArt } from './art.js';

/**
 * Speichert nur Abweichungen von den Vorgaben (sichtbare Kategorien, eigene Kategorien,
 * eigene und ausgeblendete Videos, Einstellungen). So kommen neue Standardvideos aus
 * Updates trotzdem an.
 */
const KEY = 'schau-mal:v1';

/**
 * @typedef {import('./data.js').Video} Video
 * @typedef {import('./data.js').Category} Category
 * @typedef {{ name: string, color: string, ink: string, art: string }} CustomDef
 * @typedef {{
 *   settings: typeof DEFAULT_SETTINGS,
 *   cats: string[],
 *   custom: Record<string, CustomDef>,
 *   added: Record<string, Video[]>,
 *   hidden: string[],
 *   lastCategory: string,
 * }} State
 */

const catalogById = new Map(CATALOG.map((c) => [c.id, c]));

/** @returns {State} */
function blank() {
  return {
    settings: { ...DEFAULT_SETTINGS },
    cats: [...DEFAULT_CATEGORY_IDS],
    custom: {},
    added: {},
    hidden: [],
    lastCategory: DEFAULT_CATEGORY_IDS[0],
  };
}

const HEX = /^#[0-9a-f]{6}$/i;

/** @param {any} def @returns {CustomDef | null} */
function cleanCustom(def) {
  if (!def || typeof def !== 'object') return null;
  const name = String(def.name ?? '').trim().slice(0, 24);
  if (!name) return null;
  const color = HEX.test(def.color) ? def.color : CUSTOM_COLORS[0];
  const art = def.art in ART || isEmojiArt(def.art) ? def.art : 'tv';
  return { name, color, ink: inkFor(color), art };
}

/** @returns {State} */
function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? 'null');
    if (!raw || typeof raw !== 'object') return blank();
    const base = blank();
    const s = { ...base.settings, ...raw.settings };
    if (!['triple', 'hold'].includes(s.unlock)) s.unlock = DEFAULT_SETTINGS.unlock;
    if (!HOLD_CHOICES.includes(s.holdSeconds)) s.holdSeconds = DEFAULT_SETTINGS.holdSeconds;
    if (!['next', 'repeat', 'stop'].includes(s.afterEnd)) s.afterEnd = DEFAULT_SETTINGS.afterEnd;
    s.fullscreen = Boolean(s.fullscreen);

    /** @type {Record<string, CustomDef>} */
    const custom = {};
    if (raw.custom && typeof raw.custom === 'object') {
      for (const [id, def] of Object.entries(raw.custom)) {
        const clean = /^eigen-[\w-]{1,24}$/.test(id) ? cleanCustom(def) : null;
        if (clean) custom[id] = clean;
      }
    }
    const known = (id) => catalogById.has(id) || id in custom;
    let cats = Array.isArray(raw.cats) ? [...new Set(raw.cats.filter((id) => typeof id === 'string' && known(id)))] : base.cats;
    if (!cats.length) cats = base.cats;
    // Eigene Kategorien, die nicht mehr in der Liste stehen, braucht niemand mehr.
    for (const id of Object.keys(custom)) if (!cats.includes(id)) delete custom[id];

    const added = {};
    if (raw.added && typeof raw.added === 'object') {
      for (const [id, list] of Object.entries(raw.added)) {
        if (known(id) && Array.isArray(list)) {
          added[id] = list.filter((v) => v && typeof v.id === 'string' && typeof v.title === 'string');
        }
      }
    }
    return {
      settings: s,
      cats,
      custom,
      added,
      hidden: Array.isArray(raw.hidden) ? raw.hidden.filter((x) => typeof x === 'string') : [],
      lastCategory: cats.includes(raw.lastCategory) ? raw.lastCategory : cats[0],
    };
  } catch {
    return blank();
  }
}

const state = load();
const listeners = new Set();

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* Privater Modus o. Ä.: App funktioniert weiter, merkt sich nur nichts. */
  }
  listeners.forEach((fn) => fn());
}

/** @param {string} id @returns {Category | undefined} */
function resolve(id) {
  const fromCatalog = catalogById.get(id);
  if (fromCatalog) return fromCatalog;
  const def = state.custom[id];
  return def ? { id, ...def, videos: [], custom: true } : undefined;
}

export const store = {
  /** @param {() => void} fn */
  subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },

  get settings() {
    return state.settings;
  },

  /** @param {Partial<State['settings']>} patch */
  setSettings(patch) {
    Object.assign(state.settings, patch);
    save();
  },

  get lastCategory() {
    return state.cats.includes(state.lastCategory) ? state.lastCategory : state.cats[0];
  },

  /** @param {string} id */
  setLastCategory(id) {
    state.lastCategory = id;
    save();
  },

  /* ---------- Kategorien ---------- */

  /** Sichtbare Kategorien in ihrer Reihenfolge. @returns {Category[]} */
  categories() {
    return state.cats.map(resolve).filter(Boolean);
  },

  /** @param {string} id */
  category(id) {
    return state.cats.includes(id) ? resolve(id) : undefined;
  },

  /** Fertige Kategorien, die gerade nicht zu sehen sind. @returns {Category[]} */
  available() {
    return CATALOG.filter((c) => !state.cats.includes(c.id));
  },

  /** @param {string} id Katalog-Kategorie wieder anzeigen. @returns {boolean} */
  addCategory(id) {
    if (!catalogById.has(id) || state.cats.includes(id)) return false;
    state.cats.push(id);
    save();
    return true;
  },

  /**
   * Legt eine eigene, zunächst leere Kategorie an.
   * @param {string} name @param {string} art @returns {string} neue ID
   */
  createCategory(name, art) {
    const used = new Set(this.categories().map((c) => c.color));
    const color = CUSTOM_COLORS.find((c) => !used.has(c)) ?? CUSTOM_COLORS[Object.keys(state.custom).length % CUSTOM_COLORS.length];
    const id = `eigen-${Date.now().toString(36)}`;
    const def = cleanCustom({ name, color, art });
    if (!def) return '';
    state.custom[id] = def;
    state.cats.push(id);
    save();
    return id;
  },

  /** Neues Bild für eine eigene Kategorie. @param {string} id @param {string} art */
  setCategoryArt(id, art) {
    const def = state.custom[id];
    const clean = def && cleanCustom({ ...def, art });
    if (!clean || clean.art !== art) return;
    def.art = art;
    save();
  },

  /**
   * Blendet eine Kategorie aus. Eigene Kategorien werden samt Videos gelöscht.
   * Gibt zurück, was zum Rückgängigmachen nötig ist.
   * @param {string} id
   */
  removeCategory(id) {
    const index = state.cats.indexOf(id);
    if (index < 0 || state.cats.length <= 1) return null;
    const snapshot = { id, index, custom: state.custom[id], added: state.added[id] };
    state.cats.splice(index, 1);
    if (snapshot.custom) {
      delete state.custom[id];
      delete state.added[id];
    }
    save();
    return snapshot;
  },

  /** @param {NonNullable<ReturnType<typeof store.removeCategory>>} snap */
  restoreCategory(snap) {
    if (state.cats.includes(snap.id)) return;
    if (snap.custom) state.custom[snap.id] = snap.custom;
    if (snap.added) state.added[snap.id] = snap.added;
    state.cats.splice(Math.min(snap.index, state.cats.length), 0, snap.id);
    save();
  },

  /* ---------- Videos ---------- */

  /**
   * Sichtbare Videos einer Kategorie: eigene zuerst, dann die Vorgaben ohne ausgeblendete.
   * @param {string} catId
   * @returns {(Video & { custom?: boolean })[]}
   */
  videos(catId) {
    const cat = resolve(catId);
    if (!cat) return [];
    const own = (state.added[catId] ?? []).map((v) => ({ ...v, custom: true }));
    const defaults = cat.videos.filter((v) => !state.hidden.includes(v.id));
    return [...own, ...defaults];
  },

  /** @param {string} catId @param {Video} video @returns {boolean} false, wenn schon vorhanden */
  add(catId, video) {
    if (this.videos(catId).some((v) => v.id === video.id)) return false;
    const isDefault = resolve(catId)?.videos.some((v) => v.id === video.id);
    if (isDefault) {
      state.hidden = state.hidden.filter((id) => id !== video.id);
    } else {
      state.added[catId] = [video, ...(state.added[catId] ?? [])];
    }
    save();
    return true;
  },

  /** @param {string} catId @param {string} videoId */
  remove(catId, videoId) {
    const own = state.added[catId] ?? [];
    if (own.some((v) => v.id === videoId)) {
      state.added[catId] = own.filter((v) => v.id !== videoId);
    } else if (!state.hidden.includes(videoId)) {
      state.hidden.push(videoId);
    }
    save();
  },

  /** Stellt Kategorien und Videos wie beim ersten Start her; Einstellungen bleiben. */
  resetVideos() {
    const fresh = blank();
    Object.assign(state, { cats: fresh.cats, custom: {}, added: {}, hidden: [], lastCategory: fresh.lastCategory });
    save();
  },
};

/* ---------- Kategorie zu einem Namen finden ---------- */

/** Kleinbuchstaben, Umlaute vereinfacht – „Züge“ findet „zug“. @param {string} s */
export const fold = (s) =>
  s
    .toLowerCase()
    .replace(/ä/g, 'a')
    .replace(/ö/g, 'o')
    .replace(/ü/g, 'u')
    .replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

/**
 * Passt ein eingegebener Name zu einem Stichwort? Bewertung = Länge des Treffers.
 * Ein Wort im Namen muss mit dem Stichwort beginnen („Feuerwehrauto“ → feuerwehr),
 * oder der Name ist der Anfang eines Stichworts (beim Tippen: „Feuerw“ → feuerwehr).
 * @param {string} name @param {string[]} keywords
 */
function score(name, keywords) {
  const text = fold(name);
  if (text.length < 2) return 0;
  const words = text.split(' ');
  let best = 0;
  for (const kw of keywords.map(fold)) {
    if (words.some((w) => w.startsWith(kw))) best = Math.max(best, kw.length);
    else if (text.length >= 3 && kw.startsWith(text)) best = Math.max(best, text.length);
  }
  return best;
}

/**
 * Beste fertige Kategorie zu einem Namen, egal ob sichtbar oder nicht.
 * @param {string} name @returns {Category | undefined}
 */
export function matchCatalog(name) {
  let best;
  let bestScore = 0;
  for (const c of CATALOG) {
    const sc = score(name, [c.name, ...(c.keywords ?? [])]);
    if (sc > bestScore) [best, bestScore] = [c, sc];
  }
  return best;
}

/** Schrift weiß oder dunkel, je nachdem was auf der Farbe besser lesbar ist. @param {string} hex */
export function inkFor(hex) {
  const n = parseInt(hex.slice(1), 16);
  const lin = (c) => ((c /= 255) <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  const L = 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
  return L < 0.4 ? '#ffffff' : '#1f2140';
}

/**
 * Holt die YouTube-ID aus Link oder ID.
 * @param {string} input
 * @returns {string | null}
 */
export function parseYouTubeId(input) {
  const text = input.trim();
  if (/^[\w-]{11}$/.test(text)) return text;
  try {
    const url = new URL(text.startsWith('http') ? text : `https://${text}`);
    const host = url.hostname.replace(/^(www\.|m\.|music\.)/, '');
    if (host === 'youtu.be') return valid(url.pathname.slice(1, 12));
    if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
      const v = url.searchParams.get('v');
      if (v) return valid(v);
      const m = url.pathname.match(/^\/(?:embed|shorts|live|v)\/([\w-]{11})/);
      if (m) return m[1];
    }
  } catch {
    /* kein gültiger Link */
  }
  return null;
}

/** @param {string} id */
function valid(id) {
  return /^[\w-]{11}$/.test(id) ? id : null;
}

/** @param {string} id */
export const thumb = (id) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
