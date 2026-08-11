import React, { useState } from 'react';
import { FnfModItem } from '../types';
import { soundEngine } from '../services/soundEngine';
import { Maximize2, RotateCcw, ChevronLeft, Globe, Star, Info, ExternalLink, ShieldCheck } from 'lucide-react';

interface GameEmbedPlayerProps {
  game: FnfModItem;
  onBack: () => void;
}

export const GameEmbedPlayer: React.FC<GameEmbedPlayerProps> = ({
  game,
  onBack,
}) => {
  const [iframeKey, setIframeKey] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const handleReload = () => {
    soundEngine.playMenuScroll();
    setIframeKey((prev) => prev + 1);
  };

  const toggleFullscreen = () => {
    const elem = document.getElementById('embed-player-container');
    if (elem) {
      if (!document.fullscreenElement) {
        elem.requestFullscreen().catch((err) => console.error(err));
        setIsFullscreen(true);
      } else {
        document.exitFullscreen().catch((err) => console.error(err));
        setIsFullscreen(false);
      }
    }
  };

  return (
    <div 
      id="embed-player-container"
      className="min-h-[calc(100vh-65px)] bg-[#0c0c0c] text-white flex flex-col justify-between p-4 sm:p-6 select-none"
    >
      <div className="max-w-6xl mx-auto w-full space-y-4">
        
        {/* Top Player Control Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-[#111] border-2 border-[#222] p-4 rounded-xl shadow-[0_4px_20px_rgba(255,0,85,0.15)]">
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                soundEngine.playMenuCancel();
                onBack();
              }}
              className="bg-[#ff0055] hover:bg-[#e0004c] text-white font-extrabold px-3 py-1.5 rounded border border-white/20 shadow-[2px_2px_0px_#00ffff] active:translate-y-0.5 transform -skew-x-6 text-xs uppercase transition flex items-center gap-1"
            >
              <ChevronLeft className="w-4 h-4 stroke-[3]" />
              Vault
            </button>

            <div>
              <div className="flex items-center gap-2">
                <span className="bg-[#00ffff] text-black font-black text-[10px] px-2 py-0.5 rounded border border-black uppercase font-mono">
                  WEB EMBED PLAYER
                </span>
                <span className="text-xs text-[#ff0055] font-mono italic">By {game.author}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white uppercase italic tracking-wider mt-0.5">
                {game.title}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleReload}
              className="bg-[#1a1a1a] hover:bg-[#252525] text-slate-200 font-bold px-3 py-1.5 rounded border border-[#333] text-xs uppercase flex items-center gap-1.5 transition"
              title="Reload Game"
            >
              <RotateCcw className="w-4 h-4 text-[#00ffff]" />
              Reload
            </button>

            <button
              onClick={toggleFullscreen}
              className="bg-[#ff0055] hover:bg-[#e0004c] text-white font-black px-3.5 py-1.5 rounded border border-black shadow-[2px_2px_0px_#00ffff] text-xs uppercase flex items-center gap-1.5 transition"
            >
              <Maximize2 className="w-4 h-4" />
              Fullscreen
            </button>
          </div>
        </div>

        {/* Embedded Iframe Container */}
        <div className="relative w-full aspect-video bg-black border-4 border-[#222] rounded-xl overflow-hidden shadow-[0_0_50px_rgba(255,0,85,0.2)]">
          {game.embedUrl ? (
            <iframe
              key={iframeKey}
              src={game.embedUrl}
              title={game.title}
              allow="autoplay; cross-origin-isolated; gamepad; fullscreen; keyboard"
              allowFullScreen
              scrolling="no"
              className="w-full h-full border-0"
            />
          ) : (
            <div className="flex flex-col items-center justify-center h-full p-8 text-center space-y-4">
              <Globe className="w-16 h-16 text-[#00ffff] animate-pulse" />
              <h3 className="text-xl font-black text-white uppercase">External Game URL Needed</h3>
              <p className="text-xs text-slate-400 max-w-md">
                This custom mod was configured without a direct embed link. You can edit the game or open the external link below!
              </p>
            </div>
          )}
        </div>

        {/* Game Details Card */}
        <div className="bg-[#111] border border-[#222] border-l-4 border-l-[#ff0055] p-5 rounded-r-xl space-y-3">
          <div className="flex items-center justify-between border-b border-[#222] pb-2">
            <span className="text-xs font-black text-[#ff0055] uppercase tracking-widest flex items-center gap-1.5">
              <Info className="w-4 h-4 text-[#00ffff]" />
              GAME INFORMATION & INSTRUCTIONS
            </span>
            <span className="text-xs text-slate-400 font-mono">Use Arrow Keys / DFJK to play</span>
          </div>

          <p className="text-xs text-slate-300 font-medium leading-relaxed">
            {game.description}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400 font-mono pt-2">
            <div className="flex items-center gap-2">
              <span className="text-[#00ffff] font-bold flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-[#00ffff]" />
                Rating: {game.rating} / 5.0
              </span>
              <span>•</span>
              <span>Category: {game.category.toUpperCase()}</span>
            </div>

            {game.embedUrl && (
              <a
                href={game.embedUrl}
                target="_blank"
                rel="noreferrer"
                className="text-[#ff0055] hover:text-[#ff3377] font-bold underline flex items-center gap-1"
              >
                <span>Open Direct Game Link</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
