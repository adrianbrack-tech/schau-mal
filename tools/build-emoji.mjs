/**
 * Erzeugt js/emoji-de.js: deutsche Namen und Suchwörter zu Emojis, damit die App zu einer
 * eigenen Kategorie automatisch ein passendes Bild findet.
 *
 * Quelle: emojibase-data (MIT), deren deutsche Texte aus Unicode CLDR stammen.
 * Aufruf:
 *   npm pack emojibase-data && tar xzf emojibase-data-*.tgz
 *   node tools/build-emoji.mjs package/de/compact.json
 */
import { readFileSync, writeFileSync } from 'node:fs';

const [src = 'package/de/compact.json'] = process.argv.slice(2);
const data = JSON.parse(readFileSync(src, 'utf8'));
// Emoji-Version je Zeichen (steht nur in data.json, nicht in compact.json)
const versions = new Map(
  JSON.parse(readFileSync(src.replace(/compact\.json$/, 'data.json'), 'utf8')).map((e) => [e.hexcode, Number(e.version)]),
);
// Nur Emojis bis Version 14 (2021): Die zeigen alle Geräte an, auf denen die App läuft.
// Neuere erscheinen auf älteren Tablets als leeres Kästchen.
const MAX_VERSION = 14;

/** Muss zu fold() in js/store.js passen. */
const fold = (s) =>
  s
    .toLowerCase()
    .replace(/ä/g, 'a')
    .replace(/ö/g, 'o')
    .replace(/ü/g, 'u')
    .replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

// Gruppen: 1 Menschen, 3 Tiere & Natur, 4 Essen, 5 Reisen & Orte, 6 Aktivitäten, 7 Gegenstände
const GROUPS = new Set([1, 3, 4, 5, 6, 7]);
// Aus anderen Gruppen nur diese
const EXTRA = new Set(['🤡', '👻', '👽', '🤖', '❤️', '🏴‍☠️', '🌈']);
// Passt nicht in eine Kinder-App
const BLOCK = new Set(
  [...'🔫💣🗡⚔🔪🪓🚬⚰⚱🪦🍺🍻🍷🍸🍹🥃🍾🥂🍶💊💉🩸🖕🍆🍑💩🔞🧨🩻🎰🪤💀☠🫦💋👙🩲🩱'].map((c) => c),
);
// Wörter, die Eltern von Kleinkindern benutzen. Sie schlagen die normalen Suchwörter,
// damit z. B. „Mond“ die Mondsichel findet und nicht den Neumond.
const ALIASES = {
  '🎵': ['musik', 'kinderlied', 'lied', 'lieder', 'singen'],
  '🏴‍☠️': ['pirat', 'piraten', 'piratenschiff'],
  '🧸': ['kuscheltier', 'teddy', 'spielzeug'],
  '🎨': ['malen', 'basteln', 'farben'],
  '🌙': ['mond', 'gute nacht', 'schlafen', 'sandmann', 'sandmannchen', 'einschlafen'],
  '🛁': ['baden', 'badewanne'],
  '🪥': ['zahne putzen', 'zahneputzen'],
  '💃': ['tanzen', 'tanz'],
  '📚': ['geschichten', 'bucher', 'vorlesen', 'buch'],
  '🎄': ['weihnachten'],
  '🎅': ['nikolaus', 'weihnachtsmann'],
  '🐰': ['ostern', 'osterhase', 'hase'],
  '🌊': ['meer', 'wellen', 'wasser'],
  '🚀': ['weltraum', 'rakete', 'astronaut'],
  '⭐': ['sterne'],
  '🦖': ['dino', 'dinos', 'dinosaurier'],
  '🐝': ['bienen'],
  '🏊': ['schwimmen'],
  '🎪': ['zirkus'],
  '🧚': ['feen', 'elfen'],
  '🌳': ['wald', 'baume'],
  '👨': ['papa', 'vater'],
  '👩': ['mama', 'mutter'],
  '🏰': ['ritter', 'burg', 'schloss'],
  '🚚': ['lastwagen', 'lkw', 'laster'],
  '🌻': ['garten'],
  '🍽️': ['essen'],
  '☃️': ['schnee', 'winter'],
  '☔': ['regen'],
  '🍰': ['kuchen', 'backen'],
  '🐞': ['kafer', 'marienkafer'],
  '🦁': ['zoo', 'zootiere'],
  '🐷': ['peppa', 'schweine'],
  '🐶': ['paw patrol', 'welpen', 'welpe'],
};

const out = [];
for (const e of data) {
  const ch = e.unicode;
  if (!ch || BLOCK.has(ch.replace(/\uFE0F/g, ''))) continue;
  if (!GROUPS.has(e.group) && !EXTRA.has(ch)) continue;
  if (!(versions.get(e.hexcode) <= MAX_VERSION)) continue;
  const label = fold(e.label);
  const tags = new Set((e.tags ?? []).map(fold).filter((t) => t && t !== label));
  const aliases = (ALIASES[ch] ?? []).map(fold);
  out.push([ch, label, [...tags].join('|'), e.group ?? 9, aliases.join('|'), e.order ?? 99999]);
}
const missing = Object.keys(ALIASES).filter((ch) => !out.some((row) => row[0] === ch));
if (missing.length) throw new Error(`Alias-Emojis fehlen in den Daten: ${missing.join(' ')}`);
out.sort((a, b) => a[5] - b[5]);
const rows = out.map(([ch, label, tags, group, aliases]) => JSON.stringify(aliases ? [ch, label, tags, group, aliases] : [ch, label, tags, group])).join(',\n  ');

writeFileSync(
  new URL('../js/emoji-de.js', import.meta.url),
  `/**
 * Emojis mit deutschem Namen und Suchwörtern (Kleinbuchstaben, Umlaute vereinfacht).
 * [Emoji, Name, Suchwörter getrennt durch |, Gruppe, eigene Stichwörter (optional)]
 *
 * Erzeugt mit tools/build-emoji.mjs aus emojibase-data (MIT License, https://emojibase.dev),
 * die deutschen Texte stammen aus Unicode CLDR (Unicode License). Nicht von Hand bearbeiten.
 */
export const EMOJI = [
  ${rows},
];
`,
);
console.log(`${out.length} Emojis geschrieben`);
