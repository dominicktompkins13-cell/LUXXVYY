import React, { useState } from 'react';
import { SongData, Difficulty } from '../types';
import { SAMPLE_SONGS } from '../data/defaultGames';
import { soundEngine } from '../services/soundEngine';
import { Sparkles, Play, Flame, Music, ShieldAlert } from 'lucide-react';

interface FreeplayProps {
  onSelectSongToPlay: (song: SongData) => void;
  onBackToMenu: () => void;
}

export const Freeplay: React.FC<FreeplayProps> = ({
  onSelectSongToPlay,
  onBackToMenu,
}) => {
  const songsList = Object.values(SAMPLE_SONGS);
  const [selectedSong, setSelectedSong] = useState<SongData>(songsList[0]);
  const [difficulty, setDifficulty] = useState<Difficulty>('hard');

  const handlePlay = (song: SongData) => {
    soundEngine.playMenuConfirm();
    onSelectSongToPlay({
      ...song,
      difficulty,
    });
  };

  return (
    <div className="min-h-[calc(100vh-65px)] bg-slate-950 text-white p-4 sm:p-6 select-none">
      <div className="max-w-5xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between bg-slate-900 border-4 border-pink-500 p-6 rounded-2xl shadow-[6px_6px_0px_#000]">
          <div className="flex items-center gap-3">
            <div className="bg-pink-600 p-3 rounded-xl border-2 border-black shadow-[2px_2px_0px_#000]">
              <Sparkles className="w-8 h-8 text-yellow-300" />
            </div>
            <div>
              <h2 className="text-3xl font-black text-yellow-400 uppercase italic tracking-wide">
                FREEPLAY SONG SELECTOR
              </h2>
              <p className="text-xs text-slate-300 font-mono">
                Pick any track directly and jump straight into the rhythm battle!
              </p>
            </div>
          </div>

          <button
            onClick={onBackToMenu}
            className="bg-slate-800 hover:bg-slate-700 text-white font-black text-xs px-4 py-2.5 rounded-xl border-2 border-black uppercase"
          >
            MENU
          </button>
        </div>

        {/* Difficulty Selection Bar */}
        <div className="bg-slate-900 border-2 border-slate-800 p-4 rounded-xl flex items-center justify-between gap-2">
          <span className="text-xs font-black text-yellow-400 uppercase tracking-widest font-mono">
            SELECT DIFFICULTY:
          </span>

          <div className="flex gap-2">
            {(['easy', 'normal', 'hard', 'extreme'] as Difficulty[]).map((d) => (
              <button
                key={d}
                onClick={() => {
                  soundEngine.playMenuScroll();
                  setDifficulty(d);
                }}
                className={`text-xs font-black px-4 py-2 rounded-lg border-2 uppercase transition ${
                  difficulty === d
                    ? 'bg-yellow-400 text-black border-black shadow-[2px_2px_0px_#000] scale-105'
                    : 'bg-slate-950 text-slate-400 border-slate-800 hover:bg-slate-800'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {/* Songs List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {songsList.map((song) => (
            <div
              key={song.id}
              onClick={() => handlePlay(song)}
              className="bg-slate-900 border-4 border-black hover:border-yellow-400 p-5 rounded-2xl shadow-[4px_4px_0px_#000] hover:shadow-[6px_6px_0px_#facc15] transition-all cursor-pointer flex items-center justify-between gap-4 group"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-purple-900 border-2 border-black flex items-center justify-center text-2xl shadow-[2px_2px_0px_#000]">
                  {song.opponent === 'dad' ? '🧔‍♂️' : song.opponent === 'skid_pump' ? '💀' : song.opponent === 'pico' ? '🔫' : '💣'}
                </div>

                <div>
                  <h3 className="font-black text-xl text-yellow-300 italic uppercase group-hover:text-yellow-400">
                    {song.title}
                  </h3>
                  <p className="text-xs text-pink-400 font-bold">
                    {song.subtitle}
                  </p>
                  <p className="text-[11px] text-slate-400 font-mono mt-0.5">
                    BPM {song.bpm} • Scroll Speed {song.speed}x
                  </p>
                </div>
              </div>

              <button className="bg-yellow-400 hover:bg-yellow-300 text-black font-extrabold text-xs px-4 py-2 rounded-xl border-2 border-black shadow-[2px_2px_0px_#000] uppercase flex items-center gap-1 shrink-0">
                <Play className="w-4 h-4 fill-black" />
                PLAY
              </button>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
