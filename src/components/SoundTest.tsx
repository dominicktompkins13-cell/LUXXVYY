import React, { useState } from 'react';
import { soundEngine } from '../services/soundEngine';
import { Music, Volume2, Mic, Play, Square, Sparkles, Disc, Radio } from 'lucide-react';

export const SoundTest: React.FC = () => {
  const [isPlayingLoop, setIsPlayingLoop] = useState(false);
  const [bpm, setBpm] = useState(130);

  const toggleBeatLoop = () => {
    if (isPlayingLoop) {
      soundEngine.stopFunkinBeat();
      setIsPlayingLoop(false);
    } else {
      soundEngine.startFunkinBeat(bpm);
      setIsPlayingLoop(true);
    }
  };

  const handleBpmChange = (newBpm: number) => {
    setBpm(newBpm);
    if (isPlayingLoop) {
      soundEngine.stopFunkinBeat();
      soundEngine.startFunkinBeat(newBpm);
    }
  };

  return (
    <div className="min-h-[calc(100vh-65px)] bg-slate-950 text-white p-4 sm:p-6 select-none">
      <div className="max-w-5xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex items-center gap-3 bg-slate-900 border-4 border-yellow-400 p-6 rounded-2xl shadow-[6px_6px_0px_#000]">
          <div className="bg-emerald-500 p-3 rounded-xl border-2 border-black shadow-[2px_2px_0px_#000] transform -rotate-3">
            <Radio className="w-8 h-8 text-black" />
          </div>
          <div>
            <h2 className="text-3xl font-black text-yellow-400 uppercase italic tracking-wide">
              SOUND TEST & FUNKIN' SOUNDBOARD
            </h2>
            <p className="text-xs text-slate-300 font-mono">
              Test character voices, DJ scratch samples, and synthesize funky background beat loops!
            </p>
          </div>
        </div>

        {/* Voice Samples Pad */}
        <div className="bg-slate-900 border-4 border-black p-6 rounded-2xl shadow-[4px_4px_0px_#000] space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
            <Mic className="w-5 h-5 text-pink-400" />
            <h3 className="font-black text-xl text-yellow-300 italic uppercase">
              CHARACTER VOICE SAMPLES
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {[
              { id: 'bf_skeedoo', label: "Boyfriend 'Skeedoo!'", icon: '🧢', color: 'from-cyan-500 to-blue-600' },
              { id: 'go_pico', label: "Pico 'Go Pico Yeah!'", icon: '🔫', color: 'from-green-500 to-emerald-600' },
              { id: 'ugh', label: "Tankman 'Ugh!'", icon: '🪖', color: 'from-amber-500 to-yellow-600 text-black' },
              { id: 'whitty_scream', label: "Whitty Bomb Screech", icon: '💣', color: 'from-purple-600 to-indigo-700' },
              { id: 'game_over', label: "Game Over Drop", icon: '💀', color: 'from-rose-600 to-red-700' },
              { id: 'miss_scratch', label: "Vinyl Miss Scratch", icon: '🎧', color: 'from-slate-700 to-slate-800' },
            ].map((sample) => (
              <button
                key={sample.id}
                onClick={() => {
                  if (sample.id === 'miss_scratch') soundEngine.playNoteMiss();
                  else soundEngine.playSample(sample.id);
                }}
                className={`p-4 rounded-xl border-3 border-black bg-gradient-to-br ${sample.color} shadow-[3px_3px_0px_#000] active:translate-y-1 transform -skew-x-6 text-left transition group`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-3xl group-hover:scale-110 transition-transform">{sample.icon}</span>
                  <Volume2 className="w-5 h-5 opacity-80" />
                </div>
                <div className="font-black text-sm uppercase tracking-wider mt-2 italic">
                  {sample.label}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* DJ Funkin' Beat Loop Synthesizer */}
        <div className="bg-slate-900 border-4 border-black p-6 rounded-2xl shadow-[4px_4px_0px_#000] space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Disc className={`w-6 h-6 text-yellow-400 ${isPlayingLoop ? 'animate-spin' : ''}`} />
              <h3 className="font-black text-xl text-yellow-300 italic uppercase">
                FUNK BEAT LOOP SYNTHESIZER
              </h3>
            </div>

            <button
              onClick={toggleBeatLoop}
              className={`font-black text-xs px-5 py-2.5 rounded-xl border-2 border-black shadow-[3px_3px_0px_#000] active:translate-y-0.5 uppercase flex items-center gap-2 transition ${
                isPlayingLoop
                  ? 'bg-rose-600 text-white'
                  : 'bg-yellow-400 text-black hover:bg-yellow-300'
              }`}
            >
              {isPlayingLoop ? <Square className="w-4 h-4 fill-white" /> : <Play className="w-4 h-4 fill-black" />}
              {isPlayingLoop ? 'STOP BEAT' : 'START BEAT LOOP'}
            </button>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono font-bold text-slate-300">
              <span>TEMPO: {bpm} BPM</span>
              <span>CHIPTUNE DRUMS & BASSLINE</span>
            </div>
            <input
              type="range"
              min="90"
              max="180"
              value={bpm}
              onChange={(e) => handleBpmChange(Number(e.target.value))}
              className="w-full accent-yellow-400 cursor-pointer"
            />
          </div>
        </div>

      </div>
    </div>
  );
};
