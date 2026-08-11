import React, { useState, useEffect } from 'react';
import { ViewMode } from '../types';
import { soundEngine } from '../services/soundEngine';
import { Gamepad2, Sparkles, PenTool, Music, Sliders, Mic, ShieldCheck, Heart } from 'lucide-react';

interface MainMenuProps {
  onNavigate: (view: ViewMode) => void;
  onOpenAddModal: () => void;
  gamesCount: number;
}

export const MainMenu: React.FC<MainMenuProps> = ({
  onNavigate,
  onOpenAddModal,
  gamesCount,
}) => {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const menuItems = [
    {
      id: 'games_mods' as ViewMode,
      label: 'GAMES & MODS VAULT',
      subtitle: `${gamesCount} Playable FNF Games & Custom Mods`,
      icon: Gamepad2,
      color: 'from-pink-500 to-rose-600',
      badge: 'ADD YOUR OWN',
    },
    {
      id: 'story_mode' as ViewMode,
      label: 'STORY MODE',
      subtitle: 'Play through Weeks 1 - 7 with Boyfriend',
      icon: Mic,
      color: 'from-yellow-400 to-amber-500 text-black',
      badge: 'OFFICIAL',
    },
    {
      id: 'freeplay' as ViewMode,
      label: 'FREEPLAY MODE',
      subtitle: 'Select any track & set custom difficulty',
      icon: Sparkles,
      color: 'from-cyan-400 to-blue-500 text-black',
      badge: 'QUICK MATCH',
    },
    {
      id: 'chart_editor' as ViewMode,
      label: 'CHART MAKER',
      subtitle: 'Build custom rhythm charts & step maps',
      icon: PenTool,
      color: 'from-purple-500 to-indigo-600',
      badge: 'STUDIO',
    },
    {
      id: 'sound_test' as ViewMode,
      label: 'SOUNDBOARD',
      subtitle: 'Voices, samples & DJ rhythm beat loops',
      icon: Music,
      color: 'from-emerald-400 to-teal-500 text-black',
      badge: 'AUDIO',
    },
    {
      id: 'options' as ViewMode,
      label: 'OPTIONS & CONTROLS',
      subtitle: 'Remap DFJK / Arrow keybinds, Downscroll',
      icon: Sliders,
      color: 'from-slate-700 to-slate-800',
      badge: 'SETTINGS',
    },
  ];

  // Handle keyboard up/down/enter navigation like official FNF
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        soundEngine.playMenuScroll();
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : menuItems.length - 1));
      } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        soundEngine.playMenuScroll();
        setSelectedIndex((prev) => (prev < menuItems.length - 1 ? prev + 1 : 0));
      } else if (e.key === 'Enter') {
        soundEngine.playMenuConfirm();
        onNavigate(menuItems[selectedIndex].id);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, menuItems, onNavigate]);

  return (
    <div className="relative min-h-[calc(100vh-65px)] bg-slate-950 text-white overflow-hidden flex flex-col justify-between select-none">
      
      {/* Background Animated Retro Grid & Funkin Flash */}
      <div className="absolute inset-0 bg-[radial-gradient(#ec4899_1px,transparent_1px)] [background-size:24px_24px] opacity-15 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-purple-950/40 via-slate-950/80 to-slate-950 pointer-events-none" />

      {/* Main Content Area */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 py-8 w-full flex flex-col items-center">
        
        {/* Banner Hero Display */}
        <div className="w-full relative rounded-2xl overflow-hidden border-4 border-yellow-400 shadow-[0_0_30px_rgba(250,204,21,0.3)] bg-black mb-8 transform -skew-y-1">
          <img 
            src="/src/assets/images/fnf_hero_banner_1786415252168.jpg" 
            alt="Friday Night Funkin Official Banner"
            referrerPolicy="no-referrer"
            className="w-full h-48 sm:h-64 object-cover opacity-90 hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent flex flex-col justify-end p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="bg-yellow-400 text-black text-xs font-black px-2.5 py-1 rounded uppercase tracking-widest font-mono border border-black shadow-[2px_2px_0px_#000]">
                  Official Style FNF Portal
                </span>
                <h2 className="text-3xl sm:text-5xl font-black text-yellow-300 uppercase tracking-tight italic drop-shadow-[3px_3px_0px_#000] mt-2">
                  GET FUNKIN' ON FRIDAY NIGHT!
                </h2>
                <p className="text-slate-200 text-sm sm:text-base max-w-xl font-medium mt-1 drop-shadow-md">
                  Play official tracks, explore community mods, build custom charts, or add your own games!
                </p>
              </div>

              <button
                id="hero-add-game-cta"
                onClick={() => {
                  soundEngine.playMenuConfirm();
                  onOpenAddModal();
                }}
                className="bg-pink-500 hover:bg-pink-400 text-white font-black text-sm px-5 py-3 rounded-xl border-3 border-black shadow-[4px_4px_0px_#000] active:translate-y-1 transform -skew-x-6 uppercase tracking-wider flex items-center gap-2 transition"
              >
                <Sparkles className="w-5 h-5 text-yellow-300 animate-spin" />
                Add Your Game / Mod Now
              </button>
            </div>
          </div>
        </div>

        {/* Funkin Title Menu Buttons Stack */}
        <div className="w-full max-w-2xl flex flex-col gap-3.5 my-2">
          {menuItems.map((item, idx) => {
            const isSelected = selectedIndex === idx;
            const IconComponent = item.icon;

            return (
              <div
                key={item.id}
                onMouseEnter={() => {
                  if (selectedIndex !== idx) {
                    soundEngine.playMenuScroll();
                    setSelectedIndex(idx);
                  }
                }}
                onClick={() => {
                  soundEngine.playMenuConfirm();
                  onNavigate(item.id);
                }}
                className={`relative group cursor-pointer p-4 rounded-xl border-4 transition-all duration-200 transform ${
                  isSelected
                    ? 'border-yellow-400 bg-slate-900 translate-x-3 scale-[1.02] shadow-[6px_6px_0px_#facc15]'
                    : 'border-black bg-slate-900/90 hover:border-slate-500 shadow-[4px_4px_0px_#000]'
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-lg border-2 border-black bg-gradient-to-br ${item.color} shadow-[2px_2px_0px_#000] transform -rotate-3`}>
                      <IconComponent className="w-7 h-7" />
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className={`font-black text-lg sm:text-2xl tracking-wider uppercase italic ${
                          isSelected ? 'text-yellow-400' : 'text-white'
                        }`}>
                          {item.label}
                        </h3>
                        {item.badge && (
                          <span className="text-[10px] font-black bg-pink-600 text-white px-2 py-0.5 rounded uppercase border border-black shadow-[1px_1px_0px_#000]">
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm text-slate-400 font-medium">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>

                  {isSelected && (
                    <div className="hidden sm:flex items-center gap-1 text-yellow-400 font-mono text-xs font-bold animate-pulse pr-2">
                      <span>PRESS ENTER [↵]</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Character Showcase Bar */}
        <div className="w-full mt-10 rounded-2xl border-4 border-black bg-slate-900/80 p-4 shadow-[4px_4px_0px_#000]">
          <div className="flex items-center justify-between mb-3 border-b border-slate-800 pb-2">
            <span className="text-xs font-black text-yellow-400 uppercase tracking-widest flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              FEATURING ICONIC FNF OPPONENTS & MOD CHARACTERS
            </span>
            <span className="text-xs text-slate-400 font-mono">100% NO AI-SLOP • OFFICIAL AESTHETICS</span>
          </div>

          <div className="rounded-xl overflow-hidden border-2 border-black">
            <img 
              src="/src/assets/images/fnf_opponents_art_1786415268806.jpg" 
              alt="Friday Night Funkin Character Lineup"
              referrerPolicy="no-referrer"
              className="w-full h-36 sm:h-44 object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>

      </div>

      {/* Footer Info Strip */}
      <footer className="relative z-10 bg-slate-900 border-t-2 border-black py-3 px-4 text-center text-xs text-slate-400 font-mono flex flex-col sm:flex-row items-center justify-between gap-2 max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-2">
          <Heart className="w-4 h-4 text-pink-500 fill-pink-500" />
          <span>Made for Friday Night Funkin' fans worldwide</span>
        </div>
        <div className="flex items-center gap-4 text-slate-300">
          <span>Use <kbd className="bg-black px-1.5 py-0.5 rounded text-yellow-400 border border-slate-700">↑</kbd> <kbd className="bg-black px-1.5 py-0.5 rounded text-yellow-400 border border-slate-700">↓</kbd> to Navigate</span>
          <span><kbd className="bg-black px-1.5 py-0.5 rounded text-yellow-400 border border-slate-700">ENTER</kbd> to Select</span>
        </div>
      </footer>

    </div>
  );
};
