/** Reads Bluetooth game controllers in the browser's standard layout (0 bottom, 1 right, 2 left, 3 top face button, 4–7 shoulders, 8 select, 9 start, 12–15 d-pad) and reports each button as it goes down or up. */
(() => {
  const real = navigator.getGamepads ? navigator.getGamepads.bind(navigator) : () => [];
  // EmulatorJS, MAME and js-dos each read controllers with layouts of their own; hiding controllers from them leaves Retro Shelf's layout the only one, with no doubled presses.
  try { navigator.getGamepads = () => []; } catch {}
  /** How far the left stick tilts before it counts as a d-pad direction. */
  const STICK = 0.5;
  /** The swap trades bottom with right and left with top, for players who want buttons by their Nintendo letters instead of their place. */
  const SWAP = { 0: 1, 1: 0, 2: 3, 3: 2 };
  let listener = null;
  let held = new Set();
  let swapped = false;
  let running = false;

  function current() {
    const now = new Set();
    let pads = [];
    try { pads = [...(real() || [])]; } catch {}
    for (const p of pads) {
      if (!p || p.connected === false) continue;
      (p.buttons || []).forEach((b, i) => { if (b && (b.pressed || b === 1)) now.add(i); });
      const [x = 0, y = 0] = p.axes || [];
      if (y < -STICK) now.add(12);
      if (y > STICK) now.add(13);
      if (x < -STICK) now.add(14);
      if (x > STICK) now.add(15);
    }
    return now;
  }
  const emit = (i, down) => { if (listener) listener(swapped && SWAP[i] !== undefined ? SWAP[i] : i, down); };
  function releaseAll() { for (const i of held) emit(i, false); held = new Set(); }
  function poll() {
    if (!document.hidden) {
      const now = current();
      for (const i of held) if (!now.has(i)) emit(i, false);
      for (const i of now) if (!held.has(i)) emit(i, true);
      held = now;
    }
    setTimeout(poll, 8);
  }
  // A hidden page stops reading, so anything held lets go rather than sticking down.
  document.addEventListener('visibilitychange', () => { if (document.hidden) releaseAll(); });

  window.RetroPad = {
    /** Starts reading; fn(index, down) gets standard-layout button numbers, already swapped when the swap is on. */
    listen(fn) { listener = fn; if (!running) { running = true; poll(); } },
    /** Turns the swap on or off, letting go of held buttons first so none sticks under its old number. */
    setSwap(on) { if (Boolean(on) === swapped) return; releaseAll(); swapped = Boolean(on); },
  };
})();
