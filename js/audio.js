/* ============================================================
   AUDIO ENGINE — MW2-Style Radio Voice
   Uses Web Speech API with AudioContext distortion
   ============================================================ */

window.AudioEngine = (() => {
  let audioCtx = null;
  let speechEnabled = false;

  function initAudio() {
    try {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      speechEnabled = 'speechSynthesis' in window;
    } catch(e) {
      console.log('Audio not available');
    }
  }

  // Play a static/radio noise burst
  function playRadioStatic(duration = 0.15) {
    if (!audioCtx) return;
    try {
      const bufferSize = audioCtx.sampleRate * duration;
      const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * 0.3;
      }
      const source = audioCtx.createBufferSource();
      source.buffer = buffer;

      // Bandpass filter to sound like radio
      const filter = audioCtx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 1800;
      filter.Q.value = 0.5;

      const gainNode = audioCtx.createGain();
      gainNode.gain.setValueAtTime(0.4, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);

      source.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      source.start();
    } catch(e) {}
  }

  // Play a click/beep
  function playBeep(freq = 880, dur = 0.05, vol = 0.3) {
    if (!audioCtx) return;
    try {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'square';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(vol, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + dur);
    } catch(e) {}
  }

  // Play heartbeat-style tension sound
  function playTension() {
    if (!audioCtx) return;
    try {
      [0, 0.15].forEach(delay => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.value = 60;
        gain.gain.setValueAtTime(0, audioCtx.currentTime + delay);
        gain.gain.linearRampToValueAtTime(0.5, audioCtx.currentTime + delay + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + delay + 0.3);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(audioCtx.currentTime + delay);
        osc.stop(audioCtx.currentTime + delay + 0.4);
      });
    } catch(e) {}
  }

  // Play whoosh/transition sound
  function playWhoosh() {
    if (!audioCtx) return;
    try {
      const bufferSize = audioCtx.sampleRate * 0.5;
      const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
      const source = audioCtx.createBufferSource();
      source.buffer = buffer;
      const filter = audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(200, audioCtx.currentTime);
      filter.frequency.linearRampToValueAtTime(80, audioCtx.currentTime + 0.5);
      const gain = audioCtx.createGain();
      gain.gain.setValueAtTime(0.6, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.5);
      source.connect(filter); filter.connect(gain); gain.connect(audioCtx.destination);
      source.start();
    } catch(e) {}
  }

  // Speak a line with radio voice effect
  function speakLine(text, speaker = 'GHOST', onDone) {
    if (!speechEnabled) { if (onDone) setTimeout(onDone, 200); return; }

    playRadioStatic(0.2);
    playBeep(1200, 0.08, 0.2);

    setTimeout(() => {
      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = 0.88;
      utter.pitch = speaker === 'GHOST' ? 0.75 : speaker === 'PRICE' ? 0.8 : 0.9;
      utter.volume = 0.9;

      // Pick a lower voice if available
      const voices = speechSynthesis.getVoices();
      const preferred = voices.find(v => v.lang === 'en-GB') ||
                        voices.find(v => v.lang.startsWith('en')) ||
                        voices[0];
      if (preferred) utter.voice = preferred;

      utter.onend = () => {
        playRadioStatic(0.12);
        playBeep(800, 0.06, 0.15);
        setTimeout(() => { if (onDone) onDone(); }, 300);
      };
      utter.onerror = () => { if (onDone) onDone(); };

      speechSynthesis.speak(utter);
    }, 250);
  }

  // Stop all speech
  function stopSpeech() {
    if (speechEnabled) speechSynthesis.cancel();
  }

  // Scene transition sound
  function playSceneTransition() {
    playWhoosh();
    setTimeout(() => playBeep(440, 0.1, 0.2), 100);
  }

  // Breach explosion sound
  function playBreach() {
    if (!audioCtx) return;
    try {
      const dur = 0.8;
      const bufferSize = audioCtx.sampleRate * dur;
      const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (audioCtx.sampleRate * 0.1));
      }
      const source = audioCtx.createBufferSource();
      source.buffer = buffer;
      const filter = audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 300;
      const gain = audioCtx.createGain();
      gain.gain.setValueAtTime(1.2, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
      source.connect(filter); filter.connect(gain); gain.connect(audioCtx.destination);
      source.start();
    } catch(e) {}
  }

  // Mission complete fanfare
  function playMissionComplete() {
    if (!audioCtx) return;
    const notes = [523, 659, 784, 1047];
    notes.forEach((freq, i) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'square';
      osc.frequency.value = freq;
      const t = audioCtx.currentTime + i * 0.15;
      gain.gain.setValueAtTime(0.15, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.5);
      osc.connect(gain); gain.connect(audioCtx.destination);
      osc.start(t); osc.stop(t + 0.5);
    });
  }

  // Heli rotor sound
  function playRotorLoop() {
    if (!audioCtx) return null;
    try {
      const osc = audioCtx.createOscillator();
      const lfo = audioCtx.createOscillator();
      const lfoGain = audioCtx.createGain();
      const gain = audioCtx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.value = 18;
      lfo.type = 'sine';
      lfo.frequency.value = 5;
      lfoGain.gain.value = 4;
      gain.gain.value = 0.08;
      lfo.connect(lfoGain); lfoGain.connect(osc.frequency);
      osc.connect(gain); gain.connect(audioCtx.destination);
      osc.start(); lfo.start();
      return { stop: () => { try { osc.stop(); lfo.stop(); } catch(e){} } };
    } catch(e) { return null; }
  }

  return { initAudio, speakLine, stopSpeech, playBeep, playRadioStatic, playTension, playWhoosh, playSceneTransition, playBreach, playMissionComplete, playRotorLoop };
})();
