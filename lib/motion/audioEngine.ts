"use client";

/**
 * UTOPIA 2027 — Opt-In Synthesized Web Audio Engine
 * Zero external audio samples, zero autoplay, max 8 polyphonic voices,
 * compressed & limited at -14dB so sounds always feel subtle, crisp, and tasteful.
 */

type StringProfile =
  | "plucked-tanpura-fm"
  | "crystalline-bell"
  | "warm-supersaw-pad"
  | "analog-tape-key"
  | "concert-harp";

type PadPreset =
  | "tabla-dhol-membrane"
  | "kinetic-modular-perc"
  | "euphoric-sub-chime"
  | "lofi-break-kit"
  | "timpani-celesta";

class UtopiaAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private enabled = false;
  private activeVoices = 0;
  private readonly MAX_VOICES = 8;

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (this.ctx) return this.ctx;

    const Ctx =
      window.AudioContext ||
      (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return null;

    const ctx = new Ctx();
    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.setValueAtTime(-16, ctx.currentTime);
    compressor.ratio.setValueAtTime(6, ctx.currentTime);

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.22, ctx.currentTime);

    master.connect(compressor);
    compressor.connect(ctx.destination);

    this.ctx = ctx;
    this.masterGain = master;
    return ctx;
  }

  async enable(): Promise<boolean> {
    const ctx = this.ensureContext();
    if (!ctx) return false;
    if (ctx.state === "suspended") {
      try {
        await ctx.resume();
      } catch {
        return false;
      }
    }
    this.enabled = true;
    return true;
  }

  disable() {
    this.enabled = false;
  }

  isEnabled() {
    return this.enabled;
  }

  /** Subtle acoustic pulse for Taal Clock Sam/Vibhag ticks when user opted into sound */
  triggerBeatTick(isSam: boolean, isAccent: boolean) {
    if (!this.enabled || (!isSam && !isAccent)) return;
    if (this.activeVoices >= this.MAX_VOICES) return;
    const ctx = this.ctx;
    const dest = this.masterGain;
    if (!ctx || !dest || ctx.state !== "running") return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = isSam ? "triangle" : "sine";
    const startFreq = isSam ? 240 : 420;
    const endFreq = isSam ? 115 : 280;
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + 0.08);

    const peak = isSam ? 0.14 : 0.07;
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.11);

    osc.connect(gain);
    gain.connect(dest);

    this.activeVoices++;
    osc.onended = () => {
      this.activeVoices = Math.max(0, this.activeVoices - 1);
    };
    osc.start(now);
    osc.stop(now + 0.13);
  }

  /** Theme-reskinned plucked / sustained string synthesis */
  triggerString(freqHz: number, profile: StringProfile = "plucked-tanpura-fm") {
    if (!this.enabled || this.activeVoices >= this.MAX_VOICES) return;
    const ctx = this.ctx;
    const dest = this.masterGain;
    if (!ctx || !dest || ctx.state !== "running") return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    const duration =
      profile === "concert-harp" ? 1.4 : profile === "warm-supersaw-pad" ? 0.95 : 0.78;

    osc.frequency.setValueAtTime(freqHz, now);
    harmonic.frequency.setValueAtTime(freqHz * 2, now);

    if (profile === "crystalline-bell") {
      osc.type = "sine";
      harmonic.type = "triangle";
      harmonic.frequency.setValueAtTime(freqHz * 3.02, now);
    } else if (profile === "analog-tape-key") {
      osc.type = "sawtooth";
      harmonic.type = "triangle";
      filter.frequency.setValueAtTime(1150, now);
      filter.frequency.exponentialRampToValueAtTime(420, now + duration);
    } else {
      osc.type = "triangle";
      harmonic.type = "sine";
      filter.frequency.setValueAtTime(2400, now);
      filter.frequency.exponentialRampToValueAtTime(520, now + duration);
    }

    filter.type = "lowpass";

    const harmonicGain = ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.24, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.24, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);

    osc.connect(filter);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(filter);
    filter.connect(gain);
    gain.connect(dest);

    this.activeVoices++;
    osc.onended = () => {
      this.activeVoices = Math.max(0, this.activeVoices - 1);
    };

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + duration + 0.03);
    harmonic.stop(now + duration + 0.03);
  }

  /** Theme-reskinned percussive/harmonic tap pad synthesis */
  triggerPad(padIndex: number, preset: PadPreset = "tabla-dhol-membrane") {
    if (!this.enabled || this.activeVoices >= this.MAX_VOICES) return;
    const ctx = this.ctx;
    const dest = this.masterGain;
    if (!ctx || !dest || ctx.state !== "running") return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    const basePitch =
      preset === "tabla-dhol-membrane"
        ? [118, 285, 340, 155][padIndex % 4]
        : preset === "euphoric-sub-chime"
          ? [196, 261.6, 329.6, 392][padIndex % 4]
          : [130, 195, 290, 410][padIndex % 4];

    osc.type = preset === "kinetic-modular-perc" ? "triangle" : "sine";
    osc.frequency.setValueAtTime(basePitch * 1.45, now);
    osc.frequency.exponentialRampToValueAtTime(basePitch, now + 0.09);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.32, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.34);

    osc.connect(gain);
    gain.connect(dest);

    this.activeVoices++;
    osc.onended = () => {
      this.activeVoices = Math.max(0, this.activeVoices - 1);
    };
    osc.start(now);
    osc.stop(now + 0.36);
  }
}

export const audioEngine = new UtopiaAudioEngine();
