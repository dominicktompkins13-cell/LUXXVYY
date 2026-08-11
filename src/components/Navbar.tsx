import React from 'react';
import { ViewMode, GameSettings } from '../types';
import { soundEngine } from '../services/soundEngine';
import { 
  Volume2, 
  VolumeX, 
  PlusCircle, 
  Gamepad2, 
  Sparkles, 
  Sliders, 
  Music, 
  PenTool, 
  Flame,
  ChevronLeft
} from 'lucide-react';

interface NavbarProps {
  currentView: ViewMode;
  onNavigate: (view: ViewMode) => void;
  onOpenAddModal: () => void;
  settings: GameSettings;
  onUpdateSettings: (newSettings: Partial<GameSettings>) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigate,
  onOpenAddModal,
  settings,
  onUpdateSettings,
}) => {
  const toggleMute = () => {
    const nextVol = settings.volume > 0 ? 0 : 0.8;
    onUpdateSettings({ volume: nextVol });
    soundEngine.setVolume(nextVol);
    soundEngine.playMenuScroll();
  };

  return (
    <header className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-md border-b-4 border-yellow-400 shadow-xl px-4 py-2 text-white select-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
        
        {/* Left: Brand Logo */}
        <div className="flex items-center gap-3">
          {currentView !== 'main_menu' && (
            <button
              id="nav-back-button"
              onClick={() => {
                soundEngine.playMenuCancel();
                onNavigate('main_menu');
              }}
              className="flex items-center gap-1 bg-yellow-400 hover:bg-yellow-300 text-black font-extrabold px-3 py-1.5 rounded-lg shadow-[3px_3px_0px_#000] active:translate-y-0.5 transform -skew-x-6 text-sm uppercase transition"
            >
              <ChevronLeft className="w-5 h-5 stroke-[3]" />
              <span className="hidden sm:inline">Menu</span>
            </button>
          )}

          <div 
            onClick={() => {
              soundEngine.playMenuConfirm();
              onNavigate('main_menu');
            }}
            className="cursor-pointer flex items-center gap-2 group"
          >
            <div className="bg-pink-600 border-2 border-black p-1.5 rounded-md shadow-[3px_3px_0px_#000] transform -rotate-3 group-hover:rotate-0 transition">
              <Flame className="w-6 h-6 text-yellow-300 fill-yellow-300 animate-pulse" />
            </div>
            <div>
              <h1 className="font-black text-xl sm:text-2xl tracking-wider text-yellow-400 font-sans uppercase drop-shadow-[2px_2px_0px_#000] italic">
                FRIDAY NIGHT FUNKIN' <span className="text-pink-500 font-normal text-xs sm:text-sm not-italic bg-black px-2 py-0.5 rounded border border-yellow-400 ml-1">CENTRAL</span>
              </h1>
            </div>
          </div>
        </div>

        {/* Center: Navigation Shortcuts */}
        <nav className="hidden lg:flex items-center gap-2">
          <button
            id="nav-games-mods"
            onClick={() => {
              soundEngine.playMenuScroll();
              onNavigate('games_mods');
            }}
            className={`flex items-center gap-1.5 font-black text-sm px-3 py-1.5 rounded-md transform -skew-x-6 transition border-2 border-black shadow-[2px_2px_0px_#000] ${
              currentView === 'games_mods' 
                ? 'bg-cyan-400 text-black scale-105' 
                : 'bg-slate-800 text-yellow-300 hover:bg-slate-700'
            }`}
          >
            <Gamepad2 className="w-4 h-4" />
            GAMES & MODS
          </button>

          <button
            id="nav-freeplay"
            onClick={() => {
              soundEngine.playMenuScroll();
              onNavigate('freeplay');
            }}
            className={`flex items-center gap-1.5 font-black text-sm px-3 py-1.5 rounded-md transform -skew-x-6 transition border-2 border-black shadow-[2px_2px_0px_#000] ${
              currentView === 'freeplay' 
                ? 'bg-pink-500 text-white scale-105' 
                : 'bg-slate-800 text-pink-300 hover:bg-slate-700'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            FREEPLAY
          </button>

          <button
            id="nav-chart-editor"
            onClick={() => {
              soundEngine.playMenuScroll();
              onNavigate('chart_editor');
            }}
            className={`flex items-center gap-1.5 font-black text-sm px-3 py-1.5 rounded-md transform -skew-x-6 transition border-2 border-black shadow-[2px_2px_0px_#000] ${
              currentView === 'chart_editor' 
                ? 'bg-purple-500 text-white scale-105' 
                : 'bg-slate-800 text-purple-300 hover:bg-slate-700'
            }`}
          >
            <PenTool className="w-4 h-4" />
            CHART MAKER
          </button>

          <button
            id="nav-sound-test"
            onClick={() => {
              soundEngine.playMenuScroll();
              onNavigate('sound_test');
            }}
            className={`flex items-center gap-1.5 font-black text-sm px-3 py-1.5 rounded-md transform -skew-x-6 transition border-2 border-black shadow-[2px_2px_0px_#000] ${
              currentView === 'sound_test' 
                ? 'bg-yellow-400 text-black scale-105' 
                : 'bg-slate-800 text-yellow-300 hover:bg-slate-700'
            }`}
          >
            <Music className="w-4 h-4" />
            SOUNDBOARD
          </button>
        </nav>

        {/* Right: Actions & Volume */}
        <div className="flex items-center gap-2">
          {/* Add Game / Mod Button */}
          <button
            id="add-custom-game-btn"
            onClick={() => {
              soundEngine.playMenuConfirm();
              onOpenAddModal();
            }}
            className="flex items-center gap-2 bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-400 hover:to-rose-500 text-white font-extrabold text-xs sm:text-sm px-3.5 py-1.5 rounded-lg border-2 border-black shadow-[3px_3px_0px_#000] active:translate-y-0.5 transform -skew-x-6 transition"
          >
            <PlusCircle className="w-4 h-4 text-yellow-300 stroke-[3]" />
            <span className="uppercase tracking-wider">Add Game / Mod</span>
          </button>

          {/* Options */}
          <button
            id="nav-options-btn"
            onClick={() => {
              soundEngine.playMenuScroll();
              onNavigate('options');
            }}
            className="bg-slate-800 hover:bg-slate-700 text-slate-200 p-2 rounded-lg border-2 border-black shadow-[2px_2px_0px_#000] transition"
            title="Game Options & Controls"
          >
            <Sliders className="w-5 h-5 text-yellow-400" />
          </button>

          {/* Mute/Volume Toggle */}
          <button
            id="nav-volume-btn"
            onClick={toggleMute}
            className="bg-slate-800 hover:bg-slate-700 p-2 rounded-lg border-2 border-black shadow-[2px_2px_0px_#000] text-yellow-400 transition"
            title={settings.volume > 0 ? "Mute Sound" : "Unmute Sound"}
          >
            {settings.volume > 0 ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5 text-red-400" />}
          </button>
        </div>

      </div>
    </header>
  );
};
