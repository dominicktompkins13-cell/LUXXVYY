import React from 'react';
import { GameSettings, Keybinds } from '../types';
import { soundEngine } from '../services/soundEngine';
import { Sliders, Keyboard, Volume2, ArrowUpDown, ShieldAlert, Check } from 'lucide-react';

interface OptionsModalProps {
  settings: GameSettings;
  onUpdateSettings: (newSettings: Partial<GameSettings>) => void;
  onBack: () => void;
}

export const OptionsModal: React.FC<OptionsModalProps> = ({
  settings,
  onUpdateSettings,
  onBack,
}) => {
  const handleKeybindChange = (keyName: keyof Keybinds, val: string) => {
    onUpdateSettings({
      keybinds: {
        ...settings.keybinds,
        [keyName]: val,
      },
    });
  };

  return (
    <div className="min-h-[calc(100vh-65px)] bg-slate-950 text-white p-4 sm:p-6 select-none">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between bg-slate-900 border-4 border-yellow-400 p-6 rounded-2xl shadow-[6px_6px_0px_#000]">
          <div className="flex items-center gap-3">
            <div className="bg-slate-800 p-3 rounded-xl border-2 border-black shadow-[2px_2px_0px_#000]">
              <Sliders className="w-8 h-8 text-yellow-400" />
            </div>
            <div>
              <h2 className="text-3xl font-black text-yellow-400 uppercase italic tracking-wide">
                OPTIONS & CONTROLS
              </h2>
              <p className="text-xs text-slate-300 font-mono">
                Customize keybindings, scroll direction, ghost tapping, and sound levels
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              soundEngine.playMenuConfirm();
              onBack();
            }}
            className="bg-yellow-400 hover:bg-yellow-300 text-black font-black text-xs px-5 py-2.5 rounded-xl border-2 border-black shadow-[3px_3px_0px_#000] active:translate-y-0.5 uppercase"
          >
            SAVE & RETURN
          </button>
        </div>

        {/* Settings Form */}
        <div className="space-y-6">
          
          {/* Keybinds Settings */}
          <div className="bg-slate-900 border-4 border-black p-6 rounded-2xl shadow-[4px_4px_0px_#000] space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
              <Keyboard className="w-5 h-5 text-cyan-400" />
              <h3 className="font-black text-xl text-yellow-300 italic uppercase">
                KEYBINDINGS & CONTROLS
              </h3>
            </div>

            <div className="flex items-center justify-between bg-slate-950 p-3 rounded-xl border border-slate-800">
              <div>
                <div className="font-black text-sm uppercase text-white">DFJK Quick Mode</div>
                <div className="text-xs text-slate-400">Use D, F, J, K keys for Left, Down, Up, Right</div>
              </div>
              <button
                onClick={() => {
                  soundEngine.playMenuScroll();
                  onUpdateSettings({ dfjkMode: !settings.dfjkMode });
                }}
                className={`font-black text-xs px-4 py-2 rounded-lg border-2 border-black uppercase transition ${
                  settings.dfjkMode ? 'bg-cyan-400 text-black' : 'bg-slate-800 text-slate-400'
                }`}
              >
                {settings.dfjkMode ? 'ENABLED (DFJK)' : 'OFF (CUSTOM)'}
              </button>
            </div>

            {/* Custom Key Remap Inputs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
              {[
                { name: 'left' as keyof Keybinds, label: 'LEFT ⬅️', val: settings.keybinds.left },
                { name: 'down' as keyof Keybinds, label: 'DOWN ⬇️', val: settings.keybinds.down },
                { name: 'up' as keyof Keybinds, label: 'UP ⬆️', val: settings.keybinds.up },
                { name: 'right' as keyof Keybinds, label: 'RIGHT ➡️', val: settings.keybinds.right },
              ].map((k) => (
                <div key={k.name} className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-center">
                  <label className="block text-xs font-black uppercase text-yellow-400 mb-1">
                    {k.label}
                  </label>
                  <input
                    type="text"
                    maxLength={1}
                    value={k.val.toUpperCase()}
                    onChange={(e) => handleKeybindChange(k.name, e.target.value)}
                    className="w-full bg-slate-900 border-2 border-slate-700 text-center text-sm font-black text-cyan-300 py-1.5 rounded-lg outline-none uppercase"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Gameplay Preferences */}
          <div className="bg-slate-900 border-4 border-black p-6 rounded-2xl shadow-[4px_4px_0px_#000] space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
              <ArrowUpDown className="w-5 h-5 text-pink-400" />
              <h3 className="font-black text-xl text-yellow-300 italic uppercase">
                GAMEPLAY PREFERENCES
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center justify-between bg-slate-950 p-3 rounded-xl border border-slate-800">
                <div>
                  <div className="font-black text-sm uppercase text-white">Ghost Tapping</div>
                  <div className="text-xs text-slate-400">Don't penalize misses when tapping without notes</div>
                </div>
                <button
                  onClick={() => {
                    soundEngine.playMenuScroll();
                    onUpdateSettings({ ghostTapping: !settings.ghostTapping });
                  }}
                  className={`font-black text-xs px-4 py-2 rounded-lg border-2 border-black uppercase ${
                    settings.ghostTapping ? 'bg-emerald-400 text-black' : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {settings.ghostTapping ? 'ON' : 'OFF'}
                </button>
              </div>

              <div className="flex items-center justify-between bg-slate-950 p-3 rounded-xl border border-slate-800">
                <div>
                  <div className="font-black text-sm uppercase text-white">Scroll Direction</div>
                  <div className="text-xs text-slate-400">Up scroll or Down scroll notes highway</div>
                </div>
                <button
                  onClick={() => {
                    soundEngine.playMenuScroll();
                    onUpdateSettings({ scrollDirection: settings.scrollDirection === 'up' ? 'down' : 'up' });
                  }}
                  className="bg-purple-600 text-white font-black text-xs px-4 py-2 rounded-lg border-2 border-black uppercase"
                >
                  {settings.scrollDirection.toUpperCase()} SCROLL
                </button>
              </div>
            </div>
          </div>

          {/* Sound & Audio Sliders */}
          <div className="bg-slate-900 border-4 border-black p-6 rounded-2xl shadow-[4px_4px_0px_#000] space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
              <Volume2 className="w-5 h-5 text-yellow-400" />
              <h3 className="font-black text-xl text-yellow-300 italic uppercase">
                AUDIO VOLUME
              </h3>
            </div>

            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs font-mono font-bold text-slate-300 mb-1">
                  <span>MASTER VOLUME ({Math.round(settings.volume * 100)}%)</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={settings.volume}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    onUpdateSettings({ volume: val });
                    soundEngine.setVolume(val);
                  }}
                  className="w-full accent-yellow-400 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono font-bold text-slate-300 mb-1">
                  <span>SOUND EFFECTS VOLUME ({Math.round(settings.sfxVolume * 100)}%)</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={settings.sfxVolume}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    onUpdateSettings({ sfxVolume: val });
                    soundEngine.setSfxVolume(val);
                  }}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
