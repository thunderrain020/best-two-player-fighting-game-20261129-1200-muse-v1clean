// Tiny WebAudio synth: hits, blocks, parries, KO stings. No audio files, no network.
export function makeAudio() { return { ctx: null, enabled: true, muted: false }; }
export function ensureAudio(audio) {
  if (audio.ctx || typeof AudioContext === 'undefined') return;
  try { audio.ctx = new AudioContext(); } catch { audio.ctx = null; }
}
export function blip(audio, freq, dur, type, gain) {
  if (!audio.ctx || audio.muted || !audio.enabled) return;
  try {
    const t = audio.ctx.currentTime;
    const o = audio.ctx.createOscillator(); const g = audio.ctx.createGain();
    o.type = type || 'square'; o.frequency.setValueAtTime(freq, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(30, freq * 0.4), t + dur);
    g.gain.setValueAtTime(gain || 0.12, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g); g.connect(audio.ctx.destination); o.start(t); o.stop(t + dur);
  } catch { /* audio is cosmetic */ }
}
export function sfxHit(audio) { blip(audio, 180, 0.12, 'square', 0.16); blip(audio, 90, 0.18, 'sawtooth', 0.1); }
export function sfxBlock(audio) { blip(audio, 320, 0.07, 'triangle', 0.1); }
export function sfxParry(audio) { blip(audio, 660, 0.1, 'sine', 0.14); blip(audio, 990, 0.14, 'sine', 0.1); }
export function sfxKo(audio) { blip(audio, 70, 0.5, 'sawtooth', 0.18); blip(audio, 440, 0.4, 'square', 0.08); }
export function sfxSelect(audio) { blip(audio, 520, 0.06, 'sine', 0.1); }
