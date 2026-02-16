/**
 * Virtual Piano - Web Audio API
 */
(function () {
  let audioContext = null;
  const oscillators = new Map();
  const gainNodes = new Map();
  const activeNotes = new Set();

  let volume = 0.5;
  let isMuted = false;

  const noteFrequencies = {
    'C4': 261.63, 'C#4': 277.18, 'D4': 293.66, 'D#4': 311.13, 'E4': 329.63,
    'F4': 349.23, 'F#4': 369.99, 'G4': 392.00, 'G#4': 415.30, 'A4': 440.00,
    'A#4': 466.16, 'B4': 493.88, 'C5': 523.25, 'C#5': 554.37, 'D5': 587.33,
    'D#5': 622.25, 'E5': 659.25,
  };

  const keyboardMap = {
    'a': 'C4', 'w': 'C#4', 's': 'D4', 'e': 'D#4', 'd': 'E4',
    'f': 'F4', 't': 'F#4', 'g': 'G4', 'y': 'G#4', 'h': 'A4',
    'u': 'A#4', 'j': 'B4', 'k': 'C5', 'o': 'C#5', 'l': 'D5',
    'p': 'D#5', ';': 'E5',
  };

  const whiteKeys = ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5', 'D5', 'E5'];
  const blackKeys = [
    { note: 'C#4', position: 1 },
    { note: 'D#4', position: 2 },
    { note: 'F#4', position: 4 },
    { note: 'G#4', position: 5 },
    { note: 'A#4', position: 6 },
    { note: 'C#5', position: 8 },
    { note: 'D#5', position: 9 },
  ];

  function getAudioContext() {
    if (!audioContext) {
      audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
    return audioContext;
  }

  function getKeyLabel(note) {
    const entry = Object.entries(keyboardMap).find(([, n]) => n === note);
    return entry ? entry[0].toUpperCase() : '';
  }

  function playNote(note) {
    if (isMuted || !noteFrequencies[note] || oscillators.has(note)) return;

    const ctx = getAudioContext();
    if (ctx.state === 'suspended') ctx.resume();

    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(noteFrequencies[note], ctx.currentTime);

    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(noteFrequencies[note], ctx.currentTime);
    gain2.gain.setValueAtTime(volume * 0.3, ctx.currentTime);

    osc1.connect(gain1);
    gain1.connect(ctx.destination);
    osc2.connect(gain2);
    gain2.connect(ctx.destination);

    gain1.gain.setValueAtTime(0, ctx.currentTime);
    gain1.gain.linearRampToValueAtTime(volume * 0.8, ctx.currentTime + 0.01);

    osc1.start();
    osc2.start();

    oscillators.set(note, osc1);
    oscillators.set(note + '_2', osc2);
    gainNodes.set(note, gain1);
    gainNodes.set(note + '_2', gain2);

    activeNotes.add(note);
    updateKeyVisual(note, true);
  }

  function stopNote(note) {
    const ctx = getAudioContext();

    [note, note + '_2'].forEach(key => {
      const gain = gainNodes.get(key);
      const osc = oscillators.get(key);
      if (gain && osc) {
        gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.3);
        setTimeout(() => { try { osc.stop(); osc.disconnect(); } catch(e) {} }, 300);
        oscillators.delete(key);
        gainNodes.delete(key);
      }
    });

    activeNotes.delete(note);
    updateKeyVisual(note, false);
  }

  function updateKeyVisual(note, isActive) {
    const el = document.querySelector(`[data-note="${note}"]`);
    if (el) {
      el.classList.toggle('active', isActive);
    }
  }

  // Build piano UI
  function buildPiano() {
    const container = document.getElementById('pianoContainer');
    if (!container) return;

    // White keys wrapper
    const whiteWrapper = document.createElement('div');
    whiteWrapper.style.display = 'flex';
    whiteWrapper.style.justifyContent = 'center';
    whiteWrapper.style.position = 'relative';

    whiteKeys.forEach((note, i) => {
      const key = document.createElement('button');
      key.className = 'white-key';
      key.dataset.note = note;
      key.setAttribute('aria-label', 'Note ' + note);

      const noteLabel = document.createElement('span');
      noteLabel.className = 'note-label';
      noteLabel.textContent = note.replace('4', '').replace('5', '');

      const keyLabel = document.createElement('span');
      keyLabel.className = 'key-label';
      keyLabel.textContent = getKeyLabel(note);

      key.appendChild(noteLabel);
      key.appendChild(keyLabel);

      key.addEventListener('mousedown', () => playNote(note));
      key.addEventListener('mouseup', () => stopNote(note));
      key.addEventListener('mouseleave', () => { if (activeNotes.has(note)) stopNote(note); });
      key.addEventListener('touchstart', (e) => { e.preventDefault(); playNote(note); });
      key.addEventListener('touchend', (e) => { e.preventDefault(); stopNote(note); });

      whiteWrapper.appendChild(key);
    });

    container.appendChild(whiteWrapper);

    // Black keys - positioned absolute over white keys
    blackKeys.forEach(({ note, position }) => {
      const key = document.createElement('button');
      key.className = 'black-key';
      key.dataset.note = note;
      key.setAttribute('aria-label', 'Note ' + note);

      const keyLabel = document.createElement('span');
      keyLabel.className = 'key-label';
      keyLabel.textContent = getKeyLabel(note);
      key.appendChild(keyLabel);

      // Calculate position based on white key widths
      function positionBlackKey() {
        const whiteKeyWidth = whiteWrapper.children[0] ? whiteWrapper.children[0].offsetWidth : 56;
        const wrapperLeft = whiteWrapper.offsetLeft;
        key.style.left = (wrapperLeft + position * whiteKeyWidth - 20) + 'px';
      }

      key.addEventListener('mousedown', () => playNote(note));
      key.addEventListener('mouseup', () => stopNote(note));
      key.addEventListener('mouseleave', () => { if (activeNotes.has(note)) stopNote(note); });
      key.addEventListener('touchstart', (e) => { e.preventDefault(); playNote(note); });
      key.addEventListener('touchend', (e) => { e.preventDefault(); stopNote(note); });

      container.appendChild(key);

      // Position after layout
      requestAnimationFrame(positionBlackKey);
      window.addEventListener('resize', positionBlackKey);
    });
  }

  // Keyboard events
  document.addEventListener('keydown', (e) => {
    if (e.repeat) return;
    const note = keyboardMap[e.key.toLowerCase()];
    if (note) playNote(note);
  });

  document.addEventListener('keyup', (e) => {
    const note = keyboardMap[e.key.toLowerCase()];
    if (note) stopNote(note);
  });

  // Volume & Mute
  document.addEventListener('DOMContentLoaded', () => {
    buildPiano();

    const slider = document.getElementById('volumeSlider');
    const muteBtn = document.getElementById('muteToggle');
    const volOn = document.getElementById('volumeOn');
    const volOff = document.getElementById('volumeOff');

    if (slider) {
      slider.addEventListener('input', (e) => {
        volume = e.target.value / 100;
      });
    }

    if (muteBtn) {
      muteBtn.addEventListener('click', () => {
        isMuted = !isMuted;
        volOn.style.display = isMuted ? 'none' : 'block';
        volOff.style.display = isMuted ? 'block' : 'none';
        if (slider) slider.disabled = isMuted;
      });
    }

    // Responsive title
    const title = document.querySelector('h1');
    if (title) {
      function updateTitle() {
        title.style.fontSize = window.innerWidth >= 768 ? '3rem' : '2.25rem';
      }
      updateTitle();
      window.addEventListener('resize', updateTitle);
    }
  });
})();
