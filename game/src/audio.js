// Sound, made on the spot with WebAudio — no audio files, no network.
// A little anvil ring on a good fuse, a dull buzz on a fizzle, a click on a pick.
export function createAudio() {
  let context = null;
  let muted = false;

  function ensure() {
    if (context === null) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return null;
      context = new AudioContext();
    }
    if (context.state === 'suspended') context.resume().catch(() => {});
    return context;
  }

  function tone(frequency, startAt, length, type, volume) {
    const ctx = ensure();
    if (ctx === null || muted) return;
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = type;
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0, ctx.currentTime + startAt);
    gain.gain.linearRampToValueAtTime(volume, ctx.currentTime + startAt + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + startAt + length);
    oscillator.connect(gain);
    gain.connect(ctx.destination);
    oscillator.start(ctx.currentTime + startAt);
    oscillator.stop(ctx.currentTime + startAt + length + 0.05);
  }

  return {
    isMuted() {
      return muted;
    },
    toggleMute() {
      muted = !muted;
      return muted;
    },
    /** A short metallic click when a fragment is picked. */
    click() {
      tone(1240, 0, 0.06, 'triangle', 0.12);
    },
    /** A rising ring: the forge pays out. Longer words ring higher. */
    forge(wordLength) {
      const base = 520 + Math.min(wordLength, 12) * 24;
      tone(base, 0, 0.12, 'triangle', 0.2);
      tone(base * 1.25, 0.07, 0.14, 'triangle', 0.18);
      tone(base * 1.5, 0.14, 0.22, 'sine', 0.2);
    },
    /** A low buzz: the pair fizzled. */
    fizzle() {
      tone(140, 0, 0.18, 'sawtooth', 0.1);
      tone(110, 0.08, 0.2, 'sawtooth', 0.08);
    },
    /** A bright chime when the heat rises. */
    heatUp() {
      tone(880, 0, 0.1, 'sine', 0.16);
      tone(1174, 0.09, 0.16, 'sine', 0.16);
    },
    /** The clock's last-seconds tick. */
    tick() {
      tone(980, 0, 0.05, 'square', 0.06);
    },
    /** The end-of-game gong. */
    gong() {
      tone(220, 0, 0.5, 'sine', 0.2);
      tone(330, 0.05, 0.4, 'sine', 0.12);
    },
  };
}
