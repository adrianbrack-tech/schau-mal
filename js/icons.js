import { ART_KEYWORDS } from './art.js';
import { fold } from './store.js';

/**
 * Findet zu einem Kategorie-Namen passende Bilder: zuerst die eigenen Illustrationen,
 * sonst eines von gut 1.200 Emojis mit deutschen Suchwörtern. Die Emoji-Liste (~27 kB)
 * wird erst geladen, wenn der Eltern-Bereich sie braucht.
 *
 * Bild-Werte: Name einer Illustration (z. B. 'bagger') oder 'emoji:🦖'.
 */

/** @type {{ ch: string, label: string, tags: string[], tokens: string[], aliases: string[], rank: number }[] | null} */
let index = null;
/** @type {Promise<unknown> | null} */
let loading = null;

// Tiere, Essen, Fahrzeuge & Orte, Spiel, Dinge vor Menschen und Gesichtern
const GROUP_RANK = { 3: 0, 4: 1, 5: 2, 6: 3, 7: 4, 1: 5, 0: 6 };

/** Lädt die Emoji-Liste einmal. Schlägt das fehl (offline), gibt es nur Illustrationen. */
export function loadEmoji() {
  loading ??= import('./emoji-de.js')
    .then(({ EMOJI }) => {
      index = EMOJI.map(([ch, label, tags, group, aliases = ''], i) => {
        const list = tags ? tags.split('|') : [];
        return {
          ch,
          label,
          tags: list,
          tokens: list.flatMap((t) => t.split(' ')),
          aliases: aliases ? aliases.split('|') : [],
          rank: (GROUP_RANK[group] ?? 7) * 10000 + i,
        };
      });
    })
    .catch(() => {
      loading = null;
    });
  return loading;
}

export const emojiReady = () => index !== null;

const SUFFIXES = ['nen', 'en', 'er', 'se', 'e', 'n', 's'];

/** Einzahl-Kandidaten: „Fische“ → fisch, „Busse“ → bus, „Kräne“ → kran. @param {string} word */
function variants(word) {
  const out = new Set([word]);
  for (const s of SUFFIXES) if (word.endsWith(s) && word.length - s.length >= 3) out.add(word.slice(0, -s.length));
  return [...out];
}

/*
 * Bewertung. Bei deutschen Wörtern steckt der Kern am Ende: „Kinderlieder“ sind Lieder,
 * „Rennautos“ sind Autos. Ein Treffer am Wortende zählt deshalb mehr als einer am Anfang.
 */

/** @param {string} text @param {string[][]} words @param {string[]} keywords */
function scoreArt(text, words, keywords) {
  let best = 0;
  for (const k of keywords) {
    if (text === k) return 100;
    for (const vs of words) {
      if (vs.includes(k)) best = Math.max(best, 92);
      else if (k.length >= 3 && vs.some((v) => v.endsWith(k))) best = Math.max(best, 47);
      else if (k.length >= 3 && vs[0].startsWith(k)) best = Math.max(best, 32);
    }
  }
  return best;
}

/** Wortanfang, der mindestens die Hälfte des Wortes ausmacht („Pferd“ → „Pferdekopf“, aber nicht „Kran“ → „Krankenhaus“). */
const isPrefix = (/** @type {string} */ v, /** @type {string} */ w) => v.length >= 4 && v.length * 2 > w.length && w.startsWith(v);

/** @param {string} text @param {string[][]} words @param {NonNullable<typeof index>[number]} e */
function scoreEmoji(text, words, e) {
  // Eigene Stichwörter für Kleinkind-Themen haben Vorrang („Kuchen“ → 🍰 statt 🥧).
  if (e.aliases.length && (e.aliases.includes(text) || words.some((vs) => vs.some((v) => e.aliases.includes(v))))) return 100;
  if (text === e.label) return 99;
  let best = e.tags.includes(text) ? 95 : 0;
  const labelTokens = e.label.split(' ');
  for (const vs of words) {
    for (const v of vs) {
      if (v === e.label) best = Math.max(best, 90);
      else if (e.tags.includes(v)) best = Math.max(best, 80);
      else if (labelTokens.includes(v)) best = Math.max(best, 70);
      else if (e.tokens.includes(v)) best = Math.max(best, 60);
      else if (isPrefix(v, e.label)) best = Math.max(best, 50);
      else if (e.tags.some((t) => isPrefix(v, t))) best = Math.max(best, 40);
      else if (e.label.length >= 3 && v.endsWith(e.label)) best = Math.max(best, 45);
      else if (e.tags.some((t) => t.length >= 4 && v.endsWith(t))) best = Math.max(best, 25);
    }
  }
  return best;
}

/**
 * Passende Bilder zu einem Namen, bestes zuerst.
 * @param {string} name @param {number} [limit] @returns {string[]}
 */
export function suggestIcons(name, limit = 8) {
  const text = fold(name);
  if (text.length < 2) return [];
  const words = text
    .split(' ')
    .filter((w) => w.length >= 2)
    .map(variants);
  if (!words.length) return [];

  /** @type {{ art: string, score: number, rank: number }[]} */
  const hits = [];
  for (const [key, kws] of Object.entries(ART_KEYWORDS)) {
    const score = scoreArt(text, words, kws);
    if (score) hits.push({ art: key, score, rank: -1 });
  }
  for (const e of index ?? []) {
    const score = scoreEmoji(text, words, e);
    if (score) hits.push({ art: `emoji:${e.ch}`, score, rank: e.rank });
  }
  hits.sort((a, b) => b.score - a.score || a.rank - b.rank);
  return hits.slice(0, limit).map((h) => h.art);
}

/** Bestes Bild zu einem Namen, sonst der Fernseher. @param {string} name */
export const bestIcon = (name) => suggestIcons(name, 1)[0] ?? 'tv';
