/**
 * Gesicherte Knöpfe. Zwei Arten, eine Aktion auszulösen:
 *  - 'triple': dreimal schnell hintereinander tippen (Standard)
 *  - 'hold':   die eingestellte Zeit lang ununterbrochen gedrückt halten
 * Ein einzelnes Tippen (wie es Kleinkinder tun) zeigt nur einen Hinweis.
 *
 * Funktioniert mit Finger, Maus, Stift und Tastatur (Leertaste/Enter).
 */

const MOVE_TOLERANCE = 36; // px, so viel darf der Finger beim Halten wandern
export const TAPS_NEEDED = 3;
const TAP_GAP_MS = 500; // max. Abstand zwischen zwei Tipps

/**
 * @param {HTMLElement} el
 * @param {{
 *   mode: () => 'triple' | 'hold',
 *   seconds: () => number,
 *   onConfirm: () => void,
 *   onProgress?: (fraction: number, left: number) => void,
 *   onTap?: () => void,
 *   onEnd?: (confirmed: boolean) => void,
 * }} opts  onProgress: left = verbleibende Sekunden (hold) bzw. Tipps (triple)
 * @returns {() => void} entfernt alle Listener
 */
export function holdable(el, { mode, seconds, onConfirm, onProgress, onTap, onEnd }) {
  let start = 0;
  let frame = 0;
  let pointerId = /** @type {number | null} */ (null);
  let origin = { x: 0, y: 0 };
  let keyHeld = false;
  let taps = 0;
  let tapTimer = 0;

  const ms = () => Math.max(500, seconds() * 1000);
  const render = (p) => el.style.setProperty('--p', p.toFixed(4));

  const nudge = () => {
    el.classList.remove('is-nudge');
    void el.offsetWidth; // Animation neu starten
    el.classList.add('is-nudge');
    onTap?.();
  };

  /*
   * Auf Touch-Geräten schickt der Browser nach dem Loslassen noch einen Klick an dieselbe
   * Stelle. Hat die Aktion inzwischen etwas geöffnet oder geschlossen, träfe er das Falsche
   * (z. B. den Hintergrund des gerade geöffneten Dialogs). Diesen einen Klick schlucken wir.
   */
  const swallowNextClick = () => {
    const stop = (e) => {
      e.preventDefault();
      e.stopPropagation();
    };
    addEventListener('click', stop, { capture: true, once: true });
    setTimeout(() => removeEventListener('click', stop, { capture: true }), 700);
  };

  const confirm = () => {
    swallowNextClick();
    navigator.vibrate?.(40);
    el.classList.add('is-done');
    setTimeout(() => el.classList.remove('is-done'), 400);
    onConfirm();
  };

  const setActive = (on) => {
    el.classList.toggle('is-holding', on);
    if (on) el.setAttribute('aria-pressed', 'true');
    else el.removeAttribute('aria-pressed');
  };

  /* ---------- Dreifach-Tippen ---------- */

  const resetTaps = (confirmed) => {
    clearTimeout(tapTimer);
    const had = taps;
    taps = 0;
    setActive(false);
    render(0);
    if (had) onEnd?.(confirmed);
    if (!confirmed && had) nudge();
  };

  const tap = () => {
    clearTimeout(tapTimer);
    taps += 1;
    setActive(true);
    render(taps / TAPS_NEEDED);
    if (taps >= TAPS_NEEDED) {
      resetTaps(true);
      confirm();
      return;
    }
    navigator.vibrate?.(10);
    onProgress?.(taps / TAPS_NEEDED, TAPS_NEEDED - taps);
    tapTimer = setTimeout(() => resetTaps(false), TAP_GAP_MS);
  };

  /* ---------- Gedrückt halten ---------- */

  const tick = (now) => {
    const p = Math.min(1, (now - start) / ms());
    render(p);
    onProgress?.(p, Math.ceil(((1 - p) * ms()) / 1000));
    if (p >= 1) {
      finish(true);
      return;
    }
    frame = requestAnimationFrame(tick);
  };

  const begin = () => {
    start = performance.now();
    setActive(true);
    onProgress?.(0, Math.ceil(ms() / 1000));
    frame = requestAnimationFrame(tick);
  };

  /** @param {boolean} confirmed */
  const finish = (confirmed) => {
    if (!start) return;
    cancelAnimationFrame(frame);
    const shortTap = !confirmed && performance.now() - start < 450;
    start = 0;
    pointerId = null;
    keyHeld = false;
    setActive(false);
    render(0);
    onEnd?.(confirmed);
    if (confirmed) confirm();
    else if (shortTap) nudge();
  };

  /* ---------- Eingaben ---------- */

  /** @param {PointerEvent} e */
  const down = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.preventDefault();
    if (mode() === 'triple') {
      if (e.isPrimary) tap();
      return;
    }
    if (start) return;
    pointerId = e.pointerId;
    origin = { x: e.clientX, y: e.clientY };
    try {
      el.setPointerCapture(e.pointerId);
    } catch {
      /* ältere Browser */
    }
    begin();
  };

  /** @param {PointerEvent} e */
  const move = (e) => {
    if (e.pointerId !== pointerId) return;
    if (Math.hypot(e.clientX - origin.x, e.clientY - origin.y) > MOVE_TOLERANCE) finish(false);
  };

  /** @param {PointerEvent} e */
  const up = (e) => {
    if (e.pointerId === pointerId) finish(false);
  };

  /** @param {KeyboardEvent} e */
  const keydown = (e) => {
    if (e.key !== ' ' && e.key !== 'Enter') return;
    e.preventDefault();
    if (e.repeat) return;
    if (mode() === 'triple') {
      tap();
      return;
    }
    if (start) return;
    keyHeld = true;
    begin();
  };

  /** @param {KeyboardEvent} e */
  const keyup = (e) => {
    if ((e.key === ' ' || e.key === 'Enter') && keyHeld) finish(false);
  };

  const cancel = () => {
    finish(false);
    if (taps) resetTaps(false);
  };
  const block = (e) => e.preventDefault();

  el.addEventListener('pointerdown', down);
  el.addEventListener('pointermove', move);
  el.addEventListener('pointerup', up);
  el.addEventListener('pointercancel', up);
  el.addEventListener('lostpointercapture', up);
  el.addEventListener('keydown', keydown);
  el.addEventListener('keyup', keyup);
  el.addEventListener('blur', cancel);
  el.addEventListener('contextmenu', block);
  el.addEventListener('click', block);
  el.addEventListener('dblclick', block);

  return () => {
    cancel();
    el.removeEventListener('pointerdown', down);
    el.removeEventListener('pointermove', move);
    el.removeEventListener('pointerup', up);
    el.removeEventListener('pointercancel', up);
    el.removeEventListener('lostpointercapture', up);
    el.removeEventListener('keydown', keydown);
    el.removeEventListener('keyup', keyup);
    el.removeEventListener('blur', cancel);
    el.removeEventListener('contextmenu', block);
    el.removeEventListener('click', block);
    el.removeEventListener('dblclick', block);
  };
}
