/** Soft museum ambient + shutter/click via Web Audio — no external files needed. */

let audioCtx: AudioContext | null = null;
let humNodes: {
  gain: GainNode;
  sources: AudioBufferSourceNode[];
  filter: BiquadFilterNode;
} | null = null;
let ambientEnabled = false;

function getCtx() {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    audioCtx = new AudioContext();
  }
  return audioCtx;
}

function createBrownNoiseBuffer(ctx: AudioContext, seconds = 2) {
  const length = ctx.sampleRate * seconds;
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    last = (last + 0.02 * white) / 1.02;
    data[i] = last * 3.5;
  }
  return buffer;
}

export async function setAmbientEnabled(enabled: boolean) {
  const ctx = getCtx();
  if (!ctx) return;

  if (ctx.state === "suspended") {
    await ctx.resume();
  }

  ambientEnabled = enabled;

  if (enabled) {
    if (humNodes) return;

    const buffer = createBrownNoiseBuffer(ctx);
    const gain = ctx.createGain();
    gain.gain.value = 0.028;

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 180;
    filter.Q.value = 0.7;

    const sources: AudioBufferSourceNode[] = [];
    // Two slightly detuned loops for a fuller room tone
    for (let i = 0; i < 2; i++) {
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;
      source.playbackRate.value = 0.92 + i * 0.08;
      source.connect(filter);
      source.start();
      sources.push(source);
    }

    filter.connect(gain);
    gain.connect(ctx.destination);
    humNodes = { gain, sources, filter };
  } else if (humNodes) {
    humNodes.sources.forEach((s) => {
      try {
        s.stop();
      } catch {
        /* already stopped */
      }
    });
    humNodes.gain.disconnect();
    humNodes.filter.disconnect();
    humNodes = null;
  }
}

export function isAmbientEnabled() {
  return ambientEnabled;
}

export function playClick(soft = false) {
  const ctx = getCtx();
  if (!ctx) return;

  if (ctx.state === "suspended") {
    void ctx.resume();
  }

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const filter = ctx.createBiquadFilter();

  osc.type = "triangle";
  osc.frequency.setValueAtTime(soft ? 420 : 880, now);
  osc.frequency.exponentialRampToValueAtTime(soft ? 120 : 180, now + 0.08);

  filter.type = "bandpass";
  filter.frequency.value = soft ? 600 : 1400;
  filter.Q.value = 1.2;

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(soft ? 0.04 : 0.09, now + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + (soft ? 0.12 : 0.18));

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.2);
}

export function playShutter() {
  const ctx = getCtx();
  if (!ctx) return;

  if (ctx.state === "suspended") {
    void ctx.resume();
  }

  const now = ctx.currentTime;

  // Soft mechanical click + brief noise burst
  playClick(false);

  const buffer = ctx.createBuffer(1, ctx.sampleRate * 0.05, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
  }

  const source = ctx.createBufferSource();
  source.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = "highpass";
  filter.frequency.value = 2000;
  const gain = ctx.createGain();
  gain.gain.value = 0.06;
  source.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  source.start(now);
}
