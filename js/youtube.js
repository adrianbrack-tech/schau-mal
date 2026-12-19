/**
 * Dünne Hülle um die YouTube IFrame Player API.
 * Der Player wird beim App-Start einmal angelegt und danach nur noch mit neuen
 * Videos geladen. So passiert loadVideoById() direkt im Tipp des Nutzers –
 * Safari und Chrome erlauben dann Ton ohne zusätzlichen Tipp im Video.
 */

export const STATE = { UNSTARTED: -1, ENDED: 0, PLAYING: 1, PAUSED: 2, BUFFERING: 3, CUED: 5 };

/** @type {Promise<any> | null} */
let apiPromise = null;

function loadApi() {
  if (apiPromise) return apiPromise;
  apiPromise = new Promise((resolve, reject) => {
    if (window.YT?.Player) return resolve(window.YT);
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prev?.();
      resolve(window.YT);
    };
    const s = document.createElement('script');
    s.src = 'https://www.youtube.com/iframe_api';
    s.async = true;
    s.onerror = () => {
      apiPromise = null;
      reject(new Error('YouTube nicht erreichbar'));
    };
    document.head.append(s);
  });
  return apiPromise;
}

/**
 * @param {HTMLElement} mount
 * @param {{ onState: (s: number) => void, onError: (code: number) => void, onReady?: () => void }} events
 */
export function createPlayer(mount, events) {
  /** @type {any} */
  let player = null;
  let ready = false;
  /** @type {(() => void) | null} */
  let pending = null;

  const init = () =>
    loadApi()
      .then((YT) => {
        if (player) return;
        player = new YT.Player(mount, {
          host: 'https://www.youtube-nocookie.com',
          width: '100%',
          height: '100%',
          playerVars: {
            autoplay: 0,
            controls: 0,
            disablekb: 1,
            fs: 0,
            rel: 0,
            iv_load_policy: 3,
            playsinline: 1,
            cc_load_policy: 0,
            modestbranding: 1,
            hl: 'de',
            origin: location.origin,
          },
          events: {
            onReady: () => {
              ready = true;
              player.getIframe()?.setAttribute('tabindex', '-1');
              events.onReady?.();
              pending?.();
              pending = null;
            },
            onStateChange: (e) => events.onState(e.data),
            onError: (e) => events.onError(e.data),
          },
        });
      })
      .catch(() => events.onError(-1));

  /** Führt fn sofort aus, wenn bereit – sonst sobald der Player steht. */
  const whenReady = (fn) => {
    if (ready) fn();
    else {
      pending = fn;
      if (!player) init();
    }
  };

  return {
    init,
    get ready() {
      return ready;
    },
    /** @param {string} id */
    load(id) {
      whenReady(() => player.loadVideoById({ videoId: id, startSeconds: 0 }));
    },
    play: () => ready && player.playVideo(),
    pause: () => ready && player.pauseVideo(),
    stop: () => {
      pending = null;
      if (ready) player.stopVideo();
    },
    seek: (t) => ready && player.seekTo(t, true),
    mute: () => ready && player.mute(),
    unmute: () => ready && player.unMute(),
    isMuted: () => (ready ? player.isMuted() : false),
    state: () => (ready ? player.getPlayerState() : STATE.UNSTARTED),
    time: () => (ready ? player.getCurrentTime() || 0 : 0),
    duration: () => (ready ? player.getDuration() || 0 : 0),
  };
}
