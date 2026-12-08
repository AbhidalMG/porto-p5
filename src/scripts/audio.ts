// Mesin audio P5: SFX sintetis instan (hover, select, back, stamp, transition) + groove Acid-Jazz prosedural
// Jika file /audio/bgm.mp3 tersedia di folder public/audio/, pemutar akan memakainya.

import profile from '../data/profile.json';

const MUTE_KEY = 'p5-muted';
const BGM_KEY = 'p5-bgm-on';

class P5Audio {
  private ctx: AudioContext | null = null;
  private muted = false;
  private bgmPlaying = false;
  private bgmTimer: number | null = null;
  private step = 0;
  private customAudio: HTMLAudioElement | null = null;
  private sfxCache: Record<string, HTMLAudioElement | false> = {};

  private playFileSfx(name: string, volume = 0.07): boolean {
    const cached = this.sfxCache[name];
    if (cached === false) return false;
    if (cached) {
      cached.currentTime = 0;
      cached.volume = volume;
      cached.play().catch(() => {});
      return true;
    }
    const audio = new Audio(`/assets/p5/sfx/${name}.mp3`);
    audio.volume = volume;
    audio.addEventListener('error', () => {
      this.sfxCache[name] = false;
    });
    this.sfxCache[name] = audio;
    audio.play().catch(() => {});
    return false; // Pertama kali tetap jalankan fallback synth agar instan
  }

  constructor() {
    if (typeof window !== 'undefined') {
      this.muted = localStorage.getItem(MUTE_KEY) === '1';
    }
  }

  private ensure(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AC = window.AudioContext || (window as any).webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  isMuted() {
    return this.muted;
  }

  isBgmPlaying() {
    return this.bgmPlaying;
  }

  setMuted(val: boolean) {
    this.muted = val;
    localStorage.setItem(MUTE_KEY, val ? '1' : '0');
    if (this.customAudio) {
      this.customAudio.muted = val;
    }
    if (val && this.bgmPlaying) {
      this.stopBgm(false);
    }
    window.dispatchEvent(new CustomEvent('p5-audio-change'));
  }

  toggleMute() {
    this.setMuted(!this.muted);
    if (!this.muted) this.playSelect();
  }

  // sfx-hover: Bunyi tick/scratch pendek pada mouseenter elemen interaktif
  playHover() {
    if (this.muted) return;
    if (this.playFileSfx('hover', 0.45)) return;
    const ctx = this.ensure();
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1420, now);
    osc.frequency.exponentialRampToValueAtTime(540, now + 0.04);

    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);

    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.05);

    this.noiseBurst(ctx, now, 0.025, 4200, 0.035);
  }

  // sfx-select: Bunyi slash/thud bertenaga saat klik menu atau proyek
  playSelect() {
    if (this.muted) return;
    if (this.playFileSfx('confirm', 0.6)) return;
    const ctx = this.ensure();
    if (!ctx) return;
    const now = ctx.currentTime;

    [660, 1320].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sawtooth';
      const t = now + idx * 0.03;
      osc.frequency.setValueAtTime(freq, t);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.48, t + 0.065);
      g.gain.setValueAtTime(0.12, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
      osc.connect(g).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.085);
    });

    this.noiseBurst(ctx, now, 0.07, 2600, 0.09);
  }

  // Alias kompatibilitas
  playConfirm() {
    this.playSelect();
  }

  // sfx-back: Bunyi whoosh menurun saat menekan ESC atau tombol BACK
  playBack() {
    if (this.muted) return;
    if (this.playFileSfx('cancel', 0.55)) return;
    const ctx = this.ensure();
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(780, now);
    osc.frequency.exponentialRampToValueAtTime(180, now + 0.16);
    g.gain.setValueAtTime(0.14, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
    osc.connect(g).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.18);

    this.noiseBurst(ctx, now, 0.14, 1100, 0.08);
  }

  // sfx-stamp: Bunyi ledakan/stempel berat saat mengirim Calling Card
  playStamp() {
    if (this.muted) return;
    if (this.playFileSfx('calling-card', 0.7)) return;
    const ctx = this.ensure();
    if (!ctx) return;
    const now = ctx.currentTime;

    // Sub-bass impact
    const sub = ctx.createOscillator();
    const sg = ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(160, now);
    sub.frequency.exponentialRampToValueAtTime(36, now + 0.35);
    sg.gain.setValueAtTime(0.32, now);
    sg.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
    sub.connect(sg).connect(ctx.destination);
    sub.start(now);
    sub.stop(now + 0.4);

    // Metallic crunch
    const crunch = ctx.createOscillator();
    const cg = ctx.createGain();
    crunch.type = 'sawtooth';
    crunch.frequency.setValueAtTime(420, now);
    crunch.frequency.exponentialRampToValueAtTime(85, now + 0.18);
    cg.gain.setValueAtTime(0.16, now);
    cg.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
    crunch.connect(cg).connect(ctx.destination);
    crunch.start(now);
    crunch.stop(now + 0.22);

    this.noiseBurst(ctx, now, 0.28, 1600, 0.24);
  }

  // Sabetan diagonal saat transisi halaman
  playTransition() {
    if (this.muted) return;
    const ctx = this.ensure();
    if (!ctx) return;
    const now = ctx.currentTime;

    this.noiseBurst(ctx, now, 0.22, 1400, 0.16);

    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(240, now + 0.06);
    osc.frequency.exponentialRampToValueAtTime(65, now + 0.28);
    g.gain.setValueAtTime(0.18, now + 0.06);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
    osc.connect(g).connect(ctx.destination);
    osc.start(now + 0.06);
    osc.stop(now + 0.31);
  }

  private noiseBurst(ctx: AudioContext, start: number, dur: number, cutoff: number, vol: number) {
    const len = Math.floor(ctx.sampleRate * dur);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 1.8);
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(cutoff, start);
    filter.Q.value = 1.4;

    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, start);
    g.gain.exponentialRampToValueAtTime(0.001, start + dur);

    src.connect(filter).connect(g).connect(ctx.destination);
    src.start(start);
  }

  private getCustomBgmUrl(): string {
    return (profile as { customBgm?: string }).customBgm?.trim() || '';
  }

  async toggleBgm() {
    if (this.bgmPlaying) {
      this.stopBgm(true);
    } else {
      if (this.muted) this.setMuted(false);
      await this.startBgm();
    }
  }

  async startBgm() {
    if (this.bgmPlaying || this.muted) return;
    this.bgmPlaying = true;
    localStorage.setItem(BGM_KEY, '1');
    window.dispatchEvent(new CustomEvent('p5-audio-change'));

    const customUrl = this.getCustomBgmUrl();
    if (customUrl) {
      if (!this.customAudio) {
        this.customAudio = new Audio(customUrl);
        this.customAudio.loop = true;
        this.customAudio.volume = 0.35;
      }
      this.customAudio.muted = this.muted;
      await this.customAudio.play().catch(() => {
        this.bgmPlaying = false;
      });
      window.dispatchEvent(new CustomEvent('p5-audio-change'));
      return;
    }

    const ctx = this.ensure();
    if (!ctx) return;

    const bpm = 108;
    const stepMs = (60 / bpm / 4) * 1000;
    const bassNotes: (number | null)[] = [
      73.42, null, 73.42, 87.31, null, 110.0, 98.0, null,
      98.0, null, 98.0, 110.0, 130.81, null, 110.0, 82.41,
    ];
    const chords: Record<number, number[]> = {
      0: [293.66, 349.23, 440.0, 523.25],
      6: [293.66, 392.0, 493.88, 587.33],
      10: [261.63, 329.63, 392.0, 493.88],
      14: [220.0, 293.66, 392.0, 440.0],
    };

    const tick = () => {
      if (!this.bgmPlaying || this.muted || !this.ctx) return;
      const t = this.ctx.currentTime;
      const s = this.step % 16;

      if (s === 0 || s === 6 || s === 8) this.kick(this.ctx, t);
      if (s === 4 || s === 12) this.noiseBurst(this.ctx, t, 0.08, 1900, 0.045);
      if (s % 2 === 0 || s === 7 || s === 15) {
        this.noiseBurst(this.ctx, t, 0.03, 7200, s % 2 === 0 ? 0.025 : 0.014);
      }
      const b = bassNotes[s];
      if (b) this.bass(this.ctx, t, b, 0.16);
      if (chords[s]) this.rhodes(this.ctx, t, chords[s], 0.38);

      this.step++;
    };

    tick();
    this.bgmTimer = window.setInterval(tick, stepMs);
  }

  stopBgm(persist = true) {
    this.bgmPlaying = false;
    if (persist) localStorage.setItem(BGM_KEY, '0');
    if (this.bgmTimer !== null) {
      clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
    if (this.customAudio) {
      this.customAudio.pause();
    }
    window.dispatchEvent(new CustomEvent('p5-audio-change'));
  }

  private kick(ctx: AudioContext, t: number) {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(125, t);
    osc.frequency.exponentialRampToValueAtTime(44, t + 0.11);
    g.gain.setValueAtTime(0.14, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.13);
    osc.connect(g).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.14);
  }

  private bass(ctx: AudioContext, t: number, freq: number, dur: number) {
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const g = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, t);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(620, t);
    filter.frequency.exponentialRampToValueAtTime(210, t + dur);

    g.gain.setValueAtTime(0.085, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);

    osc.connect(filter).connect(g).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  private rhodes(ctx: AudioContext, t: number, freqs: number[], dur: number) {
    freqs.forEach((f) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0.022, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      osc.connect(g).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + dur + 0.02);
    });
  }
}

export const p5Audio = new P5Audio();

let bound = false;
export function bindInteractiveSounds() {
  if (bound || typeof document === 'undefined') return;
  bound = true;

  let lastHover: Element | null = null;

  document.addEventListener(
    'pointerover',
    (e) => {
      const target = (e.target as Element | null)?.closest('a, button, [data-sfx], .pent-vertex, .mementos-row');
      if (target && target !== lastHover) {
        lastHover = target;
        p5Audio.playHover();
      } else if (!target) {
        lastHover = null;
      }
    },
    { passive: true }
  );

  document.addEventListener('click', (e) => {
    const target = (e.target as Element | null)?.closest('a, button, [data-sfx], .pent-vertex, .mementos-row');
    if (!target || target.hasAttribute('data-no-confirm')) return;
    p5Audio.playSelect();
  });
}
