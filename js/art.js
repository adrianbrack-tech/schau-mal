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

const wheel = (cx, cy, r, cls = 'spin', hub = '#ffd23f') => `
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="#2b2d45"/>
    <circle cx="${cx}" cy="${cy}" r="${r - 2.4}" fill="none" stroke="#4a4e6e" stroke-width="3.4" stroke-dasharray="3.2 3.6"/>
    <g class="${cls}" style="transform-origin:${cx}px ${cy}px">
      <circle cx="${cx}" cy="${cy}" r="${r * 0.52}" fill="${hub}"/>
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

const SILVER = '#e2e6f0';

const fireTruck = () =>
  wrap(
    `${shadow(60, 52)}
    <rect x="8" y="40" width="76" height="34" rx="5" fill="#e63946"/>
    <rect x="8" y="64" width="76" height="10" fill="#b71c2c" stroke="none"/>
    <rect x="8" y="40" width="76" height="34" rx="5" fill="none"/>
    <rect x="14" y="45" width="28" height="14" rx="3" fill="${SILVER}"/>
    <rect x="48" y="45" width="28" height="14" rx="3" fill="${SILVER}"/>
    <path d="M17 50h22M17 54.5h22M51 50h22M51 54.5h22" stroke="#aab3cc" stroke-width="2"/>
    <path d="M10 63h72" stroke="#fff" stroke-width="3.4"/>
    <rect x="6" y="30" width="74" height="6.5" rx="2.5" fill="${SILVER}"/>
    <path d="M15 30v6.5M24 30v6.5M33 30v6.5M42 30v6.5M51 30v6.5M60 30v6.5M69 30v6.5" stroke-width="2"/>
    <rect x="56" y="36.5" width="10" height="4" fill="#4a4e6e" stroke-width="2"/>
    <path d="M84 34h14c4 0 7 2 8.4 6l5.6 16v18H84z" fill="#e63946"/>
    <path d="M84 64h28v10H84z" fill="#b71c2c" stroke="none"/>
    <path d="M84 34h14c4 0 7 2 8.4 6l5.6 16v18H84z" fill="none"/>
    <path d="M89 39h9c2 0 3.4 1 4.2 3l3.6 11H89z" fill="${GLASS}"/>
    <path d="M91.5 41h4l-3 9h-1z" fill="#fff" stroke="none" opacity=".8"/>
    <rect x="106" y="65" width="9" height="7" rx="2.4" fill="${SILVER}"/>
    <circle cx="108.6" cy="60" r="2.6" fill="#ffd23f"/>
    <g class="blink"><rect x="88" y="26" width="12" height="8" rx="3" fill="#3a86ff"/></g>
    ${wheel(28, 76, 12, 'spin', SILVER)}
    ${wheel(96, 76, 12, 'spin', SILVER)}`,
    'Feuerwehrauto',
  );

const garbageTruck = () =>
  wrap(
    `${shadow(62, 52)}
    <g class="hop">
      <rect x="3" y="58" width="15" height="21" rx="2.5" fill="#3a86ff"/>
      <rect x="1.5" y="53.5" width="18" height="5.5" rx="2.4" fill="#2a63c4"/>
      <path d="M7 64v10M13 64v10" stroke-width="2" opacity=".5"/>
    </g>
    <path d="M22 38c0-5 3-8 8-8h52v44H22z" fill="#ff8a1f"/>
    <path d="M22 64h60v10H22z" fill="#e06a00" stroke="none"/>
    <path d="M22 38c0-5 3-8 8-8h52v44H22z" fill="none"/>
    <path d="M36 34v26M50 34v26M64 34v26" stroke="#e06a00" stroke-width="3" opacity=".9"/>
    <path d="M24 66h56" stroke="#fff" stroke-width="3.4"/>
    <rect x="18" y="46" width="6" height="26" rx="2" fill="#4a4e6e"/>
    <path d="M82 36h14c4 0 7 2 8.4 6l5.6 15v17H82z" fill="#ff8a1f"/>
    <path d="M82 64h28v10H82z" fill="#e06a00" stroke="none"/>
    <path d="M82 36h14c4 0 7 2 8.4 6l5.6 15v17H82z" fill="none"/>
    <path d="M87 41h9c2 0 3.4 1 4.2 3l3.4 10H87z" fill="${GLASS}"/>
    <path d="M89.5 43h4l-3 8.5h-1z" fill="#fff" stroke="none" opacity=".8"/>
    <rect x="104" y="65" width="10" height="7" rx="2.4" fill="${SILVER}"/>
    <g class="blink"><rect x="88" y="29" width="10" height="7" rx="2.6" fill="#ffd23f"/></g>
    ${wheel(42, 76, 12, 'spin', SILVER)}
    ${wheel(94, 76, 12, 'spin', SILVER)}`,
    'Müllauto',
  );

const train = () =>
  wrap(
    `${shadow(58, 50)}
    <g class="puff" fill="#fff" stroke-width="2.2">
      <circle cx="78" cy="16" r="5.5"/><circle cx="88" cy="9" r="7"/><circle cx="100" cy="6" r="5"/>
    </g>
    <path d="M71 40V27h-3v-5h15v5h-3v13z" fill="#2b2d45"/>
    <rect x="38" y="38" width="62" height="28" rx="9" fill="#e63946"/>
    <path d="M40 56h58c0 6-3 10-9 10H47c-5 0-7-4-7-10z" fill="#b71c2c" stroke="none"/>
    <rect x="38" y="38" width="62" height="28" rx="9" fill="none"/>
    <path d="M58 38.5v27M80 38.5v27" stroke="#ffd23f" stroke-width="3.4"/>
    <circle cx="97" cy="47" r="3.8" fill="#ffd23f"/>
    <rect x="12" y="24" width="32" height="44" rx="4" fill="#e63946"/>
    <path d="M12 58h32v10H12z" fill="#b71c2c" stroke="none"/>
    <rect x="12" y="24" width="32" height="44" rx="4" fill="none"/>
    <rect x="18" y="31" width="20" height="15" rx="3.5" fill="${GLASS}"/>
    <path d="M21 33h5l-3.5 11H21z" fill="#fff" stroke="none" opacity=".8"/>
    <rect x="8" y="18" width="40" height="8" rx="3.5" fill="#2b2d45"/>
    <rect x="10" y="66" width="92" height="8" rx="3" fill="#2b2d45"/>
    <path d="M100 66h8l-6 10h-7z" fill="#4a4e6e"/>
    ${wheel(28, 76, 12)}
    ${wheel(60, 78, 10)}
    ${wheel(84, 78, 10)}
    <path d="M28 80h56" stroke="${SILVER}" stroke-width="3.2"/>`,
    'Lokomotive',
  );

const plane = () =>
  wrap(
    `${shadow(62, 40)}
    <g class="fly">
      <path d="M22 46 12 20h11l18 24z" fill="#2f86f6"/>
      <path d="M20 26h6l9 14" fill="none" stroke="#fff" stroke-width="2.6" opacity=".7"/>
      <path d="M14 54c0-7 5-11 12-11h60c10 0 20 4 25 11-5 6-13 9-24 9H24c-6 0-10-3-10-9z" fill="#fff"/>
      <path d="M16 58c2 3 5 5 9 5h62c10 0 18-3 23-8-14 3-60 4-94 3z" fill="#dfe6f3" stroke="none"/>
      <path d="M14 54c0-7 5-11 12-11h60c10 0 20 4 25 11-5 6-13 9-24 9H24c-6 0-10-3-10-9z" fill="none"/>
      <path d="M95 46c5 0 10 2 13 6H96z" fill="${GLASS}"/>
      <g fill="#9fd3ff" stroke-width="1.8">
        <circle cx="34" cy="51" r="2.6"/><circle cx="43" cy="51" r="2.6"/><circle cx="52" cy="51" r="2.6"/><circle cx="61" cy="51" r="2.6"/><circle cx="70" cy="51" r="2.6"/><circle cx="79" cy="51" r="2.6"/>
      </g>
      <path d="M22 58.5h74" stroke="#2f86f6" stroke-width="3.2"/>
      <path d="M10 52h20l-4 6H14z" fill="#2f86f6"/>
      <path d="M48 60h28L60 84h-9z" fill="#c9d1e6"/>
      <rect x="50" y="64" width="17" height="9" rx="4.5" fill="#4a4e6e"/>
    </g>`,
    'Flugzeug',
  );

const ship = () =>
  wrap(
    `<g class="rock">
      <path d="M45 41V23h13v18z" fill="#ffd23f"/>
      <path d="M45 23h13v5H45z" fill="#2b2d45"/>
      <rect x="32" y="40" width="50" height="19" rx="3" fill="#fff"/>
      <path d="M64 40h18v19H64z" fill="#e4e8f2" stroke="none"/>
      <rect x="32" y="40" width="50" height="19" rx="3" fill="none"/>
      <rect x="62" y="27" width="24" height="14" rx="3.5" fill="#fff"/>
      <path d="M65 31h18v5H65z" fill="${GLASS}" stroke-width="2"/>
      <g fill="${GLASS}" stroke-width="2"><rect x="37" y="45" width="7" height="7" rx="2"/><rect x="48" y="45" width="7" height="7" rx="2"/><rect x="59" y="45" width="7" height="7" rx="2"/></g>
      <path d="M90 27V12" stroke-width="2.4"/>
      <path d="M90 12l12 4-12 4z" fill="#e63946"/>
      <path d="M10 58h100l-12 22H22z" fill="#e63946"/>
      <path d="M12 58h96l-2.4 5H15z" fill="#fff" stroke="none"/>
      <path d="M22 80h76l4-8H18z" fill="#b71c2c" stroke="none"/>
      <path d="M10 58h100l-12 22H22z" fill="none"/>
      <g fill="${GLASS}" stroke-width="2"><circle cx="36" cy="69" r="3"/><circle cx="52" cy="69" r="3"/><circle cx="68" cy="69" r="3"/><circle cx="84" cy="69" r="3"/></g>
    </g>
    <path d="M2 82c5-4 10-4 15 0s10 4 15 0 10-4 15 0 10 4 15 0 10-4 15 0 10 4 15 0 10-4 15 0 10 4 15 0v12H2z" fill="#3fa9f5"/>
    <path d="M10 88c3-2 6-2 9 0M46 89c3-2 6-2 9 0M84 88c3-2 6-2 9 0" fill="none" stroke="#fff" stroke-width="2.4" opacity=".8"/>`,
    'Schiff',
  );

const police = () =>
  wrap(
    `${shadow(60, 50)}
    <g class="blink"><rect x="47" y="24" width="10" height="8" rx="3" fill="#3a86ff"/></g>
    <g class="blink2"><rect x="57" y="24" width="10" height="8" rx="3" fill="#3a86ff"/></g>
    <rect x="44" y="31" width="26" height="4" rx="2" fill="${SILVER}" stroke-width="2"/>
    <path d="M8 64c0-6 4-10 10-11l13-2 10-13c2-3 5-4 8-4h22c4 0 7 2 9 5l9 12 14 2c5 1 9 5 9 10v8c0 2-2 4-4 4H12c-2 0-4-2-4-4z" fill="#f4f6fb"/>
    <path d="M10 62h102v9H10z" fill="#2563d9" stroke="none"/>
    <path d="M8 64c0-6 4-10 10-11l13-2 10-13c2-3 5-4 8-4h22c4 0 7 2 9 5l9 12 14 2c5 1 9 5 9 10v8c0 2-2 4-4 4H12c-2 0-4-2-4-4z" fill="none"/>
    <path d="M44 40c1-2 3-3 5-3h10v14H35z" fill="${GLASS}"/>
    <path d="M64 37h7c2 0 4 1 5 3l8 11H64z" fill="${GLASS}"/>
    <path d="M47 39.5h4l-4 9.5h-3z" fill="#fff" stroke="none" opacity=".8"/>
    <path d="M61 38v33" stroke-width="2"/>
    <circle cx="107" cy="58" r="2.8" fill="#ffd23f"/>
    <rect x="6" y="66" width="8" height="6" rx="2" fill="${SILVER}" stroke-width="2"/>
    ${wheel(32, 75, 11, 'spin', SILVER)}
    ${wheel(90, 75, 11, 'spin', SILVER)}`,
    'Polizeiauto',
  );

const car = () =>
  wrap(
    `${shadow(60, 50)}
    <path d="M10 70c0-12 8-18 20-20 6-14 17-21 30-21s24 7 30 21c12 2 20 8 20 20v3c0 2-2 4-4 4H14c-2 0-4-2-4-4z" fill="#ffc93c"/>
    <path d="M70 30c10 3 17 10 20 20 12 2 20 8 20 20v3c0 2-2 4-4 4H86c10-6 12-20 4-30-5-6-12-11-20-17z" fill="#f0a800" stroke="none"/>
    <path d="M10 70c0-12 8-18 20-20 6-14 17-21 30-21s24 7 30 21c12 2 20 8 20 20v3c0 2-2 4-4 4H14c-2 0-4-2-4-4z" fill="none"/>
    <path d="M36 49c4-9 11-14 20-15v15z" fill="${GLASS}"/>
    <path d="M64 34c9 1 16 6 20 15H64z" fill="${GLASS}"/>
    <path d="M42 46c2-4 5-6 8-7l-2 7z" fill="#fff" stroke="none" opacity=".8"/>
    <path d="M60 50v24" stroke-width="2"/>
    <path d="M66 58h6" stroke-width="2.6"/>
    <circle cx="105" cy="62" r="3" fill="#fff"/>
    <rect x="102" y="70" width="11" height="6" rx="2.5" fill="${SILVER}" stroke-width="2"/>
    <rect x="7" y="70" width="11" height="6" rx="2.5" fill="${SILVER}" stroke-width="2"/>
    ${wheel(32, 76, 12, 'spin', SILVER)}
    ${wheel(88, 76, 12, 'spin', SILVER)}`,
    'Auto',
  );

const tv = () =>
  wrap(
    `${shadow(60, 34)}
    <g class="wiggle">
      <path d="M54 26 40 8M66 26l14-16" stroke-width="2.8"/>
      <circle cx="40" cy="8" r="3.6" fill="#e63946"/><circle cx="80" cy="10" r="3.6" fill="#e63946"/>
    </g>
    <path d="M38 80l-4 9M82 80l4 9" stroke-width="3.4"/>
    <rect x="18" y="24" width="84" height="58" rx="14" fill="#ff8a1f"/>
    <path d="M78 25h10c8 0 14 6 14 14v29c0 8-6 14-14 14H78z" fill="#e06a00" stroke="none"/>
    <rect x="18" y="24" width="84" height="58" rx="14" fill="none"/>
    <rect x="27" y="33" width="52" height="40" rx="9" fill="#7ccdff"/>
    <path d="M31 40c2-3 5-4 9-4" fill="none" stroke="#fff" stroke-width="2.6" opacity=".85"/>
    <path d="M47 44v18c0 1.6 1.7 2.5 3 1.7l14-9c1.2-.8 1.2-2.6 0-3.4l-14-9c-1.3-.8-3 .1-3 1.7z" fill="#fff"/>
    <circle cx="91" cy="42" r="4.4" fill="#ffd23f"/><circle cx="91" cy="56" r="4.4" fill="#ffd23f"/>`,
    'Fernseher',
  );

/** Alle Bilder; Schlüssel = Bild-Name. Kategorien verweisen per `art` darauf. */
export const ART = {
  heli,
  tiere: cow,
  glocken: bell,
  traktor: tractor,
  bagger: digger,
  feuerwehr: fireTruck,
  muell: garbageTruck,
  zug: train,
  flugzeug: plane,
  schiff: ship,
  polizei: police,
  autos: car,
  kind: kid,
  tv,
};

/**
 * Was die Illustrationen zeigen (Kleinbuchstaben, Umlaute vereinfacht). Damit bekommt eine
 * eigene Kategorie wie „Feuerwehrauto“ automatisch das passende Bild.
 */
export const ART_KEYWORDS = {
  heli: ['hubschrauber', 'helikopter', 'heli', 'rettungshubschrauber'],
  tiere: ['tier', 'kuh', 'kuhe', 'rind', 'bauernhof'],
  glocken: ['glocke', 'glockenturm', 'kirchturm', 'kirche', 'gelaut'],
  traktor: ['traktor', 'trecker', 'bulldog'],
  bagger: ['bagger', 'baustelle', 'baumaschine'],
  feuerwehr: ['feuerwehr', 'feuerwehrauto', 'loschzug', 'loschfahrzeug'],
  muell: ['mull', 'mullauto', 'mullabfuhr', 'mullwagen'],
  zug: ['zug', 'eisenbahn', 'lok', 'lokomotive', 'dampflok', 'bahn'],
  flugzeug: ['flugzeug', 'flieger', 'flughafen'],
  schiff: ['schiff', 'dampfer'],
  polizei: ['polizei', 'polizeiauto', 'streifenwagen'],
  autos: ['auto'],
  kind: ['kind', 'moritz', 'junge'],
  tv: ['fernseh', 'fernsehen', 'tv', 'video', 'film'],
};

const escAttr = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
/** Nur echte Emojis, keine Zeichen, die HTML verändern könnten. */
export const isEmojiArt = (art) => /^emoji:(?=\p{Extended_Pictographic})[^\s<>&"'=]{1,16}$/u.test(String(art));

/** Emoji im Sticker-Stil (weißer Rand per CSS), gleiche Fläche wie die Illustrationen. */
export const emojiArt = (ch, label = '') =>
  `<svg class="art art-emoji" viewBox="0 0 120 96" role="img" aria-label="${escAttr(label)}" focusable="false">` +
  `<text x="60" y="50" text-anchor="middle" dominant-baseline="central" font-size="80">${ch}</text></svg>`;

/** Bild für eine Kategorie; unbekannte Namen bekommen den Fernseher. */
export const artFor = (/** @type {{ art?: string, name?: string }} */ cat) => {
  const art = cat?.art ?? '';
  if (isEmojiArt(art)) return emojiArt(art.slice(6), cat.name ?? '');
  return (ART[art] ?? ART.tv)();
};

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
