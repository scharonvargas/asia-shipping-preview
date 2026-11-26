/**
 * Subtle ocean swell ambient synthesizer using Web Audio API.
 * Strictly off by default until explicitly toggled by user interaction.
 */
export function createAmbientSoundController(button: HTMLButtonElement | null): void {
  if (!button) return;

  let ctx: AudioContext | null = null;
  let masterGain: GainNode | null = null;
  let isPlaying = false;

  const labelEl = button.querySelector<HTMLElement>('[data-sound-label]');

  const startAudio = () => {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!ctx) {
      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      masterGain.gain.value = 0.0001;
      masterGain.connect(ctx.destination);

      // Filtered pink-like ocean noise buffer
      const bufferSize = ctx.sampleRate * 4;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        output[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = output[i];
        output[i] *= 1.8;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = noiseBuffer;
      noise.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 260;

      // Gentle swell LFO modulating filter frequency
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = 0.14;
      lfoGain.gain.value = 110;
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);

      // Warm deep maritime harmonic pad
      const drone = ctx.createOscillator();
      const droneGain = ctx.createGain();
      drone.type = 'sine';
      drone.frequency.value = 55;
      droneGain.gain.value = 0.08;

      noise.connect(filter);
      filter.connect(masterGain);
      drone.connect(droneGain);
      droneGain.connect(masterGain);

      noise.start();
      lfo.start();
      drone.start();
    }

    if (ctx.state === 'suspended') {
      void ctx.resume();
    }

    masterGain?.gain.cancelScheduledValues(ctx.currentTime);
    masterGain?.gain.linearRampToValueAtTime(0.16, ctx.currentTime + 0.8);
    isPlaying = true;
    button.classList.add('is-playing');
    button.setAttribute('aria-pressed', 'true');
    if (labelEl) labelEl.textContent = 'SOM ATIVO';
  };

  const stopAudio = () => {
    if (ctx && masterGain) {
      masterGain.gain.cancelScheduledValues(ctx.currentTime);
      masterGain.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.45);
    }
    isPlaying = false;
    button.classList.remove('is-playing');
    button.setAttribute('aria-pressed', 'false');
    if (labelEl) labelEl.textContent = 'SOM AMBIENTE';
  };

  button.addEventListener('click', () => {
    if (isPlaying) {
      stopAudio();
    } else {
      startAudio();
    }
  });
}
