/**
 * Gedrückt-halten-Schaltflächen: eine Aktion löst erst aus, wenn der Knopf
 * die eingestellte Zeit lang ununterbrochen gehalten wird. Ein kurzes Tippen
 * (wie es Kleinkinder tun) zeigt nur einen Hinweis.
 *
 * Funktioniert mit Finger, Maus, Stift und Tastatur (Leertaste/Enter halten).
 */

const MOVE_TOLERANCE = 36; // px, so viel darf der Finger wandern

/**
 * @param {HTMLElement} el
 * @param {{
 *   seconds: () => number,
 *   onConfirm: () => void,
 *   onProgress?: (fraction: number, secondsLeft: number) => void,
 *   onTap?: () => void,
 *   onEnd?: (confirmed: boolean) => void,
 * }} opts
 * @returns {() => void} entfernt alle Listener
 */
export function holdable(el, { seconds, onConfirm, onProgress, onTap, onEnd }) {
  let start = 0;
  let frame = 0;
  let pointerId = /** @type {number | null} */ (null);
  let origin = { x: 0, y: 0 };
  let keyHeld = false;

  const ms = () => Math.max(500, seconds() * 1000);

  const render = (p) => el.style.setProperty('--p', p.toFixed(4));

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
    el.classList.add('is-holding');
    el.setAttribute('aria-pressed', 'true');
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
    el.classList.remove('is-holding');
    el.removeAttribute('aria-pressed');
    render(0);
    onEnd?.(confirmed);
    if (confirmed) {
      navigator.vibrate?.(40);
      el.classList.add('is-done');
      setTimeout(() => el.classList.remove('is-done'), 400);
      onConfirm();
    } else if (shortTap) {
      el.classList.remove('is-nudge');
      void el.offsetWidth; // Animation neu starten
      el.classList.add('is-nudge');
      onTap?.();
    }
  };

  /** @param {PointerEvent} e */
  const down = (e) => {
    if (start || (e.pointerType === 'mouse' && e.button !== 0)) return;
    e.preventDefault();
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
    if (e.repeat || start) return;
    keyHeld = true;
    begin();
  };

  /** @param {KeyboardEvent} e */
  const keyup = (e) => {
    if ((e.key === ' ' || e.key === 'Enter') && keyHeld) finish(false);
  };

  const cancel = () => finish(false);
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
  };
}
