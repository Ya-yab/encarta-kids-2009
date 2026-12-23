// Web Audio API Synthesizer for nostalgic Encarta Kids 2009 sound effects
// Zero external audio files needed — crisp chimes, pops, flips, fanfare!

class EncartaAudio {
  constructor() {
    this.ctx = null;
    this.enabled = localStorage.getItem('encarta_sound') !== 'off';
  }

  ensure() {
    if (!this.enabled) return null;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setEnabled(val) {
    this.enabled = !!val;
    localStorage.setItem('encarta_sound', this.enabled ? 'on' : 'off');
  }

  tone(freq, dur = 0.12, type = 'sine', vol = 0.12, delay = 0) {
    const ctx = this.ensure();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(vol, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  click() {
    this.tone(660, 0.055, 'triangle', 0.08);
    this.tone(990, 0.04, 'sine', 0.05, 0.02);
  }

  hover() {
    this.tone(520, 0.035, 'sine', 0.025);
  }

  nav() {
    this.tone(440, 0.07, 'sine', 0.06);
    this.tone(554.37, 0.09, 'sine', 0.06, 0.045);
  }

  home() {
    this.tone(523.25, 0.09, 'triangle', 0.08);
    this.tone(659.25, 0.1, 'triangle', 0.08, 0.055);
    this.tone(783.99, 0.14, 'triangle', 0.08, 0.11);
  }

  correct() {
    this.tone(523.25, 0.11, 'triangle', 0.11, 0);
    this.tone(659.25, 0.11, 'triangle', 0.11, 0.07);
    this.tone(783.99, 0.13, 'triangle', 0.11, 0.14);
    this.tone(1046.5, 0.24, 'sine', 0.12, 0.21);
  }

  wrong() {
    this.tone(240, 0.14, 'sawtooth', 0.065, 0);
    this.tone(185, 0.22, 'sawtooth', 0.065, 0.11);
  }

  flip() {
    this.tone(420, 0.05, 'triangle', 0.06);
    this.tone(680, 0.05, 'sine', 0.05, 0.025);
  }

  match() {
    this.tone(784, 0.09, 'sine', 0.1, 0);
    this.tone(1046.5, 0.16, 'triangle', 0.1, 0.06);
  }

  torch() {
    // Mystical crackle + chime for MindMaze match/torch
    this.tone(330, 0.18, 'triangle', 0.09, 0);
    this.tone(493.88, 0.22, 'sine', 0.09, 0.06);
    this.tone(739.99, 0.35, 'sine', 0.1, 0.13);
    this.tone(987.77, 0.45, 'triangle', 0.08, 0.22);
  }

  doorOpen() {
    this.tone(196, 0.12, 'triangle', 0.1, 0);
    this.tone(261.63, 0.16, 'triangle', 0.08, 0.07);
    this.tone(392, 0.22, 'sine', 0.08, 0.14);
  }

  win() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    const times = [0, 0.09, 0.18, 0.27, 0.42, 0.51];
    const durs  = [0.1, 0.1, 0.1, 0.16, 0.09, 0.38];
    notes.forEach((f, i) => this.tone(f, durs[i], 'triangle', 0.12, times[i]));
  }

  eww() {
    this.tone(380, 0.15, 'sawtooth', 0.05, 0);
    this.tone(290, 0.18, 'sawtooth', 0.05, 0.1);
    this.tone(190, 0.28, 'sawtooth', 0.05, 0.2);
  }

  roar() {
    this.tone(110, 0.25, 'sawtooth', 0.07, 0);
    this.tone(85, 0.35, 'sawtooth', 0.06, 0.1);
  }

  playFreq(freq, dur = 0.6, type = 'sine') {
    this.tone(freq, dur, type, 0.11, 0);
  }

  // Optional Read Aloud (authentic Encarta Kids feature)
  speak(text, onEnd) {
    if (!('speechSynthesis' in window)) return false;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = 0.96;
    utter.pitch = 1.04;
    if (onEnd) utter.onend = onEnd;
    utter.onerror = onEnd || null;
    window.speechSynthesis.speak(utter);
    return true;
  }

  stopSpeech() {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  }
}

window.audio = new EncartaAudio();
