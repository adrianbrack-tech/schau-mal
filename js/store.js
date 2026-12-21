import { CATEGORIES, DEFAULT_SETTINGS, HOLD_CHOICES } from './data.js';

/**
 * Speichert nur Abweichungen von den Vorgaben (eigene Videos, ausgeblendete Videos,
 * Einstellungen). So kommen neue Standardvideos aus Updates trotzdem an.
 */
const KEY = 'schau-mal:v1';

/**
 * @typedef {import('./data.js').Video} Video
 * @typedef {{
 *   settings: typeof DEFAULT_SETTINGS,
 *   added: Record<string, Video[]>,
 *   hidden: string[],
 *   lastCategory: string,
 * }} State
 */

/** @returns {State} */
function blank() {
  return { settings: { ...DEFAULT_SETTINGS }, added: {}, hidden: [], lastCategory: CATEGORIES[0].id };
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
    return {
      settings: s,
      added: raw.added && typeof raw.added === 'object' ? raw.added : {},
      hidden: Array.isArray(raw.hidden) ? raw.hidden.filter((x) => typeof x === 'string') : [],
      lastCategory: CATEGORIES.some((c) => c.id === raw.lastCategory) ? raw.lastCategory : base.lastCategory,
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
    return state.lastCategory;
  },

  /** @param {string} id */
  setLastCategory(id) {
    state.lastCategory = id;
    save();
  },

  /**
   * Sichtbare Videos einer Kategorie: eigene zuerst, dann die Vorgaben ohne ausgeblendete.
   * @param {string} catId
   * @returns {(Video & { custom?: boolean })[]}
   */
  videos(catId) {
    const cat = CATEGORIES.find((c) => c.id === catId);
    if (!cat) return [];
    const own = (state.added[catId] ?? []).map((v) => ({ ...v, custom: true }));
    const defaults = cat.videos.filter((v) => !state.hidden.includes(v.id));
    return [...own, ...defaults];
  },

  /** @param {string} catId @param {Video} video @returns {boolean} false, wenn schon vorhanden */
  add(catId, video) {
    if (this.videos(catId).some((v) => v.id === video.id)) return false;
    const isDefault = CATEGORIES.find((c) => c.id === catId)?.videos.some((v) => v.id === video.id);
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

  /** Stellt die Videoauswahl wieder her; Einstellungen bleiben. */
  resetVideos() {
    state.added = {};
    state.hidden = [];
    save();
  },
};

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
