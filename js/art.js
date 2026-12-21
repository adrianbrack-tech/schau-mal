/**
 * Illustrationen im Sticker-Stil: Flächen mit dunkler Kontur, Licht von links oben,
 * Schattenfläche rechts unten. viewBox überall 0 0 120 96.
 * Bewegliche Teile (Rotor, Glocke, Räder, Arm) tragen Klassen für CSS-Animationen.
 */

const INK = '#1f2140';
const GLASS = '#bfe8ff';

const wrap = (body, label) =>
  `<svg class="art" viewBox="0 0 120 96" role="img" aria-label="${label}" focusable="false">` +
  `<g stroke="${INK}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`;

const shadow = (cx, w) => `<ellipse cx="${cx}" cy="90" rx="${w}" ry="3.6" fill="${INK}" opacity=".18" stroke="none"/>`;

const heli = () =>
  wrap(
    `${shadow(66, 38)}
    <path d="M16 45 54 47v8l-36-4z" fill="#e63946"/>
    <path d="M9 30h9l5 21h-9z" fill="#c1272d"/>
    <g class="tail-rotor"><circle cx="14.5" cy="36" r="8" fill="none" stroke="#fff" stroke-width="3" opacity=".95"/></g>
    <circle cx="14.5" cy="36" r="2.2" fill="${INK}"/>
    <path d="M46 46c0-12 12-19 26-19 17 0 29 10 31 24 1 10-6 16-18 16H58c-8 0-12-8-12-16z" fill="#e63946"/>
    <path d="M47 56c3 7 6 11 11 11h27c10 0 16-4 18-12-10 5-33 6-56 1z" fill="#b71c2c" stroke="none"/>
    <path d="M76 31c12 1 20 9 23 19H80c-3 0-5-2-5-5z" fill="${GLASS}"/>
    <path d="M81 34c5 2 9 6 11 11h-6z" fill="#fff" stroke="none" opacity=".8"/>
    <rect x="57" y="35" width="12" height="12" rx="3.5" fill="${GLASS}"/>
    <path d="M55 52h40" stroke="#fff" stroke-width="3" opacity=".85"/>
    <path d="M56 67l-3 11M88 67l3 11" stroke-width="3.4"/>
    <path d="M42 79h60c4 0 6-2 7-5" fill="none" stroke-width="3.6"/>
    <rect x="67" y="18" width="7" height="10" rx="2" fill="#4a4e6e"/>
    <g class="rotor"><rect x="18" y="13" width="104" height="5.5" rx="2.75" fill="#4a4e6e"/></g>
    <circle cx="70.5" cy="15.8" r="3.4" fill="${INK}"/>`,
    'Hubschrauber',
  );

const cow = () =>
  wrap(
    `${shadow(60, 30)}
    <g class="ear-l"><path d="M41 30c-10-6-22-6-28 1 6 6 17 8 28 5z" fill="#fff"/><path d="M36 31c-6-3-12-3-16 0 4 3 10 4 16 3z" fill="#ffb4c2" stroke="none"/></g>
    <g class="ear-r"><path d="M79 30c10-6 22-6 28 1-6 6-17 8-28 5z" fill="#fff"/><path d="M84 31c6-3 12-3 16 0-4 3-10 4-16 3z" fill="#ffb4c2" stroke="none"/></g>
    <path d="M44 22c-6-6-6-13 0-17 0 6 3 10 8 12zM76 22c6-6 6-13 0-17 0 6-3 10-8 12z" fill="#f6e7c8"/>
    <path d="M39 30c0-11 9-16 21-16s21 5 21 16l2 24c0 6-4 10-10 10H47c-6 0-10-4-10-10z" fill="#fff"/>
    <path d="M65 15c9 1 15 5 16 13-6 4-14 2-16-4z" fill="${INK}" stroke="none"/>
    <path d="M41 35c3-6 9-7 12-3 0 5-6 8-12 7z" fill="${INK}" stroke="none"/>
    <path d="M81 40l1 14c0 6-4 10-10 10h-4c8-4 12-13 13-24z" fill="#e4e7f2" stroke="none"/>
    <circle cx="50" cy="42" r="4.2" fill="${INK}" stroke="none"/><circle cx="51.5" cy="40.6" r="1.4" fill="#fff" stroke="none"/>
    <circle cx="70" cy="42" r="4.2" fill="${INK}" stroke="none"/><circle cx="71.5" cy="40.6" r="1.4" fill="#fff" stroke="none"/>
    <rect x="38" y="54" width="44" height="30" rx="15" fill="#ffb4c2"/>
    <path d="M44 76c6 5 26 5 32 0" fill="none" stroke="#e98ba0" stroke-width="2.4"/>
    <ellipse cx="51" cy="66" rx="3.6" ry="5" fill="#c9566f" stroke="none"/>
    <ellipse cx="69" cy="66" rx="3.6" ry="5" fill="#c9566f" stroke="none"/>
    <path d="M42 60c2-3 6-4 10-4" fill="none" stroke="#fff" stroke-width="2.6" opacity=".8"/>`,
    'Kuh',
  );

const bell = () =>
  wrap(
    `${shadow(60, 30)}
    <path d="M37 40h46v52H37z" fill="#f6efe6"/>
    <path d="M66 40h17v52H66z" fill="#e2d3c1" stroke="none"/>
    <path d="M37 40h46v52H37z" fill="none"/>
    <path d="M47 72V55c0-8 6-12 13-12s13 4 13 12v17z" fill="#3a2f5b"/>
    <g class="bell">
      <path d="M60 44v5" stroke-width="3"/>
      <path d="M50 67c1.6-4 1.4-10 2.4-13 1-4.6 4-6 7.6-6s6.6 1.4 7.6 6c1 3 .8 9 2.4 13z" fill="#ffc93c"/>
      <path d="M62 50c3 1 4 3 4.6 6 .6 3 .5 7 1.6 11H63c0-6 0-12-1-17z" fill="#e0a400" stroke="none"/>
      <path d="M48 66h24c1 0 2 1 2 2s-1 2-2 2H48c-1 0-2-1-2-2s1-2 2-2z" fill="#e0a400"/>
      <circle cx="60" cy="73.5" r="2.8" fill="#e0a400"/>
    </g>
    <path d="M45 82h30" stroke-width="2.2" opacity=".35"/>
    <rect x="33" y="34" width="54" height="7" rx="2.5" fill="#e2d3c1"/>
    <path d="M36 34 60 5l24 29z" fill="#3fb8af"/>
    <path d="M60 5l24 29H60z" fill="#2c938b" stroke="none"/>
    <path d="M36 34 60 5l24 29z" fill="none"/>
    <path d="M60 5V-2" stroke-width="2.6"/>
    <circle cx="60" cy="5" r="3" fill="#ffc93c"/>`,
    'Glockenturm',
  );

const wheel = (cx, cy, r, cls) => `
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="#2b2d45"/>
    <circle cx="${cx}" cy="${cy}" r="${r - 2.4}" fill="none" stroke="#4a4e6e" stroke-width="3.4" stroke-dasharray="3.2 3.6"/>
    <g class="${cls}" style="transform-origin:${cx}px ${cy}px">
      <circle cx="${cx}" cy="${cy}" r="${r * 0.52}" fill="#ffd23f"/>
      <path d="M${cx - r * 0.5} ${cy}h${r}M${cx} ${cy - r * 0.5}v${r}" stroke-width="2.2"/>
      <circle cx="${cx}" cy="${cy}" r="${r * 0.18}" fill="${INK}"/>
    </g>`;

const tractor = () =>
  wrap(
    `${shadow(62, 44)}
    <path d="M30 22h32l3 36H27z" fill="#36b864"/>
    <path d="M35 27h22l2.4 22H35z" fill="${GLASS}"/>
    <path d="M38 29h8l-5 17h-4z" fill="#fff" stroke="none" opacity=".75"/>
    <rect x="25" y="16" width="42" height="7" rx="3.5" fill="#2b2d45"/>
    <path d="M61 39l37 2c4 0 6 3 6 7v15H61z" fill="#36b864"/>
    <path d="M61 55h43v8H61z" fill="#23934b" stroke="none"/>
    <path d="M61 39l37 2c4 0 6 3 6 7v15H61z" fill="none"/>
    <path d="M96 46v12M100 46v12" stroke-width="2"/>
    <rect x="83" y="23" width="5.5" height="18" rx="2.4" fill="#2b2d45"/>
    <path d="M27 58h38" stroke-width="2.6"/>
    ${wheel(40, 68, 21, 'spin')}
    ${wheel(92, 77, 12.5, 'spin')}`,
    'Traktor',
  );

const digger = () =>
  wrap(
    `${shadow(60, 48)}
    <rect x="12" y="70" width="66" height="18" rx="9" fill="#2b2d45"/>
    <g fill="#6b6f8a" stroke-width="2"><circle cx="22" cy="79" r="4.4"/><circle cx="34" cy="79" r="4.4"/><circle cx="46" cy="79" r="4.4"/><circle cx="58" cy="79" r="4.4"/><circle cx="69" cy="79" r="4.4"/></g>
    <path d="M24 63h44v8H24z" fill="#4a4e6e"/>
    <path d="M14 63V47c0-4 3-6 7-6h22v22z" fill="#ffd84d"/>
    <path d="M14 56h29v7H14z" fill="#e6b000" stroke="none"/>
    <path d="M14 63V47c0-4 3-6 7-6h22v22z" fill="none"/>
    <path d="M40 63V26c0-3 2-5 5-5h15c3 0 4 2 5 5l5 20v17z" fill="#ffd84d"/>
    <path d="M46 27h13l4 16H46z" fill="${GLASS}"/>
    <path d="M49 29h5l-4 12h-3z" fill="#fff" stroke="none" opacity=".75"/>
    <g class="arm">
      <path d="M64 53 85 19l10 5-22 34z" fill="#ffd84d"/>
      <path d="M85 19l19 27-7 5-17-23z" fill="#ffd84d"/>
      <path d="M70 46l16-24" stroke="#9aa0b8" stroke-width="3"/>
      <path d="M96 49h16c0 10-6 18-15 18h-5c2-6 2-12 4-18z" fill="#4a4e6e"/>
      <path d="M97 67l-1 4M103 66l0 4M109 62l1 4" stroke-width="2.6"/>
      <circle cx="88" cy="22" r="3.4" fill="${INK}"/><circle cx="100" cy="48" r="3.4" fill="${INK}"/>
    </g>`,
    'Bagger',
  );

const kid = () =>
  wrap(
    `${shadow(60, 34)}
    <g class="wave">
      <rect x="85" y="56" width="11" height="28" rx="5.5" fill="#ff8a1f" transform="rotate(22 90.5 82)"/>
      <circle cx="101" cy="53" r="6.8" fill="#ffd6b0"/>
    </g>
    <path d="M27 92c0-14 12-22 33-22s33 8 33 22z" fill="#ff8a1f"/>
    <path d="M66 71c15 2 26 9 27 21H76z" fill="#e06a00" stroke="none"/>
    <path d="M27 92c0-14 12-22 33-22s33 8 33 22z" fill="none"/>
    <path d="M33 84.5h54" stroke="#f2f6ff" stroke-width="4.4"/>
    <path d="M49 72l11 9 11-9" fill="#2f86f6"/>
    <circle cx="40" cy="52" r="4.6" fill="#ffd6b0"/>
    <circle cx="80" cy="52" r="4.6" fill="#ffd6b0"/>
    <circle cx="60" cy="50" r="20" fill="#ffd6b0"/>
    <path d="M66 31c9 3 14 10 14 19s-6 17-15 19c6-6 8-13 8-20s-2-13-7-18z" fill="#f4bb8e" stroke="none"/>
    <circle cx="60" cy="50" r="20" fill="none"/>
    <circle cx="52" cy="53" r="3.4" fill="${INK}" stroke="none"/><circle cx="53.2" cy="51.8" r="1.1" fill="#fff" stroke="none"/>
    <circle cx="68" cy="53" r="3.4" fill="${INK}" stroke="none"/><circle cx="69.2" cy="51.8" r="1.1" fill="#fff" stroke="none"/>
    <ellipse cx="46.5" cy="60" rx="3.6" ry="2.4" fill="#ff8fa3" stroke="none" opacity=".7"/>
    <ellipse cx="73.5" cy="60" rx="3.6" ry="2.4" fill="#ff8fa3" stroke="none" opacity=".7"/>
    <path d="M53 60.5h14c0 4.6-3 7.6-7 7.6s-7-3-7-7.6z" fill="#c9566f"/>
    <path d="M38 41c0-14 10-23 22-23s22 9 22 23z" fill="#ffd23f"/>
    <path d="M65 18.6c10 2.4 17 10.4 17 22.4H67z" fill="#e6b000" stroke="none"/>
    <path d="M38 41c0-14 10-23 22-23s22 9 22 23z" fill="none"/>
    <rect x="56" y="16" width="8" height="25" rx="3" fill="#ffe27a"/>
    <path d="M44 27c2-3 5-5 8-6" fill="none" stroke="#fff" stroke-width="2.6" opacity=".85"/>
    <rect x="31" y="38.5" width="58" height="7" rx="3.5" fill="#ffd23f"/>
    <path d="M70 41h17" stroke="#e6b000" stroke-width="3" opacity=".9"/>`,
    'Kind mit Bauhelm',
  );

export const ART = { heli, tiere: cow, glocken: bell, traktor: tractor, bagger: digger, moritz: kid };

/** Kleine UI-Symbole, Strichstärke 2.4 auf 24×24. */
const icon = (d, fill = false) =>
  `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" class="ico"${
    fill ? ' fill="currentColor"' : ' fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"'
  }>${d}</svg>`;

export const ICONS = {
  close: icon('<path d="M6 6l12 12M18 6 6 18"/>'),
  play: icon('<path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.6-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/>', true),
  pause: icon('<rect x="6" y="5" width="4.2" height="14" rx="1.4"/><rect x="13.8" y="5" width="4.2" height="14" rx="1.4"/>', true),
  prev: icon('<rect x="5" y="5" width="2.8" height="14" rx="1.2"/><path d="M19 6.2v11.6a1 1 0 0 1-1.55.83L9.6 13.4a1.6 1.6 0 0 1 0-2.8l7.85-5.23A1 1 0 0 1 19 6.2z"/>', true),
  next: icon('<rect x="16.2" y="5" width="2.8" height="14" rx="1.2"/><path d="M5 6.2v11.6a1 1 0 0 0 1.55.83l7.85-5.23a1.6 1.6 0 0 0 0-2.8L6.55 5.37A1 1 0 0 0 5 6.2z"/>', true),
  sound: icon('<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="M15.5 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/>'),
  muted: icon('<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>'),
  expand: icon('<path d="M4 9V5a1 1 0 0 1 1-1h4M15 4h4a1 1 0 0 1 1 1v4M20 15v4a1 1 0 0 1-1 1h-4M9 20H5a1 1 0 0 1-1-1v-4"/>'),
  shrink: icon('<path d="M9 4v4a1 1 0 0 1-1 1H4M20 9h-4a1 1 0 0 1-1-1V4M15 20v-4a1 1 0 0 1 1-1h4M4 15h4a1 1 0 0 1 1 1v4"/>'),
  lock: icon('<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>'),
  hand: icon('<path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V10m0-.5V4.5a1.5 1.5 0 0 1 3 0V10m0-3.5a1.5 1.5 0 0 1 3 0v7.5a6.5 6.5 0 0 1-6.5 6.5h-.4a6 6 0 0 1-4.7-2.3L4.2 14.6a1.6 1.6 0 0 1 2.4-2.1L9 14.5"/>'),
  trash: icon('<path d="M4.5 7h15M9.5 7V5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v2M6.5 7l1 12a1.5 1.5 0 0 0 1.5 1.4h6a1.5 1.5 0 0 0 1.5-1.4l1-12"/>'),
  plus: icon('<path d="M12 5v14M5 12h14"/>'),
  wifi: icon('<path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.6 16a5 5 0 0 1 6.8 0"/><circle cx="12" cy="19.3" r="1.2" fill="currentColor"/><path d="M3 3l18 18"/>'),
};
