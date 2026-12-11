// Gets emulator sound playing on iPhone and iPad: loaded before the emulator on touch.html and console.html.
(() => {
  // Web Audio obeys the ringer switch unless the page says it plays media, which Safari 17 and later allow.
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch {}

  // Remembers every audio context the emulator makes, whichever library made it.
  const contexts = new Set();
  for (const name of ['AudioContext', 'webkitAudioContext']) {
    const Original = window[name];
    if (typeof Original !== 'function') continue;
    const Tracked = class extends Original {
      constructor(...args) { super(...args); contexts.add(this); }
    };
    window[name] = Tracked;
  }

  // Safari starts sound only inside a touch that ends, a click or a key press, so each of those resumes every context and plays a silent sample.
  function unlock() {
    for (const ctx of contexts) {
      try {
        if (ctx.state !== 'running') ctx.resume();
        const source = ctx.createBufferSource();
        source.buffer = ctx.createBuffer(1, 1, 22050);
        source.connect(ctx.destination);
        source.start(0);
      } catch {}
    }
  }
  for (const type of ['touchend', 'pointerup', 'click', 'keydown']) window.addEventListener(type, unlock, { capture: true, passive: true });
  // Leaving the app (say, for an archive.org page) suspends the sound; coming back tries to resume it straight away.
  document.addEventListener('visibilitychange', () => { if (!document.hidden) unlock(); });
  window.addEventListener('pageshow', unlock);
  window.addEventListener('focus', unlock);
  window.unlockAudio = unlock;
  window.audioContexts = contexts;
})();
