import React, { useState } from 'react';
import { WeekData, SongData } from '../types';
import { OFFICIAL_WEEKS } from '../data/defaultGames';
import { soundEngine } from '../services/soundEngine';
import { Play, Mic, ShieldCheck, ChevronRight, ChevronLeft, Flame, Sparkles } from 'lucide-react';

interface StoryModeProps {
  onSelectSongToPlay: (song: SongData) => void;
  onBackToMenu: () => void;
}

export const StoryMode: React.FC<StoryModeProps> = ({
  onSelectSongToPlay,
  onBackToMenu,
}) => {
  const [activeWeekIndex, setActiveWeekIndex] = useState(0);
  const activeWeek = OFFICIAL_WEEKS[activeWeekIndex];

  const handleNextWeek = () => {
    soundEngine.playMenuScroll();
    setActiveWeekIndex((prev) => (prev < OFFICIAL_WEEKS.length - 1 ? prev + 1 : 0));
  };

  const handlePrevWeek = () => {
    soundEngine.playMenuScroll();
    setActiveWeekIndex((prev) => (prev > 0 ? prev - 1 : OFFICIAL_WEEKS.length - 1));
  };

  return (
    <div className="min-h-[calc(100vh-65px)] bg-slate-950 text-white p-4 sm:p-6 select-none flex flex-col justify-between">
      <div className="max-w-5xl mx-auto w-full space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between bg-slate-900 border-4 border-yellow-400 p-6 rounded-2xl shadow-[6px_6px_0px_#000]">
          <div className="flex items-center gap-3">
            <div className="bg-yellow-400 p-3 rounded-xl border-2 border-black shadow-[2px_2px_0px_#000] text-black">
              <Mic className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-3xl font-black text-yellow-400 uppercase italic tracking-wide">
                STORY MODE
              </h2>
              <p className="text-xs text-slate-300 font-mono">
                Battle official Friday Night Funkin' opponents week by week!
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

        {/* Week Selector Carousel */}
        <div className="relative bg-slate-900 border-4 border-black p-6 rounded-2xl shadow-[6px_6px_0px_#000] space-y-6">
          
          <div className="flex items-center justify-between">
            <button
              onClick={handlePrevWeek}
              className="bg-yellow-400 hover:bg-yellow-300 text-black p-3 rounded-2xl border-2 border-black shadow-[3px_3px_0px_#000] active:translate-y-0.5 transition"
            >
              <ChevronLeft className="w-8 h-8 stroke-[3]" />
            </button>

            <div className="text-center">
              <span className="bg-pink-600 text-white font-black text-xs px-3 py-1 rounded border border-black uppercase font-mono">
                {activeWeek.title}
              </span>
              <h3 className="text-2xl sm:text-4xl font-black text-yellow-300 italic uppercase mt-2">
                VS {activeWeek.opponentName}
              </h3>
            </div>

            <button
              onClick={handleNextWeek}
              className="bg-yellow-400 hover:bg-yellow-300 text-black p-3 rounded-2xl border-2 border-black shadow-[3px_3px_0px_#000] active:translate-y-0.5 transition"
            >
              <ChevronRight className="w-8 h-8 stroke-[3]" />
            </button>
          </div>

          {/* Week Banner & Tracks */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center bg-black/60 p-4 rounded-xl border-2 border-slate-800">
            <div className="h-56 rounded-xl overflow-hidden border-2 border-black">
              <img 
                src={activeWeek.bannerImage}
                alt={activeWeek.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-4">
              <h4 className="font-black text-lg text-cyan-300 uppercase italic border-b border-slate-800 pb-2">
                WEEK TRACK LIST:
              </h4>

              <div className="space-y-2">
                {activeWeek.songs.map((song, idx) => (
                  <div
                    key={song.id}
                    onClick={() => {
                      soundEngine.playMenuConfirm();
                      onSelectSongToPlay(song);
                    }}
                    className="p-3 bg-slate-900 border-2 border-black hover:border-yellow-400 rounded-xl flex items-center justify-between cursor-pointer group shadow-[2px_2px_0px_#000] transition"
                  >
                    <div>
                      <div className="font-black text-sm text-yellow-300 uppercase italic group-hover:text-yellow-400">
                        {idx + 1}. {song.title}
                      </div>
                      <div className="text-[11px] text-slate-400 font-mono">
                        BPM: {song.bpm} • Speed: {song.speed}x
                      </div>
                    </div>

                    <button className="bg-yellow-400 text-black font-black text-xs px-3 py-1.5 rounded-lg border border-black uppercase flex items-center gap-1">
                      <Play className="w-3.5 h-3.5 fill-black" />
                      PLAY
                    </button>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
