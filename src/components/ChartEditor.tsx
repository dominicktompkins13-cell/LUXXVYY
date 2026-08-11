import React, { useState } from 'react';
import { SongData, ChartNote, FnfModItem } from '../types';
import { soundEngine } from '../services/soundEngine';
import { PenTool, Play, Save, Trash2, Plus, Sparkles, Check, Music } from 'lucide-react';

interface ChartEditorProps {
  onTestPlaySong: (song: SongData) => void;
  onSaveChartToVault: (newMod: FnfModItem) => void;
}

export const ChartEditor: React.FC<ChartEditorProps> = ({
  onTestPlaySong,
  onSaveChartToVault,
}) => {
  const [songTitle, setSongTitle] = useState('Custom Beat');
  const [bpm, setBpm] = useState(130);
  const [speed, setSpeed] = useState(2.2);
  const [notes, setNotes] = useState<ChartNote[]>([
    { id: '1', time: 500, key: 4 },
    { id: '2', time: 1000, key: 5 },
    { id: '3', time: 1500, key: 6 },
    { id: '4', time: 2000, key: 7 },
  ]);
  const [selectedKey, setSelectedKey] = useState<number>(4); // Default BF Left
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Step grid (16 steps)
  const stepMs = (60 / bpm) * 1000 / 4; // 16th notes

  const toggleNoteAtStep = (stepIdx: number, keyIdx: number) => {
    soundEngine.playMenuScroll();
    const targetTime = Math.round(stepIdx * stepMs);

    // Check if note exists
    const existingIndex = notes.findIndex(
      (n) => n.key === keyIdx && Math.abs(n.time - targetTime) < 20
    );

    if (existingIndex !== -1) {
      // Remove
      setNotes((prev) => prev.filter((_, i) => i !== existingIndex));
    } else {
      // Add
      const newNote: ChartNote = {
        id: `chart_${Date.now()}_${Math.random()}`,
        time: targetTime,
        key: keyIdx,
      };
      setNotes((prev) => [...prev, newNote]);
    }
  };

  const handleTestPlay = () => {
    soundEngine.playMenuConfirm();
    const customSong: SongData = {
      id: `custom_song_${Date.now()}`,
      title: songTitle || 'Custom Chart',
      subtitle: 'Created in Funkin Chart Maker',
      bpm,
      speed,
      difficulty: 'hard',
      opponent: 'whitty',
      opponentName: 'Whitty Bomb',
      player: 'bf',
      gf: 'gf',
      bg: 'stage',
      notes: [...notes].sort((a, b) => a.time - b.time),
    };

    onTestPlaySong(customSong);
  };

  const handleSaveToVault = () => {
    soundEngine.playMenuConfirm();
    const customSong: SongData = {
      id: `custom_song_${Date.now()}`,
      title: songTitle || 'Custom Chart',
      subtitle: 'Created in Funkin Chart Maker',
      bpm,
      speed,
      difficulty: 'hard',
      opponent: 'whitty',
      opponentName: 'Whitty Bomb',
      player: 'bf',
      gf: 'gf',
      bg: 'stage',
      notes: [...notes].sort((a, b) => a.time - b.time),
    };

    const newMod: FnfModItem = {
      id: `custom_mod_${Date.now()}`,
      title: songTitle || 'Custom Chart Mod',
      subtitle: `BPM ${bpm} • Custom Step Map`,
      description: `A custom user-created chart made inside Friday Night Funkin' Central Chart Maker with ${notes.length} note steps!`,
      thumbnail: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&auto=format&fit=crop&q=80',
      author: 'You (Custom Maker)',
      category: 'custom',
      embedType: 'native_chart',
      songs: [customSong],
      rating: 5.0,
      views: 10,
      addedAt: new Date().toISOString().split('T')[0],
      isUserAdded: true,
      tags: ['Custom Chart', 'Chart Maker', 'User Created'],
    };

    onSaveChartToVault(newMod);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="min-h-[calc(100vh-65px)] bg-slate-950 text-white p-4 sm:p-6 select-none">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 border-4 border-purple-500 p-6 rounded-2xl shadow-[6px_6px_0px_#000]">
          <div className="flex items-center gap-3">
            <div className="bg-purple-600 p-3 rounded-xl border-2 border-black shadow-[2px_2px_0px_#000] transform -rotate-3">
              <PenTool className="w-8 h-8 text-yellow-300" />
            </div>
            <div>
              <h2 className="text-3xl font-black text-yellow-400 uppercase italic tracking-wide">
                FUNKIN' CHART MAKER & EDITOR
              </h2>
              <p className="text-xs text-slate-300 font-mono">
                Place rhythm notes on 16-step measures, adjust BPM & speed, and save your custom chart!
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleTestPlay}
              className="bg-yellow-400 hover:bg-yellow-300 text-black font-black text-xs px-4 py-2.5 rounded-xl border-2 border-black shadow-[3px_3px_0px_#000] active:translate-y-0.5 transform -skew-x-6 uppercase flex items-center gap-1.5 transition"
            >
              <Play className="w-4 h-4 fill-black" />
              TEST PLAY CHART
            </button>

            <button
              onClick={handleSaveToVault}
              className="bg-pink-600 hover:bg-pink-500 text-white font-black text-xs px-4 py-2.5 rounded-xl border-2 border-black shadow-[3px_3px_0px_#000] active:translate-y-0.5 transform -skew-x-6 uppercase flex items-center gap-1.5 transition"
            >
              <Save className="w-4 h-4" />
              SAVE TO VAULT
            </button>
          </div>
        </div>

        {savedSuccess && (
          <div className="bg-emerald-500/20 border-2 border-emerald-500 text-emerald-200 p-3 rounded-xl text-xs font-mono flex items-center gap-2 animate-bounce">
            <Check className="w-4 h-4 text-emerald-400" />
            <span>Success! Chart saved to your Games & Mods Vault.</span>
          </div>
        )}

        {/* Chart Settings Toolbar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-900 border-2 border-slate-800 p-4 rounded-xl">
          <div>
            <label className="block text-xs font-black uppercase tracking-wider text-yellow-400 mb-1">
              Song Title
            </label>
            <input
              type="text"
              value={songTitle}
              onChange={(e) => setSongTitle(e.target.value)}
              className="w-full bg-slate-950 border-2 border-slate-700 focus:border-purple-400 rounded-xl px-3 py-2 text-xs font-semibold outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-black uppercase tracking-wider text-yellow-400 mb-1">
              BPM ({bpm})
            </label>
            <input
              type="range"
              min="80"
              max="220"
              value={bpm}
              onChange={(e) => setBpm(Number(e.target.value))}
              className="w-full accent-yellow-400 cursor-pointer"
            />
          </div>

          <div>
            <label className="block text-xs font-black uppercase tracking-wider text-yellow-400 mb-1">
              Scroll Speed ({speed}x)
            </label>
            <input
              type="range"
              min="1.0"
              max="3.5"
              step="0.1"
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>
        </div>

        {/* 16-Step Grid Editor Table */}
        <div className="bg-slate-900 border-4 border-black p-4 rounded-2xl shadow-[4px_4px_0px_#000] overflow-x-auto space-y-3">
          <div className="flex items-center justify-between text-xs font-mono font-bold text-slate-400 border-b border-slate-800 pb-2">
            <span>RHYTHM STEP GRID (16 MEASURES)</span>
            <span className="text-yellow-400">Total Notes: {notes.length}</span>
          </div>

          {/* Column Headers */}
          <div className="grid grid-cols-9 gap-1 text-[11px] font-black uppercase font-mono text-center">
            <div className="bg-slate-950 py-1 rounded text-slate-500">Step #</div>
            <div className="bg-purple-950 text-purple-300 py-1 rounded">Opp Left ⬅️</div>
            <div className="bg-cyan-950 text-cyan-300 py-1 rounded">Opp Down ⬇️</div>
            <div className="bg-green-950 text-green-300 py-1 rounded">Opp Up ⬆️</div>
            <div className="bg-red-950 text-red-300 py-1 rounded">Opp Right ➡️</div>
            <div className="bg-purple-900 text-purple-200 py-1 rounded">BF Left ⬅️</div>
            <div className="bg-cyan-900 text-cyan-200 py-1 rounded">BF Down ⬇️</div>
            <div className="bg-green-900 text-green-200 py-1 rounded">BF Up ⬆️</div>
            <div className="bg-red-900 text-red-200 py-1 rounded">BF Right ➡️</div>
          </div>

          {/* 16 Grid Rows */}
          <div className="space-y-1.5 max-h-[500px] overflow-y-auto pr-1">
            {Array.from({ length: 16 }).map((_, stepIdx) => {
              const targetTime = Math.round(stepIdx * stepMs);

              return (
                <div key={stepIdx} className="grid grid-cols-9 gap-1 items-center font-mono text-xs">
                  <div className="bg-slate-950 py-2 text-center text-slate-400 font-bold rounded">
                    {stepIdx + 1} ({targetTime}ms)
                  </div>

                  {/* 8 Key Slots (0..3 for Opponent, 4..7 for BF) */}
                  {Array.from({ length: 8 }).map((_, keyIdx) => {
                    const hasNote = notes.some(
                      (n) => n.key === keyIdx && Math.abs(n.time - targetTime) < 20
                    );

                    return (
                      <button
                        key={keyIdx}
                        onClick={() => toggleNoteAtStep(stepIdx, keyIdx)}
                        className={`h-9 rounded-lg border transition flex items-center justify-center font-black ${
                          hasNote
                            ? keyIdx < 4
                              ? 'bg-red-500 text-white border-black scale-105 shadow-[2px_2px_0px_#000]'
                              : 'bg-yellow-400 text-black border-black scale-105 shadow-[2px_2px_0px_#000]'
                            : 'bg-slate-950/60 border-slate-800 hover:bg-slate-800'
                        }`}
                      >
                        {hasNote ? '🎵' : '+'}
                      </button>
                    );
                  })}
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </div>
  );
};
