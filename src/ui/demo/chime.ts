let ctx: AudioContext | null = null;

/** Two soft notes, like a bell on a beach bar counter. Synthesised, so no audio file ships. */
export const playChime = (): void => {
  try {
    ctx ??= new AudioContext();
    const audio = ctx;
    const now = audio.currentTime;
    [880, 1318.5].forEach((freq, i) => {
      const osc = audio.createOscillator();
      const gain = audio.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const t = now + i * 0.12;
      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(0.12, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
      osc.connect(gain).connect(audio.destination);
      osc.start(t);
      osc.stop(t + 1);
    });
  } catch {
    // Audio is a nicety; a blocked AudioContext must never break the queue.
  }
};
