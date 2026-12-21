import { HOLD_CHOICES } from './data.js';
import { store, parseYouTubeId, thumb, matchCatalog } from './store.js';
import { loadEmoji, suggestIcons, bestIcon } from './icons.js';
import { holdable } from './hold.js';
import { createPlayer, STATE } from './youtube.js';
import { ART, ICONS, artFor, emojiArt } from './art.js';

{
  const $ = (sel, root = document) => /** @type {HTMLElement} */ (root.querySelector(sel));
  const $$ = (sel, root = document) => /** @type {HTMLElement[]} */ ([...root.querySelectorAll(sel)]);
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const catById = (id) => store.category(id) ?? store.categories()[0];
  const countText = (n) => (n === 1 ? '1 Video' : `${n} Videos`);
  const holdSeconds = () => store.settings.holdSeconds;
  const unlockMode = () => store.settings.unlock;
  const triple = () => unlockMode() === 'triple';
  /** Wie man einen gesicherten Knopf auslöst – lang und kurz formuliert. */
  const howTo = () => (triple() ? 'dreimal schnell tippen' : `${holdSeconds()} Sekunden gedrückt halten`);
  const howToShort = () => (triple() ? '3× tippen' : `${holdSeconds()} Sek. halten`);
  const fmt = (t) => {
    const s = Math.max(0, Math.floor(t));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = String(s % 60).padStart(2, '0');
    return h ? `${h}:${String(m).padStart(2, '0')}:${sec}` : `${m}:${sec}`;
  };

  /* ---------- Symbole in die statischen Knöpfe setzen ---------- */
  $$('[data-icon]').forEach((el) => el.insertAdjacentHTML('afterbegin', ICONS[el.dataset.icon] ?? ''));
  $$('.hold').forEach((el) => el.insertAdjacentHTML('beforeend', '<span class="ring" aria-hidden="true"></span>'));

  /** Bildschirmleser-Text: Name des Knopfs plus wie man ihn auslöst. */
  function setLabel(btn, text) {
    btn.dataset.label = text;
    btn.setAttribute('aria-label', `${text} – ${howTo()}`);
  }
  function syncLabels() {
    $$('.hold[data-label]').forEach((b) => setLabel(b, b.dataset.label));
    $('#parentHint').textContent = howTo();
  }

  /* ---------- Toast ---------- */
  const toastEl = $('#toast');
  let toastTimer = 0;
  /** @param {string} text @param {{ label: string, run: () => void }} [action] */
  function toast(text, action) {
    clearTimeout(toastTimer);
    toastEl.innerHTML = `<span>${esc(text)}</span>${action ? `<button type="button">${esc(action.label)}</button>` : ''}`;
    if (action) {
      toastEl.querySelector('button').addEventListener('click', () => {
        action.run();
        toastEl.hidePopover?.();
      });
    }
    // Als Popover liegt der Toast in der obersten Ebene. Ist der Eltern-Dialog offen,
    // muss er darin hängen – sonst wäre er wie alles außerhalb des Dialogs nicht bedienbar.
    const dialog = /** @type {HTMLDialogElement} */ (document.getElementById('settings'));
    const host = dialog.open ? dialog : document.body;
    try {
      if (toastEl.matches(':popover-open')) toastEl.hidePopover();
      if (toastEl.parentElement !== host) host.append(toastEl);
      toastEl.showPopover();
    } catch {
      /* Browser ohne Popover-API */
    }
    toastTimer = setTimeout(() => toastEl.hidePopover?.(), action ? 6000 : 3200);
  }

  /* ---------- Startseite: Kategorien und Videos ---------- */
  const catsEl = $('#cats');
  const gridEl = $('#grid');
  let currentCat = store.lastCategory;

  function renderCats() {
    currentCat = catById(currentCat).id;
    catsEl.innerHTML = store.categories().map(
      (c) => `
      <button class="cat" role="tab" id="tab-${c.id}" data-cat="${c.id}" aria-controls="panel"
        aria-selected="${c.id === currentCat}" tabindex="${c.id === currentCat ? 0 : -1}"
        style="--c:${c.color};--on:${c.ink}">
        <span class="cat-art">${artFor(c)}</span>
        <span class="cat-name">${esc(c.name)}</span>
      </button>`,
    ).join('');
  }

  function renderGrid() {
    const cat = catById(currentCat);
    const list = store.videos(cat.id);
    const panel = $('#panel');
    panel.style.setProperty('--c', cat.color);
    panel.style.setProperty('--on', cat.ink);
    panel.setAttribute('aria-labelledby', `tab-${cat.id}`);
    $('#catTitle').textContent = cat.name;
    $('#catCount').textContent = countText(list.length);
    $('#catArt').innerHTML = artFor(cat);
    gridEl.innerHTML = list.length
      ? list
          .map(
            (v, i) => `
        <li>
          <button class="card" type="button" data-index="${i}" aria-label="${esc(v.title)} abspielen">
            <span class="thumb">
              <img src="${thumb(v.id)}" alt="" loading="${i < 4 ? 'eager' : 'lazy'}" decoding="async" draggable="false" referrerpolicy="no-referrer">
              <span class="play" aria-hidden="true">${ICONS.play}</span>
            </span>
            <span class="card-title">${esc(v.title)}</span>
          </button>
        </li>`,
          )
          .join('')
      : `<li class="empty"><p>Hier sind gerade keine Videos.</p><p>Im Eltern-Bereich kannst du welche hinzufügen.</p></li>`;
  }

  /** @param {string} id @param {boolean} [focus] */
  function selectCat(id, focus = false) {
    currentCat = id;
    store.setLastCategory(id);
    $$('.cat', catsEl).forEach((b) => {
      const on = b.dataset.cat === id;
      b.setAttribute('aria-selected', String(on));
      b.tabIndex = on ? 0 : -1;
      if (on) {
        if (focus) b.focus();
        b.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      }
    });
    renderGrid();
  }

  catsEl.addEventListener('click', (e) => {
    const b = /** @type {HTMLElement} */ (e.target).closest('.cat');
    if (b) selectCat(b.dataset.cat);
  });

  catsEl.addEventListener('keydown', (e) => {
    const keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    if (!(e.key in keys) && e.key !== 'Home' && e.key !== 'End') return;
    e.preventDefault();
    const list = store.categories();
    const i = list.findIndex((c) => c.id === currentCat);
    const n = list.length;
    const next = e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : (i + keys[e.key] + n) % n;
    selectCat(list[next].id, true);
  });

  gridEl.addEventListener('click', (e) => {
    const card = /** @type {HTMLElement} */ (e.target).closest('.card');
    if (card) openPlayer(currentCat, Number(card.dataset.index), card);
  });

  // Lange drücken auf Bildern öffnet kein Menü – gut für kleine Finger.
  document.addEventListener('contextmenu', (e) => {
    if (!(/** @type {HTMLElement} */ (e.target).closest('input, textarea'))) e.preventDefault();
  });

  /* ---------- Player ---------- */
  const playerEl = $('#player');
  const coverEl = $('#cover');
  const hintEl = $('#hint');
  const soundEl = $('#tapSound');
  const fillEl = $('#fill');
  const timeEl = $('#time');
  const btnPlay = $('#btnPlay');
  const btnMute = $('#btnMute');
  const btnFs = $('#btnFs');

  const session = {
    open: false,
    /** @type {(import('./data.js').Video)[]} */
    queue: [],
    index: 0,
    catId: '',
    started: false,
    autoMuted: false,
    userMuted: false,
    errors: 0,
    closingViaHistory: false,
    /** @type {HTMLElement | null} */
    returnFocus: null,
    holding: false,
  };

  let uiTimer = 0;
  let hintTimer = 0;
  let autoplayTimer = 0;
  let skipTimer = 0;
  let progressTimer = 0;
  /** @type {WakeLockSentinel | null} */
  let wakeLock = null;

  const yt = createPlayer($('#yt'), {
    onState: handleState,
    onError: handleError,
  });

  // Player sofort vorbereiten, damit der erste Tipp ein Video direkt mit Ton startet.
  yt.init();

  /** @param {'loading' | 'paused' | 'ended' | 'error' | 'offline' | null} mode @param {string} [text] */
  function setCover(mode, text = '') {
    coverEl.dataset.mode = mode ?? '';
    playerEl.dataset.cover = mode ?? '';
    coverEl.hidden = !mode;
    $('#coverText').textContent = text;
    $('#coverArt').innerHTML = mode === 'ended' ? artFor(catById(session.catId)) : '';
  }

  function current() {
    return session.queue[session.index];
  }

  const uiVisible = () => playerEl.classList.contains('ui-on');

  /** Zeigt die Knöpfe. Ohne sticky blenden sie sich nach 3,5 s wieder aus. */
  function showUI(sticky = false) {
    playerEl.classList.add('ui-on');
    clearTimeout(uiTimer);
    if (sticky || session.holding || yt.state() === STATE.PAUSED) return;
    uiTimer = setTimeout(hideUI, 3500);
  }

  function hideUI() {
    if (session.holding) return;
    clearTimeout(uiTimer);
    playerEl.classList.remove('ui-on');
  }

  /** @param {string} text @param {number} [ms] */
  let hintText = '';
  function hint(text, ms = 2600) {
    clearTimeout(hintTimer);
    if (text !== hintText || !hintEl.firstChild) {
      hintText = text;
      hintEl.innerHTML = `${ICONS.hand}<span>${esc(text)}</span>`;
    }
    hintEl.classList.add('is-on');
    if (ms) hintTimer = setTimeout(() => hintEl.classList.remove('is-on'), ms);
  }

  const holdHint = () => `Für Eltern: Knopf ${howTo()}`;
  const tapHint = (what = 'Knopf') => `Für Eltern: doppelt tippen, dann ${what} ${howToShort()}`;
  let introShown = false;

  function setPlayIcon(playing) {
    btnPlay.querySelector('.ico').outerHTML = playing ? ICONS.pause : ICONS.play;
    setLabel(btnPlay, playing ? 'Pause' : 'Abspielen');
  }

  function setMuteIcon() {
    const muted = yt.isMuted();
    btnMute.querySelector('.ico').outerHTML = muted ? ICONS.muted : ICONS.sound;
    setLabel(btnMute, muted ? 'Ton an' : 'Ton aus');
  }

  function updateProgress() {
    // Läuft vor dem Video Werbung, meldet YouTube "nicht gestartet", die Zeit läuft aber.
    // Dann geben wir das Bild frei – Werbung wird nicht verdeckt.
    if (!session.started && yt.state() === STATE.UNSTARTED && yt.time() > 0.3) {
      if (coverEl.dataset.mode === 'loading') setCover(null);
      fillEl.style.setProperty('--t', '0');
      timeEl.textContent = 'Werbung';
      return;
    }
    const d = session.started ? yt.duration() : 0;
    const t = yt.time();
    fillEl.style.setProperty('--t', d ? String(Math.min(1, t / d)) : '0');
    timeEl.textContent = d ? `${fmt(t)} / ${fmt(d)}` : '';
  }

  /** @param {number} s */
  function handleState(s) {
    if (!session.open) {
      if (s === STATE.PLAYING) yt.stop();
      return;
    }
    playerEl.dataset.state = String(s);
    if (s === STATE.PLAYING) {
      session.started = true;
      session.errors = 0;
      clearTimeout(autoplayTimer);
      setCover(null);
      setPlayIcon(true);
      if (uiVisible()) showUI();
    } else if (s === STATE.PAUSED) {
      setPlayIcon(false);
      if (session.started) setCover('paused');
      if (uiVisible()) showUI(true);
    } else if (s === STATE.ENDED) {
      setPlayIcon(false);
      onEnded();
    } else if (s === STATE.CUED || s === STATE.UNSTARTED) {
      setPlayIcon(false);
    }
    setMuteIcon();
    soundEl.hidden = !(session.autoMuted && yt.isMuted());
  }

  function onEnded() {
    const mode = store.settings.afterEnd;
    if (mode === 'repeat') {
      yt.seek(0);
      yt.play();
    } else if (mode === 'next' && session.queue.length > 1) {
      step(1);
    } else {
      setCover('ended', 'Fertig!');
    }
  }

  /** @param {number} code */
  function handleError(code) {
    if (!session.open) return;
    clearTimeout(autoplayTimer);
    if (code === -1 || !navigator.onLine) {
      setCover('offline', 'Keine Verbindung zu YouTube. Bitte Internet prüfen.');
      return;
    }
    session.errors += 1;
    const canSkip = session.queue.length > 1 && session.errors < session.queue.length;
    setCover('error', canSkip ? 'Dieses Video geht gerade nicht. Gleich kommt das nächste.' : 'Dieses Video geht gerade nicht.');
    if (canSkip) skipTimer = setTimeout(() => step(1), 2500);
  }

  /** Lädt das aktuelle Video der Warteschlange. Muss im Tipp-Ereignis laufen, damit Ton erlaubt ist. */
  function loadCurrent() {
    const v = current();
    if (!v) return;
    clearTimeout(skipTimer);
    clearTimeout(autoplayTimer);
    session.started = false;
    $('#vTitle').textContent = v.title;
    $('#coverImg').src = thumb(v.id);
    setCover('loading');
    updateProgress();
    if (!session.userMuted) yt.unmute();
    yt.load(v.id);
    // Blockiert der Browser Ton-Autoplay, starten wir stumm und bieten "Tippen für Ton" an.
    // Läuft dagegen Werbung (Zeit bewegt sich), ist nichts blockiert.
    autoplayTimer = setTimeout(() => {
      const st = yt.state();
      const adRunning = st === STATE.UNSTARTED && yt.time() > 0.3;
      if (session.open && !session.started && !adRunning && (st === STATE.UNSTARTED || st === STATE.CUED || st === STATE.PAUSED)) {
        session.autoMuted = true;
        yt.mute();
        yt.play();
        soundEl.hidden = false;
      }
    }, 2200);
  }

  /** @param {number} dir */
  function step(dir) {
    const n = session.queue.length;
    if (!n) return;
    session.index = (session.index + dir + n) % n;
    loadCurrent();
  }

  /**
   * @param {string} catId
   * @param {number} index
   * @param {HTMLElement} [from]
   */
  function openPlayer(catId, index, from) {
    session.queue = store.videos(catId);
    if (!session.queue[index]) return;
    Object.assign(session, { open: true, index, catId, errors: 0, autoMuted: false, returnFocus: from ?? null });
    playerEl.style.setProperty('--c', catById(catId).color);
    playerEl.hidden = false;
    document.body.classList.add('is-playing');
    loadCurrent();
    if (store.settings.fullscreen) enterFullscreen();
    history.pushState({ schauMal: 'player' }, '');
    keepAwake();
    progressTimer = setInterval(updateProgress, 500);
    hideUI();
    // Einmal pro App-Start ein kurzer Hinweis für Eltern; danach bleibt das Bild frei.
    if (!introShown) {
      introShown = true;
      hint(tapHint(), 3000);
    }
    requestAnimationFrame(() => playerEl.focus({ preventScroll: true }));
  }

  function closePlayer() {
    if (!session.open) return;
    session.open = false;
    [uiTimer, hintTimer, autoplayTimer, skipTimer].forEach(clearTimeout);
    clearInterval(progressTimer);
    yt.stop();
    setCover(null);
    playerEl.hidden = true;
    playerEl.classList.remove('ui-on');
    hintEl.classList.remove('is-on');
    soundEl.hidden = true;
    document.body.classList.remove('is-playing');
    exitFullscreen();
    wakeLock?.release().catch(() => {});
    wakeLock = null;
    if (history.state?.schauMal === 'player') {
      session.closingViaHistory = true;
      history.back();
    }
    session.returnFocus?.focus({ preventScroll: true });
  }

  // Zurück-Taste / Wischgeste (Android) schließt den Player nicht.
  addEventListener('popstate', () => {
    if (session.closingViaHistory) {
      session.closingViaHistory = false;
      return;
    }
    if (session.open) {
      history.pushState({ schauMal: 'player' }, '');
      hint(tapHint('✕'));
    }
  });

  /*
   * Tippen aufs Video. YouTube selbst bekommt nie einen Tipp.
   * - Einfaches Tippen: schaltet nur den Ton ein, falls der Browser stumm starten musste.
   * - Doppelt tippen: Knöpfe einblenden. Sind sie schon da, blendet ein Tipp sie aus.
   */
  const DOUBLE_TAP_MS = 350;
  const DOUBLE_TAP_PX = 60;
  let lastTap = { t: 0, x: 0, y: 0 };

  $('#shield').addEventListener('pointerdown', (e) => {
    e.preventDefault();
    if (!e.isPrimary) return; // zweiter Finger gleichzeitig zählt nicht als Doppeltipp
    if (session.autoMuted && !session.userMuted) {
      yt.unmute();
      session.autoMuted = false;
      soundEl.hidden = true;
      setTimeout(setMuteIcon, 150);
    }
    const now = e.timeStamp;
    const isDouble =
      now - lastTap.t < DOUBLE_TAP_MS && Math.hypot(e.clientX - lastTap.x, e.clientY - lastTap.y) < DOUBLE_TAP_PX;
    lastTap = isDouble ? { t: 0, x: 0, y: 0 } : { t: now, x: e.clientX, y: e.clientY };
    if (uiVisible()) hideUI();
    else if (isDouble) showUI();
  });

  // Tastatur im Player: nur die gehaltenen Knöpfe reagieren, alles andere wird verschluckt.
  addEventListener(
    'keydown',
    (e) => {
      if (!session.open) return;
      const onHold = /** @type {HTMLElement} */ (e.target).closest?.('.hold');
      if (e.key === 'Tab') {
        const items = $$('.hold', playerEl).filter((b) => !b.hidden);
        const i = items.indexOf(/** @type {HTMLElement} */ (document.activeElement));
        e.preventDefault();
        items[(i + (e.shiftKey ? -1 : 1) + items.length) % items.length]?.focus();
        showUI();
        return;
      }
      if (!onHold || (e.key !== ' ' && e.key !== 'Enter')) e.preventDefault();
    },
    true,
  );

  /* Gehaltene Knöpfe im Player */
  const actions = {
    close: closePlayer,
    play: () => {
      const st = yt.state();
      if (st === STATE.PLAYING || st === STATE.BUFFERING) yt.pause();
      else if (st === STATE.ENDED) {
        yt.seek(0);
        yt.play();
      } else {
        yt.play();
      }
    },
    prev: () => step(-1),
    next: () => step(1),
    mute: () => {
      if (yt.isMuted()) {
        yt.unmute();
        session.userMuted = false;
      } else {
        yt.mute();
        session.userMuted = true;
      }
      session.autoMuted = false;
      soundEl.hidden = true;
      setTimeout(setMuteIcon, 150);
    },
    fullscreen: () => (fsElement() ? exitFullscreen() : enterFullscreen()),
  };

  $$('.hold', playerEl).forEach((btn) => {
    holdable(btn, {
      mode: unlockMode,
      seconds: holdSeconds,
      onConfirm: () => {
        hintEl.classList.remove('is-on');
        actions[btn.dataset.action]?.();
      },
      onProgress: (p, left) => {
        session.holding = true;
        showUI(true);
        hint(p < 1 ? (triple() ? `Noch ${left}× tippen` : `Weiter halten … ${left}`) : '', 0);
      },
      onTap: () => hint(holdHint()),
      onEnd: (confirmed) => {
        session.holding = false;
        if (!confirmed) hintEl.classList.remove('is-on');
        if (session.open) showUI();
      },
    });
  });

  /* ---------- Vollbild & Bildschirm wach halten ---------- */
  const root = document.documentElement;
  const fsElement = () => document.fullscreenElement ?? /** @type {any} */ (document).webkitFullscreenElement;
  const fsSupported = Boolean(root.requestFullscreen || /** @type {any} */ (root).webkitRequestFullscreen);
  btnFs.hidden = !fsSupported;

  function enterFullscreen() {
    if (!fsSupported || fsElement()) return;
    const req = root.requestFullscreen?.bind(root) ?? /** @type {any} */ (root).webkitRequestFullscreen?.bind(root);
    Promise.resolve(req?.({ navigationUI: 'hide' }))
      .then(() => /** @type {any} */ (navigator).keyboard?.lock?.(['Escape']))
      .catch(() => {});
  }

  function exitFullscreen() {
    if (!fsElement()) return;
    /** @type {any} */ (navigator).keyboard?.unlock?.();
    (document.exitFullscreen ?? /** @type {any} */ (document).webkitExitFullscreen)?.call(document)?.catch?.(() => {});
  }

  const onFsChange = () => {
    const on = Boolean(fsElement());
    btnFs.querySelector('.ico').outerHTML = on ? ICONS.shrink : ICONS.expand;
    setLabel(btnFs, on ? 'Vollbild beenden' : 'Vollbild');
  };
  document.addEventListener('fullscreenchange', onFsChange);
  document.addEventListener('webkitfullscreenchange', onFsChange);

  async function keepAwake() {
    try {
      wakeLock = (await navigator.wakeLock?.request('screen')) ?? null;
    } catch {
      wakeLock = null;
    }
  }
  document.addEventListener('visibilitychange', () => {
    if (session.open && document.visibilityState === 'visible') keepAwake();
  });

  /* ---------- Eltern-Bereich ---------- */
  const dlg = /** @type {HTMLDialogElement} */ ($('#settings'));
  const parentBtn = $('#parentBtn');
  let manageCat = currentCat;

  holdable(parentBtn, {
    mode: unlockMode,
    seconds: holdSeconds,
    onConfirm: openSettings,
    onProgress: (p, left) => {
      parentBtn.querySelector('.label').textContent = p < 1 ? (triple() ? `Noch ${left}×` : `Halten … ${left}`) : 'Eltern';
    },
    onTap: () => toast(`Eltern-Bereich: ${howTo()}`),
    onEnd: () => {
      parentBtn.querySelector('.label').textContent = 'Eltern';
    },
  });

  function openSettings() {
    manageCat = currentCat;
    syncSettingsForm();
    renderCatManage();
    renderManage();
    resetNewCatForm();
    $('#addMsg').textContent = '';
    dlg.showModal();
    // Emoji-Liste erst jetzt laden; danach Vorschläge und alte Fernseher-Bilder aktualisieren.
    loadEmoji().then(() => {
      if (!dlg.open) return;
      for (const c of store.categories()) {
        if (c.custom && c.art === 'tv' && bestIcon(c.name) !== 'tv') store.setCategoryArt(c.id, bestIcon(c.name));
      }
      renderCatManage();
      syncNewCatHint();
    });
  }

  function syncSettingsForm() {
    const s = store.settings;
    $$('input[name="unlock"]', dlg).forEach(
      (r) =>
        ((/** @type {HTMLInputElement} */ (r)).checked =
          r.value === 'triple' ? s.unlock === 'triple' : s.unlock === 'hold' && Number(r.value) === s.holdSeconds),
    );
    $$('input[name="afterEnd"]', dlg).forEach((r) => ((/** @type {HTMLInputElement} */ (r)).checked = r.value === s.afterEnd));
    /** @type {HTMLInputElement} */ ($('#optFs')).checked = s.fullscreen;
    $('#holdNote').textContent = `Im Video erscheinen die Knöpfe erst nach doppeltem Tippen. Dann einen Knopf ${
      s.unlock === 'triple' ? 'dreimal schnell antippen' : `${s.holdSeconds} Sekunden gedrückt halten`
    }. Das gilt auch für den Eltern-Knopf.`;
  }

  $('#holdChoices').innerHTML = [
    '<label><input type="radio" name="unlock" value="triple" id="unlock-triple"><span>3× tippen</span></label>',
    ...HOLD_CHOICES.map(
      (n) => `<label><input type="radio" name="unlock" value="${n}" id="hold-${n}"><span>${n} Sek. halten</span></label>`,
    ),
  ].join('');

  dlg.addEventListener('change', (e) => {
    const t = /** @type {HTMLInputElement} */ (e.target);
    if (t.name === 'unlock') {
      store.setSettings(t.value === 'triple' ? { unlock: 'triple' } : { unlock: 'hold', holdSeconds: Number(t.value) });
    }
    if (t.name === 'afterEnd') store.setSettings({ afterEnd: /** @type {any} */ (t.value) });
    if (t.id === 'optFs') store.setSettings({ fullscreen: t.checked });
    syncSettingsForm();
  });

  /* Kategorien: sichtbare verwalten, fertige hinzufügen, eigene anlegen */
  const catListEl = $('#catList');
  const offersEl = $('#catOffers');
  const newCatForm = /** @type {HTMLFormElement} */ ($('#newCatForm'));
  const newCatName = /** @type {HTMLInputElement} */ ($('#newCatName'));
  const newCatMsg = $('#newCatMsg');
  const newCatBtnLabel = $('#newCatBtn .label');
  const artChoicesEl = $('#artChoices');
  let artTouched = false;

  /** @param {string} art @param {string} html */
  const artChoice = (art, html) =>
    `<label class="art-choice"><input type="radio" name="newArt" value="${esc(art)}"><span>${html}</span></label>`;
  const illustrations = Object.keys(ART)
    .map((key) => artChoice(key, ART[key]()))
    .join('');

  const selectedArt = () =>
    /** @type {HTMLInputElement | null} */ (artChoicesEl.querySelector('input[name="newArt"]:checked'))?.value ?? 'tv';

  /** Bildauswahl: passende Emojis zum Namen zuerst, dann alle Illustrationen. @param {string} name */
  function renderArtChoices(name) {
    const checked = selectedArt();
    const emoji = suggestIcons(name, 8).filter((a) => a.startsWith('emoji:'));
    // Ein selbst gewähltes Emoji bleibt stehen, ein automatisch gewähltes wechselt mit dem Namen.
    if (artTouched && checked.startsWith('emoji:') && !emoji.includes(checked)) emoji.unshift(checked);
    artChoicesEl.innerHTML =
      emoji.map((a) => artChoice(a, emojiArt(a.slice(6), a.slice(6)))).join('') +
      (emoji.length ? '<span class="art-break" aria-hidden="true"></span>' : '') +
      illustrations;
    pickArt(checked);
  }

  function renderCatManage() {
    const cats = store.categories();
    const single = cats.length <= 1;
    catListEl.innerHTML = cats
      .map(
        (c) => `
        <li>
          <span class="cl-art" style="--c:${c.color}">${artFor(c)}</span>
          <span class="cl-name">${esc(c.name)}${c.custom ? ' <em>eigene</em>' : ''}<small>${countText(store.videos(c.id).length)}</small></span>
          <button type="button" class="icon-btn" data-remove-cat="${esc(c.id)}" aria-label="${esc(c.name)} entfernen"${
            single ? ' disabled title="Eine Kategorie muss bleiben"' : ''
          }>${ICONS.trash}</button>
        </li>`,
      )
      .join('');
    const offers = store.available();
    offersEl.innerHTML = offers.length
      ? offers
          .map(
            (c) => `
        <button type="button" class="offer" data-add-cat="${c.id}" style="--c:${c.color};--on:${c.ink}" aria-label="${esc(c.name)} mit ${countText(c.videos.length)} hinzufügen">
          <span class="plus" aria-hidden="true">${ICONS.plus}</span>
          ${artFor(c)}
          <b>${esc(c.name)}</b>
          <small>${countText(c.videos.length)}</small>
        </button>`,
          )
          .join('')
      : '<p class="note">Alle fertigen Kategorien sind schon da.</p>';
  }

  /** Nach jeder Änderung an Kategorien: beide Listen im Dialog neu zeichnen. */
  function refreshManage() {
    if (!store.category(manageCat)) manageCat = store.categories()[0].id;
    renderCatManage();
    renderManage();
    syncNewCatHint();
  }

  catListEl.addEventListener('click', (e) => {
    const b = /** @type {HTMLElement} */ (e.target).closest('[data-remove-cat]');
    if (!b) return;
    const cat = store.category(b.dataset.removeCat);
    const snap = cat && store.removeCategory(cat.id);
    if (!snap) return;
    refreshManage();
    // Mit Tastatur bedient: Fokus auf die Zeile, die nachgerückt ist.
    if (/** @type {MouseEvent} */ (e).detail === 0) {
      const btns = $$('[data-remove-cat]', catListEl);
      btns[Math.min(snap.index, btns.length - 1)]?.focus();
    }
    toast(`${cat.name} entfernt`, {
      label: 'Rückgängig',
      run: () => {
        store.restoreCategory(snap);
        refreshManage();
      },
    });
  });

  offersEl.addEventListener('click', (e) => {
    const b = /** @type {HTMLElement} */ (e.target).closest('[data-add-cat]');
    if (!b || !store.addCategory(b.dataset.addCat)) return;
    const cat = store.category(b.dataset.addCat);
    refreshManage();
    toast(`${cat.name} hinzugefügt`);
  });

  /** @param {string} art */
  function pickArt(art) {
    const radios = /** @type {HTMLInputElement[]} */ ($$('input[name="newArt"]', artChoicesEl));
    const radio = radios.find((r) => r.value === art) ?? radios.find((r) => r.value === 'tv');
    if (radio) radio.checked = true;
  }

  /** Passt der Name zu einer fertigen Kategorie? Dann gleich die mit Videos anbieten. */
  function syncNewCatHint() {
    const name = newCatName.value.trim();
    const match = name ? matchCatalog(name) : undefined;
    const offer = match && !store.category(match.id) ? match : undefined;
    renderArtChoices(name);
    if (!artTouched) pickArt(name ? bestIcon(name) : 'tv');
    newCatBtnLabel.textContent = offer ? `${offer.name} hinzufügen` : 'Anlegen';
    newCatMsg.dataset.tone = '';
    if (offer) newCatMsg.textContent = `Dafür gibt es fertige Videos: ${offer.name} mit ${countText(offer.videos.length)}.`;
    else if (match) newCatMsg.textContent = `${match.name} ist schon da. Anlegen erstellt eine zusätzliche, leere Kategorie.`;
    else newCatMsg.textContent = name ? 'Neue Kategorie ohne Videos. Die fügst du danach unten per YouTube-Link hinzu.' : '';
  }

  function resetNewCatForm() {
    newCatForm.reset();
    pickArt('tv');
    artTouched = false;
    syncNewCatHint();
  }

  newCatName.addEventListener('input', syncNewCatHint);
  artChoicesEl.addEventListener('change', () => (artTouched = true));

  newCatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = newCatName.value.trim();
    if (!name) return;
    const match = matchCatalog(name);
    if (match && store.addCategory(match.id)) {
      resetNewCatForm();
      refreshManage();
      newCatMsg.textContent = `${match.name} mit ${countText(match.videos.length)} hinzugefügt.`;
      newCatMsg.dataset.tone = 'good';
      return;
    }
    const id = store.createCategory(name, selectedArt());
    if (!id) return;
    resetNewCatForm();
    manageCat = id;
    refreshManage();
    newCatMsg.textContent = `${name} angelegt. Füge jetzt unten Videos hinzu.`;
    newCatMsg.dataset.tone = 'good';
    const addMsg = $('#addMsg');
    addMsg.textContent = `${name} ist angelegt. Hier YouTube-Links einfügen.`;
    addMsg.dataset.tone = 'good';
    $('#addUrl').focus();
  });

  function renderManage() {
    $('#manageCats').innerHTML = store.categories().map(
      (c) => `<button type="button" class="chip" data-cat="${c.id}" aria-pressed="${c.id === manageCat}" style="--c:${c.color};--on:${c.ink}">${esc(c.name)}</button>`,
    ).join('');
    const list = store.videos(manageCat);
    $('#manageList').innerHTML = list.length
      ? list
          .map(
            (v) => `
        <li>
          <img src="${thumb(v.id)}" alt="" loading="lazy" referrerpolicy="no-referrer">
          <span class="m-title">${esc(v.title)}${v.custom ? ' <em>eigenes</em>' : ''}</span>
          <button type="button" class="icon-btn" data-remove="${esc(v.id)}" aria-label="${esc(v.title)} entfernen">${ICONS.trash}</button>
        </li>`,
          )
          .join('')
      : '<li class="m-empty">Keine Videos in dieser Kategorie.</li>';
    $('#addCatName').textContent = catById(manageCat).name;
  }

  $('#manageCats').addEventListener('click', (e) => {
    const b = /** @type {HTMLElement} */ (e.target).closest('[data-cat]');
    if (!b) return;
    manageCat = b.dataset.cat;
    renderManage();
  });

  $('#manageList').addEventListener('click', (e) => {
    const b = /** @type {HTMLElement} */ (e.target).closest('[data-remove]');
    if (!b) return;
    const id = b.dataset.remove;
    const cat = manageCat;
    const video = store.videos(cat).find((v) => v.id === id);
    store.remove(cat, id);
    renderCatManage();
    renderManage();
    if (video) {
      toast('Video entfernt', {
        label: 'Rückgängig',
        run: () => {
          store.add(cat, { id: video.id, title: video.title });
          renderCatManage();
          renderManage();
        },
      });
    }
  });

  $('#addForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const form = /** @type {HTMLFormElement} */ (e.currentTarget);
    const urlIn = /** @type {HTMLInputElement} */ ($('#addUrl'));
    const nameIn = /** @type {HTMLInputElement} */ ($('#addName'));
    const msg = $('#addMsg');
    const id = parseYouTubeId(urlIn.value);
    if (!id) {
      msg.textContent = 'Das sieht nicht nach einem YouTube-Link aus.';
      msg.dataset.tone = 'bad';
      return;
    }
    const btn = /** @type {HTMLButtonElement} */ (form.querySelector('button[type="submit"]'));
    btn.disabled = true;
    msg.textContent = 'Video wird geprüft …';
    msg.dataset.tone = '';
    let title = nameIn.value.trim();
    try {
      const res = await fetch(
        `https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(`https://www.youtube.com/watch?v=${id}`)}`,
        { signal: AbortSignal.timeout(6000) },
      );
      if (res.status === 401 || res.status === 403) {
        msg.textContent = 'Dieses Video darf nicht in anderen Apps gezeigt werden. Bitte ein anderes wählen.';
        msg.dataset.tone = 'bad';
        return;
      }
      if (res.status === 404 || res.status === 400) {
        msg.textContent = 'Dieses Video gibt es nicht (mehr).';
        msg.dataset.tone = 'bad';
        return;
      }
      // „Titel | Sendung | Sender“ → nur der Titel
      if (res.ok && !title) title = String((await res.json()).title ?? '').split(/\s+\|\s+/)[0].trim().slice(0, 120);
    } catch {
      /* offline oder blockiert: trotzdem hinzufügen, der Player prüft beim Abspielen */
    } finally {
      btn.disabled = false;
    }
    const added = store.add(manageCat, { id, title: title || 'Eigenes Video' });
    msg.textContent = added ? `Hinzugefügt: ${title || 'Eigenes Video'}` : 'Dieses Video ist schon in der Liste.';
    msg.dataset.tone = added ? 'good' : '';
    if (added) form.reset();
    renderCatManage();
    renderManage();
  });

  const resetBtn = $('#resetBtn');
  const resetLabel = resetBtn.textContent;
  let resetArmed = 0;
  resetBtn.addEventListener('click', () => {
    if (!resetArmed) {
      resetBtn.textContent = 'Wirklich zurücksetzen? Nochmal tippen';
      resetBtn.classList.add('is-armed');
      resetArmed = setTimeout(() => {
        resetArmed = 0;
        resetBtn.textContent = resetLabel;
        resetBtn.classList.remove('is-armed');
      }, 4000);
      return;
    }
    clearTimeout(resetArmed);
    resetArmed = 0;
    store.resetVideos();
    resetBtn.textContent = resetLabel;
    resetBtn.classList.remove('is-armed');
    refreshManage();
    toast('Kategorien und Videos zurückgesetzt');
  });

  $('#settingsDone').addEventListener('click', () => dlg.close());
  dlg.addEventListener('close', () => {
    if (toastEl.parentElement === dlg) {
      toastEl.hidePopover?.();
      document.body.append(toastEl);
    }
    renderCats();
    selectCat(currentCat);
  });
  // Tipp auf den abgedunkelten Hintergrund schließt den Dialog – aber nur, wenn er dort
  // auch begonnen hat (nicht der Nachklick vom Eltern-Knopf, der den Dialog geöffnet hat).
  let downOnBackdrop = false;
  dlg.addEventListener('pointerdown', (e) => (downOnBackdrop = e.target === dlg));
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg && downOnBackdrop) dlg.close();
    downOnBackdrop = false;
  });

  /* ---------- Offline-Hinweis ---------- */
  const offlineEl = $('#offline');
  const syncOnline = () => (offlineEl.hidden = navigator.onLine);
  addEventListener('online', syncOnline);
  addEventListener('offline', syncOnline);
  syncOnline();

  /* ---------- Start ---------- */
  syncLabels();
  renderCats();
  renderGrid();
  syncSettingsForm();
  store.subscribe(() => {
    syncLabels();
  });

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }
}
