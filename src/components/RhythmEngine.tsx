import React, { useState, useEffect, useRef, useCallback } from 'react';
import { SongData, GameSettings, GameStats, NoteDirection, ChartNote } from '../types';
import { soundEngine } from '../services/soundEngine';
import confetti from 'canvas-confetti';
import { Play, Pause, RotateCcw, Home, Award, Flame, Volume2, Sparkles, Trophy } from 'lucide-react';

interface RhythmEngineProps {
  song: SongData;
  settings: GameSettings;
  onExit: () => void;
  onSongComplete?: (stats: GameStats) => void;
}

interface NotePopup {
  id: number;
  rating: 'SICK!' | 'GOOD!' | 'BAD!' | 'SHIT!' | 'MISS!';
  color: string;
  x: number;
  y: number;
}

export const RhythmEngine: React.FC<RhythmEngineProps> = ({
  song,
  settings,
  onExit,
  onSongComplete,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  // Gameplay state
  const [songTime, setSongTime] = useState(0); // in ms
  const [health, setHealth] = useState(50); // 0 to 100
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  
  // Breakdown
  const [sicks, setSicks] = useState(0);
  const [goods, setGoods] = useState(0);
  const [bads, setBads] = useState(0);
  const [shits, setShits] = useState(0);
  const [misses, setMisses] = useState(0);

  // Active key states for visual feedback (0..3)
  const [activePlayerKeys, setActivePlayerKeys] = useState<boolean[]>([false, false, false, false]);
  const [activeOpponentKeys, setActiveOpponentKeys] = useState<boolean[]>([false, false, false, false]);

  // Character poses: 'idle' | 'left' | 'down' | 'up' | 'right' | 'miss'
  const [bfPose, setBfPose] = useState<string>('idle');
  const [opponentPose, setOpponentPose] = useState<string>('idle');

  // Popups array
  const [popups, setPopups] = useState<NotePopup[]>([]);

  // Notes state
  const [activeNotes, setActiveNotes] = useState<ChartNote[]>([]);
  
  // Animation frame ref
  const animFrameRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);

  // Initialize song notes
  useEffect(() => {
    setActiveNotes([...song.notes]);
    setSongTime(0);
    setHealth(50);
    setScore(0);
    setCombo(0);
    setMaxCombo(0);
    setSicks(0);
    setGoods(0);
    setBads(0);
    setShits(0);
    setMisses(0);
    setIsGameOver(false);
    setIsCompleted(false);
    setIsPaused(false);
  }, [song]);

  // Key mappings
  const getKeyDirection = useCallback((key: string): number | null => {
    const k = key.toLowerCase();
    
    if (settings.dfjkMode) {
      if (k === 'd') return 0;
      if (k === 'f') return 1;
      if (k === 'j') return 2;
      if (k === 'k') return 3;
    }

    if (k === settings.keybinds.left.toLowerCase() || k === 'arrowleft' || k === 'a') return 0;
    if (k === settings.keybinds.down.toLowerCase() || k === 'arrowdown' || k === 's') return 1;
    if (k === settings.keybinds.up.toLowerCase() || k === 'arrowup' || k === 'w') return 2;
    if (k === settings.keybinds.right.toLowerCase() || k === 'arrowright' || k === 'd') return 3;

    return null;
  }, [settings]);

  // Start engine loop
  const startGame = () => {
    setIsPlaying(true);
    setIsPaused(false);
    startTimeRef.current = performance.now() - songTime;
    soundEngine.startFunkinBeat(song.bpm);
  };

  const pauseGame = () => {
    setIsPaused(true);
    soundEngine.stopFunkinBeat();
  };

  const resumeGame = () => {
    setIsPaused(false);
    startTimeRef.current = performance.now() - songTime;
    soundEngine.startFunkinBeat(song.bpm);
  };

  const restartGame = () => {
    soundEngine.stopFunkinBeat();
    setActiveNotes([...song.notes]);
    setSongTime(0);
    setHealth(50);
    setScore(0);
    setCombo(0);
    setMaxCombo(0);
    setSicks(0);
    setGoods(0);
    setBads(0);
    setShits(0);
    setMisses(0);
    setIsGameOver(false);
    setIsCompleted(false);
    setIsPaused(false);
    setIsPlaying(true);
    startTimeRef.current = performance.now();
    soundEngine.startFunkinBeat(song.bpm);
  };

  // Main Loop
  useEffect(() => {
    if (!isPlaying || isPaused || isGameOver || isCompleted) return;

    const updateLoop = (now: number) => {
      if (!startTimeRef.current) startTimeRef.current = now;
      const elapsed = now - startTimeRef.current;
      setSongTime(elapsed);

      // Auto hit opponent notes (0-3) when time arrives
      setActiveNotes((prevNotes) => {
        const remainingNotes: ChartNote[] = [];

        prevNotes.forEach((note) => {
          // Check if opponent note
          if (note.key < 4) {
            if (elapsed >= note.time) {
              // Trigger opponent animation
              const oppDir = note.key % 4;
              const dirNames = ['left', 'down', 'up', 'right'];
              setOpponentPose(dirNames[oppDir]);
              soundEngine.playNoteHit(oppDir, song.opponent);

              // Flash opponent key
              setActiveOpponentKeys((keys) => {
                const next = [...keys];
                next[oppDir] = true;
                return next;
              });

              setTimeout(() => {
                setOpponentPose('idle');
                setActiveOpponentKeys((keys) => {
                  const next = [...keys];
                  next[oppDir] = false;
                  return next;
                });
              }, 120);

              return; // Remove note
            }
          } else {
            // Player note (4-7)
            const targetTime = note.time;
            const diff = elapsed - targetTime;

            // Miss threshold (passed target by 180ms without hitting)
            if (diff > 180) {
              setCombo(0);
              setMisses((m) => m + 1);
              setScore((s) => Math.max(0, s - 100));
              setHealth((h) => {
                const nextH = h - 8;
                if (nextH <= 0) {
                  setIsGameOver(true);
                  soundEngine.stopFunkinBeat();
                  soundEngine.playSample('game_over');
                }
                return Math.max(0, nextH);
              });

              setBfPose('miss');
              soundEngine.playNoteMiss();
              setTimeout(() => setBfPose('idle'), 150);

              // Popup MISS
              setPopups((prev) => [
                ...prev,
                { id: Date.now(), rating: 'MISS!', color: 'text-red-500', x: note.key % 4, y: 0 },
              ]);

              return; // Remove note
            }
          }

          remainingNotes.push(note);
        });

        // Check song completion
        if (remainingNotes.length === 0 && elapsed > 5000) {
          setIsCompleted(true);
          soundEngine.stopFunkinBeat();
          confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
        }

        return remainingNotes;
      });

      animFrameRef.current = requestAnimationFrame(updateLoop);
    };

    animFrameRef.current = requestAnimationFrame(updateLoop);
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isPlaying, isPaused, isGameOver, isCompleted, song.opponent]);

  // Handle Player Keyboard Input
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (isPaused || isGameOver || isCompleted) return;

    if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') {
      if (isPaused) resumeGame();
      else pauseGame();
      return;
    }

    const dir = getKeyDirection(e.key);
    if (dir === null) return;

    // Active key feedback
    setActivePlayerKeys((prev) => {
      const next = [...prev];
      next[dir] = true;
      return next;
    });

    const playerKeyTarget = dir + 4; // 4..7
    const currentMs = songTime;

    // Find nearest note for this key
    let candidateIndex = -1;
    let minDiff = Infinity;

    activeNotes.forEach((n, idx) => {
      if (n.key === playerKeyTarget) {
        const diff = Math.abs(currentMs - n.time);
        if (diff < minDiff) {
          minDiff = diff;
          candidateIndex = idx;
        }
      }
    });

    if (candidateIndex !== -1 && minDiff <= 160) {
      // Hit success!
      const dirNames = ['left', 'down', 'up', 'right'];
      setBfPose(dirNames[dir]);
      soundEngine.playNoteHit(dir, 'bf');

      setTimeout(() => setBfPose('idle'), 140);

      let rating: 'SICK!' | 'GOOD!' | 'BAD!' | 'SHIT!' = 'SICK!';
      let addedScore = 350;
      let hpGain = 4;
      let textColor = 'text-cyan-300';

      if (minDiff <= 40) {
        rating = 'SICK!';
        addedScore = 350;
        hpGain = 5;
        textColor = 'text-cyan-300';
        setSicks((s) => s + 1);
      } else if (minDiff <= 80) {
        rating = 'GOOD!';
        addedScore = 200;
        hpGain = 3;
        textColor = 'text-green-400';
        setGoods((g) => g + 1);
      } else if (minDiff <= 120) {
        rating = 'BAD!';
        addedScore = 100;
        hpGain = 1;
        textColor = 'text-amber-400';
        setBads((b) => b + 1);
      } else {
        rating = 'SHIT!';
        addedScore = 50;
        hpGain = -2;
        textColor = 'text-rose-400';
        setShits((sh) => sh + 1);
      }

      setScore((s) => s + addedScore);
      setHealth((h) => Math.min(100, Math.max(0, h + hpGain)));
      setCombo((c) => {
        const nextC = c + 1;
        setMaxCombo((m) => Math.max(m, nextC));
        return nextC;
      });

      // Add popup
      setPopups((prev) => [
        ...prev.slice(-5),
        { id: Date.now(), rating, color: textColor, x: dir, y: 0 },
      ]);

      // Remove hit note
      setActiveNotes((prev) => prev.filter((_, i) => i !== candidateIndex));

    } else if (!settings.ghostTapping) {
      // Ghost tapping OFF -> Miss penalty for hitting empty air
      setCombo(0);
      setMisses((m) => m + 1);
      setScore((s) => Math.max(0, s - 50));
      setHealth((h) => Math.max(0, h - 5));
      setBfPose('miss');
      soundEngine.playNoteMiss();
      setTimeout(() => setBfPose('idle'), 140);
    }
  }, [isPaused, isGameOver, isCompleted, songTime, activeNotes, settings, getKeyDirection]);

  const handleKeyUp = useCallback((e: KeyboardEvent) => {
    const dir = getKeyDirection(e.key);
    if (dir !== null) {
      setActivePlayerKeys((prev) => {
        const next = [...prev];
        next[dir] = false;
        return next;
      });
    }
  }, [getKeyDirection]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [handleKeyDown, handleKeyUp]);

  // Clean popups
  useEffect(() => {
    if (popups.length > 0) {
      const timer = setTimeout(() => {
        setPopups((prev) => prev.slice(1));
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [popups]);

  // Compute accuracy
  const totalHit = sicks + goods + bads + shits + misses;
  const accuracy = totalHit > 0 ? Math.round(((sicks * 100 + goods * 75 + bads * 50 + shits * 25) / (totalHit * 100)) * 100) : 100;

  // Key Colors
  const KEY_COLORS = [
    { name: 'Left', arrow: '⬅️', bg: 'bg-purple-600', activeBg: 'bg-purple-400', text: 'text-purple-400', border: 'border-purple-400' },
    { name: 'Down', arrow: '⬇️', bg: 'bg-cyan-500', activeBg: 'bg-cyan-300', text: 'text-cyan-400', border: 'border-cyan-400' },
    { name: 'Up', arrow: '⬆️', bg: 'bg-green-500', activeBg: 'bg-green-300', text: 'text-green-400', border: 'border-green-400' },
    { name: 'Right', arrow: '➡️', bg: 'bg-red-500', activeBg: 'bg-red-300', text: 'text-red-400', border: 'border-red-400' },
  ];

  return (
    <div className="relative w-full h-[calc(100vh-65px)] bg-slate-950 overflow-hidden flex flex-col justify-between select-none">
      
      {/* Background Stage Canvas */}
      <div className="absolute inset-0 bg-gradient-to-b from-purple-950/60 via-slate-950 to-black pointer-events-none" />

      {/* Top Hud Bar */}
      <div className="relative z-20 bg-slate-900/90 border-b-4 border-yellow-400 px-4 py-2 flex items-center justify-between text-white shadow-md">
        <div className="flex items-center gap-3">
          <span className="bg-yellow-400 text-black font-black text-xs px-2 py-0.5 rounded border border-black uppercase font-mono italic">
            {song.title}
          </span>
          <span className="text-xs text-slate-300 font-bold hidden sm:inline">
            BPM: {song.bpm} • SPEED: {song.speed}x
          </span>
        </div>

        {/* Stats Summary */}
        <div className="flex items-center gap-4 text-xs font-black font-mono">
          <div className="text-yellow-400 flex items-center gap-1">
            <Trophy className="w-4 h-4 text-yellow-400" />
            <span>SCORE: {score}</span>
          </div>

          <div className="text-cyan-400 flex items-center gap-1">
            <Flame className="w-4 h-4 text-cyan-400" />
            <span>COMBO: {combo}</span>
          </div>

          <div className="text-pink-400">
            ACC: {accuracy}%
          </div>

          <button
            onClick={() => {
              if (isPaused) resumeGame();
              else pauseGame();
            }}
            className="bg-slate-800 hover:bg-slate-700 text-yellow-400 px-3 py-1 rounded-lg border border-black transition"
          >
            {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Stage Background Art & Character Sprites Area */}
      <div className="relative flex-1 flex items-center justify-between px-8 max-w-5xl mx-auto w-full">
        
        {/* Opponent Sprite */}
        <div className="flex flex-col items-center gap-2 transform -skew-x-2">
          <div className={`relative p-4 rounded-3xl border-4 transition-transform duration-100 ${
            opponentPose !== 'idle' ? 'scale-110 border-red-500 bg-red-950/40 shadow-[0_0_30px_#ef4444]' : 'border-slate-800 bg-slate-900/60'
          }`}>
            <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl bg-gradient-to-b from-purple-800 to-indigo-950 border-2 border-black flex flex-col items-center justify-center relative overflow-hidden shadow-inner">
              <span className="text-5xl">
                {song.opponent === 'dad' ? '🧔‍♂️' : song.opponent === 'skid_pump' ? '💀' : song.opponent === 'pico' ? '🔫' : '💣'}
              </span>
              <span className="text-[10px] font-black uppercase text-yellow-300 mt-1 bg-black/80 px-2 py-0.5 rounded border border-yellow-400">
                {song.opponentName || 'OPPONENT'}
              </span>
            </div>

            {opponentPose !== 'idle' && (
              <div className="absolute -top-3 -right-3 bg-red-500 text-white font-black text-[10px] px-2 py-0.5 rounded-full border border-black uppercase animate-bounce">
                {opponentPose}
              </div>
            )}
          </div>
        </div>

        {/* Center: Bouncing Girlfriend on Stereo Speakers */}
        <div className="hidden md:flex flex-col items-center gap-1">
          <div className="relative bg-slate-900 border-4 border-black p-4 rounded-3xl shadow-[4px_4px_0px_#000] text-center transform hover:scale-105 transition">
            <span className="text-5xl animate-bounce inline-block">💃</span>
            <div className="text-[10px] font-black uppercase text-pink-400 mt-1 font-mono">
              GIRLFRIEND ON STEREO
            </div>
          </div>
        </div>

        {/* Boyfriend Sprite */}
        <div className="flex flex-col items-center gap-2 transform skew-x-2">
          <div className={`relative p-4 rounded-3xl border-4 transition-transform duration-100 ${
            bfPose === 'miss' 
              ? 'scale-95 border-rose-600 bg-rose-950/50 shadow-[0_0_30px_#f43f5e]' 
              : bfPose !== 'idle' 
                ? 'scale-110 border-cyan-400 bg-cyan-950/40 shadow-[0_0_30px_#22d3ee]' 
                : 'border-slate-800 bg-slate-900/60'
          }`}>
            <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl bg-gradient-to-b from-cyan-600 to-blue-950 border-2 border-black flex flex-col items-center justify-center relative overflow-hidden shadow-inner">
              <span className="text-5xl">
                {bfPose === 'miss' ? '😵' : '🧢'}
              </span>
              <span className="text-[10px] font-black uppercase text-cyan-300 mt-1 bg-black/80 px-2 py-0.5 rounded border border-cyan-400">
                BOYFRIEND
              </span>
            </div>

            {bfPose !== 'idle' && (
              <div className={`absolute -top-3 -left-3 font-black text-[10px] px-2 py-0.5 rounded-full border border-black uppercase animate-bounce ${
                bfPose === 'miss' ? 'bg-red-600 text-white' : 'bg-cyan-400 text-black'
              }`}>
                {bfPose}
              </div>
            )}
          </div>
        </div>

      </div>

      {/* RHYTHM NOTE ARROW LANES & TARGET RECEPTORS */}
      <div className="relative z-10 max-w-4xl mx-auto w-full px-4 mb-4">
        
        {/* Note Judgment Popups Overlay */}
        <div className="absolute left-1/2 -translate-x-1/2 -top-16 z-30 pointer-events-none flex flex-col items-center">
          {popups.map((p) => (
            <div
              key={p.id}
              className={`text-2xl sm:text-4xl font-black italic tracking-wider drop-shadow-[3px_3px_0px_#000] animate-bounce ${p.color}`}
            >
              {p.rating}
            </div>
          ))}
        </div>

        {/* Note Highway (Opponent Keys 0-3 on Left, Player Keys 4-7 on Right) */}
        <div className="grid grid-cols-2 gap-8 sm:gap-16 items-end">
          
          {/* Opponent Lanes (Keys 0..3) */}
          <div className="bg-slate-900/80 border-2 border-slate-800 p-2 sm:p-3 rounded-2xl relative h-64 overflow-hidden shadow-inner">
            <div className="text-[10px] font-mono text-center font-bold text-red-400 mb-2 uppercase border-b border-slate-800 pb-1">
              OPPONENT TRACK
            </div>

            {/* Target Receptors */}
            <div className="grid grid-cols-4 gap-1.5 absolute bottom-3 left-2 right-2">
              {KEY_COLORS.map((col, idx) => (
                <div
                  key={idx}
                  className={`h-12 rounded-xl border-2 border-black flex items-center justify-center font-black text-xl transition ${
                    activeOpponentKeys[idx]
                      ? `${col.activeBg} text-black scale-105 shadow-[0_0_15px_#fff]`
                      : `${col.bg} opacity-40 text-white`
                  }`}
                >
                  {col.arrow}
                </div>
              ))}
            </div>

            {/* Scrolling Opponent Notes */}
            {activeNotes.filter((n) => n.key < 4).map((note) => {
              const timeDiff = note.time - songTime;
              const speedPx = song.speed * 0.35;
              const bottomOffset = 20 + timeDiff * speedPx;

              if (bottomOffset < -30 || bottomOffset > 240) return null;
              const keyIdx = note.key % 4;
              const col = KEY_COLORS[keyIdx];

              return (
                <div
                  key={note.id}
                  style={{
                    bottom: `${bottomOffset}px`,
                    left: `${keyIdx * 25 + 2}%`,
                    width: '23%',
                  }}
                  className={`absolute h-10 rounded-xl border-2 border-black flex items-center justify-center font-black text-lg ${col.bg} text-white shadow-[2px_2px_0px_#000] pointer-events-none transition-all duration-75`}
                >
                  {col.arrow}
                </div>
              );
            })}
          </div>

          {/* Player Lanes (Keys 4..7) */}
          <div className="bg-slate-900/90 border-4 border-yellow-400 p-2 sm:p-3 rounded-2xl relative h-64 overflow-hidden shadow-[0_0_20px_rgba(250,204,21,0.2)]">
            <div className="text-[10px] font-mono text-center font-bold text-yellow-300 mb-2 uppercase border-b border-slate-800 pb-1">
              BOYFRIEND TRACK (YOUR TURN)
            </div>

            {/* Target Receptors */}
            <div className="grid grid-cols-4 gap-1.5 absolute bottom-3 left-2 right-2">
              {KEY_COLORS.map((col, idx) => (
                <div
                  key={idx}
                  className={`h-12 rounded-xl border-2 border-black flex items-center justify-center font-black text-xl transition transform ${
                    activePlayerKeys[idx]
                      ? `${col.activeBg} text-black scale-110 shadow-[0_0_20px_#facc15]`
                      : `${col.bg} opacity-80 text-white`
                  }`}
                >
                  {col.arrow}
                </div>
              ))}
            </div>

            {/* Scrolling Player Notes */}
            {activeNotes.filter((n) => n.key >= 4).map((note) => {
              const timeDiff = note.time - songTime;
              const speedPx = song.speed * 0.35;
              const bottomOffset = 20 + timeDiff * speedPx;

              if (bottomOffset < -30 || bottomOffset > 240) return null;
              const keyIdx = note.key % 4;
              const col = KEY_COLORS[keyIdx];

              return (
                <div
                  key={note.id}
                  style={{
                    bottom: `${bottomOffset}px`,
                    left: `${keyIdx * 25 + 2}%`,
                    width: '23%',
                  }}
                  className={`absolute h-10 rounded-xl border-2 border-black flex items-center justify-center font-black text-lg ${col.bg} text-white shadow-[3px_3px_0px_#000] pointer-events-none transition-all duration-75`}
                >
                  {col.arrow}
                </div>
              );
            })}
          </div>

        </div>

      </div>

      {/* HEALTH BAR (Split Gradient between Opponent & Boyfriend) */}
      <div className="relative z-20 bg-slate-900 border-t-4 border-black px-4 py-3">
        <div className="max-w-3xl mx-auto space-y-1">
          <div className="flex items-center justify-between text-[11px] font-black uppercase font-mono">
            <span className="text-red-400">{song.opponentName || 'OPPONENT'}</span>
            <span className="text-yellow-400">HEALTH BALANCE</span>
            <span className="text-cyan-400">BOYFRIEND</span>
          </div>

          <div className="relative w-full h-6 bg-red-600 rounded-full border-3 border-black overflow-hidden shadow-inner flex">
            {/* Boyfriend Health Fill (Cyan) */}
            <div
              style={{ width: `${health}%` }}
              className="h-full bg-cyan-400 border-r-4 border-black transition-all duration-150 relative"
            />

            {/* Bouncing Head Icon Indicator */}
            <div
              style={{ left: `${Math.max(5, Math.min(95, health))}%` }}
              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 text-2xl transition-all duration-150 drop-shadow-[2px_2px_0px_#000]"
            >
              {health > 50 ? '🧢' : '💀'}
            </div>
          </div>
        </div>
      </div>

      {/* Pause Menu Overlay */}
      {isPaused && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border-4 border-yellow-400 p-8 rounded-2xl max-w-md w-full text-center space-y-6 shadow-[0_0_40px_rgba(250,204,21,0.3)]">
            <h2 className="text-3xl font-black text-yellow-400 uppercase italic tracking-wider">
              GAME PAUSED
            </h2>

            <div className="space-y-3 font-mono text-sm">
              <button
                onClick={resumeGame}
                className="w-full bg-yellow-400 hover:bg-yellow-300 text-black font-black py-3 rounded-xl border-2 border-black shadow-[3px_3px_0px_#000] uppercase"
              >
                RESUME SONG
              </button>
              <button
                onClick={restartGame}
                className="w-full bg-slate-800 hover:bg-slate-700 text-white font-bold py-3 rounded-xl border-2 border-black uppercase flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-4 h-4 text-cyan-400" />
                RESTART SONG
              </button>
              <button
                onClick={() => {
                  soundEngine.stopFunkinBeat();
                  onExit();
                }}
                className="w-full bg-red-600 hover:bg-red-500 text-white font-black py-3 rounded-xl border-2 border-black uppercase flex items-center justify-center gap-2"
              >
                <Home className="w-4 h-4" />
                EXIT TO MENU
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Game Over Screen */}
      {isGameOver && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border-4 border-red-600 p-8 rounded-2xl max-w-md w-full text-center space-y-6 shadow-[0_0_50px_rgba(220,38,38,0.5)]">
            <div className="text-6xl animate-bounce">💀</div>
            <h2 className="text-4xl font-black text-red-500 uppercase italic tracking-wider drop-shadow-[2px_2px_0px_#000]">
              GAME OVER
            </h2>
            <p className="text-slate-300 text-xs font-mono">You ran out of health! Press retry to test your rhythm again.</p>

            <div className="space-y-3 font-mono text-sm">
              <button
                onClick={restartGame}
                className="w-full bg-yellow-400 hover:bg-yellow-300 text-black font-black py-3 rounded-xl border-2 border-black shadow-[3px_3px_0px_#000] uppercase flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-5 h-5 stroke-[3]" />
                TRY AGAIN
              </button>
              <button
                onClick={() => {
                  soundEngine.stopFunkinBeat();
                  onExit();
                }}
                className="w-full bg-slate-800 text-white font-bold py-3 rounded-xl border-2 border-black uppercase"
              >
                BACK TO MENU
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Song Completed Screen */}
      {isCompleted && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border-4 border-yellow-400 p-8 rounded-2xl max-w-lg w-full text-center space-y-6 shadow-[0_0_50px_rgba(250,204,21,0.4)]">
            <div className="text-6xl animate-pulse">🏆</div>
            <div>
              <span className="bg-yellow-400 text-black font-black text-xs px-2.5 py-0.5 rounded uppercase font-mono">
                SONG CLEARED!
              </span>
              <h2 className="text-3xl font-black text-yellow-300 uppercase italic tracking-wider mt-1">
                {song.title}
              </h2>
            </div>

            {/* Results Grid */}
            <div className="bg-slate-950 border-2 border-slate-800 p-4 rounded-xl text-xs font-mono space-y-2 text-left">
              <div className="flex justify-between text-yellow-400 font-bold border-b border-slate-800 pb-1">
                <span>FINAL SCORE:</span>
                <span>{score}</span>
              </div>
              <div className="flex justify-between text-cyan-300 font-bold">
                <span>ACCURACY:</span>
                <span>{accuracy}%</span>
              </div>
              <div className="flex justify-between text-pink-400 font-bold">
                <span>MAX COMBO:</span>
                <span>{maxCombo}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-2 text-[11px] text-slate-400">
                <div>SICK!: <span className="text-cyan-300 font-bold">{sicks}</span></div>
                <div>GOOD!: <span className="text-green-400 font-bold">{goods}</span></div>
                <div>BAD!: <span className="text-amber-400 font-bold">{bads}</span></div>
                <div>MISSES: <span className="text-red-400 font-bold">{misses}</span></div>
              </div>
            </div>

            <div className="space-y-3 font-mono text-sm">
              <button
                onClick={restartGame}
                className="w-full bg-cyan-400 hover:bg-cyan-300 text-black font-black py-3 rounded-xl border-2 border-black shadow-[3px_3px_0px_#000] uppercase"
              >
                PLAY AGAIN
              </button>
              <button
                onClick={() => {
                  soundEngine.stopFunkinBeat();
                  onExit();
                }}
                className="w-full bg-slate-800 hover:bg-slate-700 text-white font-bold py-3 rounded-xl border-2 border-black uppercase"
              >
                RETURN TO VAULT
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
