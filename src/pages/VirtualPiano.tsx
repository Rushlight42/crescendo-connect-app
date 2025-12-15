import { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Volume2, VolumeX, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Card } from '@/components/ui/card';

// Audio context for Web Audio API
let audioContext: AudioContext | null = null;

const getAudioContext = () => {
  if (!audioContext) {
    audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  return audioContext;
};

// Note frequencies
const noteFrequencies: { [key: string]: number } = {
  'C4': 261.63, 'C#4': 277.18, 'D4': 293.66, 'D#4': 311.13, 'E4': 329.63,
  'F4': 349.23, 'F#4': 369.99, 'G4': 392.00, 'G#4': 415.30, 'A4': 440.00,
  'A#4': 466.16, 'B4': 493.88, 'C5': 523.25, 'C#5': 554.37, 'D5': 587.33,
  'D#5': 622.25, 'E5': 659.25,
};

// Keyboard mapping
const keyboardMap: { [key: string]: string } = {
  'a': 'C4', 'w': 'C#4', 's': 'D4', 'e': 'D#4', 'd': 'E4',
  'f': 'F4', 't': 'F#4', 'g': 'G4', 'y': 'G#4', 'h': 'A4',
  'u': 'A#4', 'j': 'B4', 'k': 'C5', 'o': 'C#5', 'l': 'D5',
  'p': 'D#5', ';': 'E5',
};

const VirtualPiano = () => {
  const navigate = useNavigate();
  const [activeNotes, setActiveNotes] = useState<Set<string>>(new Set());
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const oscillatorsRef = useRef<Map<string, OscillatorNode>>(new Map());
  const gainNodesRef = useRef<Map<string, GainNode>>(new Map());

  const playNote = useCallback((note: string) => {
    if (isMuted || !noteFrequencies[note]) return;

    const ctx = getAudioContext();
    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    // Don't play if already playing
    if (oscillatorsRef.current.has(note)) return;

    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(noteFrequencies[note], ctx.currentTime);
    
    // Add some harmonics for a richer sound
    const oscillator2 = ctx.createOscillator();
    oscillator2.type = 'triangle';
    oscillator2.frequency.setValueAtTime(noteFrequencies[note], ctx.currentTime);
    
    const gainNode2 = ctx.createGain();
    gainNode2.gain.setValueAtTime(volume * 0.3, ctx.currentTime);
    
    oscillator.connect(gainNode);
    oscillator2.connect(gainNode2);
    gainNode.connect(ctx.destination);
    gainNode2.connect(ctx.destination);
    
    // Attack
    gainNode.gain.setValueAtTime(0, ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(volume * 0.8, ctx.currentTime + 0.01);
    
    oscillator.start();
    oscillator2.start();
    
    oscillatorsRef.current.set(note, oscillator);
    oscillatorsRef.current.set(note + '_2', oscillator2);
    gainNodesRef.current.set(note, gainNode);
    gainNodesRef.current.set(note + '_2', gainNode2);
    
    setActiveNotes(prev => new Set([...prev, note]));
  }, [volume, isMuted]);

  const stopNote = useCallback((note: string) => {
    const ctx = getAudioContext();
    const gainNode = gainNodesRef.current.get(note);
    const oscillator = oscillatorsRef.current.get(note);
    const gainNode2 = gainNodesRef.current.get(note + '_2');
    const oscillator2 = oscillatorsRef.current.get(note + '_2');

    if (gainNode && oscillator) {
      // Release
      gainNode.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.3);
      setTimeout(() => {
        oscillator.stop();
        oscillator.disconnect();
      }, 300);
      oscillatorsRef.current.delete(note);
      gainNodesRef.current.delete(note);
    }

    if (gainNode2 && oscillator2) {
      gainNode2.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.3);
      setTimeout(() => {
        oscillator2.stop();
        oscillator2.disconnect();
      }, 300);
      oscillatorsRef.current.delete(note + '_2');
      gainNodesRef.current.delete(note + '_2');
    }

    setActiveNotes(prev => {
      const next = new Set(prev);
      next.delete(note);
      return next;
    });
  }, []);

  // Keyboard event handlers
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const note = keyboardMap[e.key.toLowerCase()];
      if (note && !e.repeat) {
        playNote(note);
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      const note = keyboardMap[e.key.toLowerCase()];
      if (note) {
        stopNote(note);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [playNote, stopNote]);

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

  const getKeyLabel = (note: string) => {
    const entry = Object.entries(keyboardMap).find(([, n]) => n === note);
    return entry ? entry[0].toUpperCase() : '';
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Button
            variant="ghost"
            onClick={() => navigate('/')}
            className="text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            На главную
          </Button>

          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMuted(!isMuted)}
            >
              {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            </Button>
            <div className="w-32">
              <Slider
                value={[volume * 100]}
                onValueChange={(value) => setVolume(value[0] / 100)}
                max={100}
                step={1}
                disabled={isMuted}
              />
            </div>
          </div>
        </div>

        {/* Title */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-display text-foreground mb-4">
            Виртуальное пианино
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Нажимайте клавиши на экране или используйте клавиатуру компьютера
          </p>
        </div>

        {/* Piano */}
        <Card className="max-w-4xl mx-auto p-8 bg-gradient-to-b from-card to-card/50 border-border/50 backdrop-blur">
          <div className="relative">
            {/* White keys */}
            <div className="flex justify-center">
              {whiteKeys.map((note, index) => (
                <button
                  key={note}
                  onMouseDown={() => playNote(note)}
                  onMouseUp={() => stopNote(note)}
                  onMouseLeave={() => stopNote(note)}
                  onTouchStart={(e) => { e.preventDefault(); playNote(note); }}
                  onTouchEnd={(e) => { e.preventDefault(); stopNote(note); }}
                  className={`
                    relative w-14 h-48 md:w-16 md:h-56
                    bg-gradient-to-b from-white to-gray-100
                    border border-gray-300 rounded-b-lg
                    transition-all duration-75
                    hover:from-gray-50 hover:to-gray-200
                    active:from-gray-100 active:to-gray-300
                    ${activeNotes.has(note) ? 'from-primary/20 to-primary/30 shadow-inner shadow-primary/30' : 'shadow-lg'}
                    ${index !== 0 ? '-ml-px' : ''}
                  `}
                >
                  <span className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs text-gray-500 font-medium">
                    {getKeyLabel(note)}
                  </span>
                  <span className="absolute bottom-10 left-1/2 -translate-x-1/2 text-[10px] text-gray-400">
                    {note.replace('4', '').replace('5', '')}
                  </span>
                </button>
              ))}
            </div>

            {/* Black keys */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 flex" style={{ width: `${whiteKeys.length * 64}px` }}>
              {blackKeys.map(({ note, position }) => (
                <button
                  key={note}
                  onMouseDown={() => playNote(note)}
                  onMouseUp={() => stopNote(note)}
                  onMouseLeave={() => stopNote(note)}
                  onTouchStart={(e) => { e.preventDefault(); playNote(note); }}
                  onTouchEnd={(e) => { e.preventDefault(); stopNote(note); }}
                  style={{ left: `${position * 64 - 20}px` }}
                  className={`
                    absolute w-10 h-28 md:w-10 md:h-32
                    bg-gradient-to-b from-gray-800 to-gray-900
                    border border-gray-700 rounded-b-md
                    transition-all duration-75 z-10
                    hover:from-gray-700 hover:to-gray-800
                    active:from-gray-900 active:to-black
                    ${activeNotes.has(note) ? 'from-primary to-primary/80 shadow-inner shadow-primary/50' : 'shadow-lg'}
                  `}
                >
                  <span className="absolute bottom-3 left-1/2 -translate-x-1/2 text-xs text-gray-400 font-medium">
                    {getKeyLabel(note)}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </Card>

        {/* Instructions */}
        <div className="max-w-2xl mx-auto mt-8">
          <Card className="p-6 bg-card/50 border-border/50 backdrop-blur">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <Info className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-medium text-foreground mb-2">Как играть</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Используйте клавиатуру компьютера для игры:
                </p>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground mb-1">Белые клавиши:</p>
                    <p className="font-mono text-foreground">A S D F G H J K L ;</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground mb-1">Чёрные клавиши:</p>
                    <p className="font-mono text-foreground">W E T Y U O P</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Хотите научиться играть профессионально?
          </p>
          <Button variant="hero" size="lg" onClick={() => navigate('/courses')}>
            Выбрать курс фортепиано
          </Button>
        </div>
      </div>
    </div>
  );
};

export default VirtualPiano;
