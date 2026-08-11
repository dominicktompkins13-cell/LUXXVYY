import React, { useState } from 'react';
import { FnfModItem, SongData } from '../types';
import { soundEngine } from '../services/soundEngine';
import { 
  Gamepad2, 
  Search, 
  Plus, 
  Play, 
  Star, 
  Eye, 
  Trash2, 
  Sparkles, 
  ExternalLink, 
  Tag, 
  CheckCircle2, 
  Flame,
  Globe
} from 'lucide-react';

interface GamesModsVaultProps {
  games: FnfModItem[];
  onSelectGameToPlay: (game: FnfModItem, song?: SongData) => void;
  onOpenAddModal: () => void;
  onDeleteGame: (id: string) => void;
}

export const GamesModsVault: React.FC<GamesModsVaultProps> = ({
  games,
  onSelectGameToPlay,
  onOpenAddModal,
  onDeleteGame,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  const filteredGames = games.filter((game) => {
    const matchesSearch = 
      game.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      game.subtitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      game.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
      game.tags.some((t) => t.toLowerCase().includes(searchTerm.toLowerCase()));

    if (categoryFilter === 'all') return matchesSearch;
    if (categoryFilter === 'user_added') return matchesSearch && game.isUserAdded;
    return matchesSearch && game.category === categoryFilter;
  });

  return (
    <div className="min-h-[calc(100vh-65px)] bg-slate-950 text-white p-4 sm:p-6 select-none">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 border-4 border-yellow-400 p-6 rounded-2xl shadow-[6px_6px_0px_#000]">
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-pink-600 text-white font-black text-xs px-2.5 py-0.5 rounded border border-black shadow-[1px_1px_0px_#000] uppercase">
                FRIDAY NIGHT FUNKIN' VAULT
              </span>
              <span className="text-xs text-yellow-300 font-mono italic">Play & Add Custom Mods</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-yellow-400 uppercase italic tracking-tight italic drop-shadow-[3px_3px_0px_#000] mt-1">
              GAMES & MODS LIBRARY
            </h2>
            <p className="text-sm text-slate-300 font-medium max-w-xl">
              Play iconic Friday Night Funkin' mods, official weeks, or add your own custom games via web embeds or JSON charts!
            </p>
          </div>

          <button
            id="add-mod-vault-cta"
            onClick={() => {
              soundEngine.playMenuConfirm();
              onOpenAddModal();
            }}
            className="self-start md:self-auto bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-400 hover:to-rose-500 text-white font-black text-sm px-6 py-3 rounded-xl border-3 border-black shadow-[4px_4px_0px_#000] active:translate-y-1 transform -skew-x-6 uppercase tracking-wider flex items-center gap-2 transition"
          >
            <Plus className="w-5 h-5 text-yellow-300 stroke-[3]" />
            ADD GAME / MOD
          </button>
        </div>

        {/* Filters & Search Toolbar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-slate-900/90 border-2 border-slate-800 p-3 rounded-xl">
          
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search games, mods, authors or tags..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-950 border-2 border-slate-800 focus:border-yellow-400 rounded-lg pl-9 pr-4 py-2 text-xs font-semibold outline-none transition"
            />
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            {[
              { id: 'all', label: 'ALL GAMES' },
              { id: 'official', label: 'OFFICIAL' },
              { id: 'fan_mod', label: 'FAN MODS' },
              { id: 'full_conversion', label: 'FULL GAMES' },
              { id: 'user_added', label: 'MY ADDED' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  soundEngine.playMenuScroll();
                  setCategoryFilter(tab.id);
                }}
                className={`text-xs font-black px-3 py-1.5 rounded-lg border-2 uppercase transition ${
                  categoryFilter === tab.id
                    ? 'bg-yellow-400 text-black border-black shadow-[2px_2px_0px_#000]'
                    : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white hover:bg-slate-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

        </div>

        {/* Games Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGames.map((game) => (
            <div
              key={game.id}
              className="bg-slate-900 border-4 border-black hover:border-yellow-400 rounded-2xl overflow-hidden shadow-[5px_5px_0px_#000] hover:shadow-[7px_7px_0px_#facc15] transition-all duration-300 flex flex-col justify-between group"
            >
              {/* Cover Image & Badges */}
              <div className="relative h-48 bg-black overflow-hidden border-b-4 border-black">
                <img
                  src={game.thumbnail}
                  alt={game.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                />
                
                <div className="absolute top-2 left-2 flex flex-wrap gap-1">
                  <span className="bg-black/90 text-yellow-400 text-[10px] font-black px-2 py-0.5 rounded border border-yellow-400 uppercase tracking-wider">
                    {game.category.replace('_', ' ')}
                  </span>
                  {game.isUserAdded && (
                    <span className="bg-pink-600 text-white text-[10px] font-black px-2 py-0.5 rounded border border-black uppercase flex items-center gap-1">
                      <Flame className="w-3 h-3 text-yellow-300 fill-yellow-300" />
                      ADDED BY YOU
                    </span>
                  )}
                </div>

                <div className="absolute bottom-2 right-2 bg-black/90 text-slate-200 text-[10px] font-mono font-bold px-2 py-0.5 rounded border border-slate-700 flex items-center gap-1">
                  {game.embedType === 'iframe_game' ? (
                    <>
                      <Globe className="w-3 h-3 text-cyan-400" />
                      Web Game / Embed
                    </>
                  ) : (
                    <>
                      <Gamepad2 className="w-3 h-3 text-pink-400" />
                      Native FNF Engine
                    </>
                  )}
                </div>
              </div>

              {/* Game Info Body */}
              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h3 className="font-black text-xl text-yellow-300 italic uppercase tracking-wide group-hover:text-yellow-400 transition">
                    {game.title}
                  </h3>
                  <p className="text-xs font-bold text-pink-400 mt-0.5">
                    {game.subtitle}
                  </p>
                  <p className="text-xs text-slate-300 font-medium line-clamp-2 mt-2 leading-relaxed">
                    {game.description}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1">
                  {game.tags.slice(0, 3).map((tag, i) => (
                    <span key={i} className="text-[10px] font-mono text-slate-400 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Rating & Action Row */}
                <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs text-slate-400 font-mono">
                    <span className="flex items-center gap-1 text-amber-400 font-bold">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      {game.rating}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Eye className="w-3.5 h-3.5" />
                      {(game.views / 1000).toFixed(1)}k
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {game.isUserAdded && (
                      <button
                        title="Delete Game"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (confirm(`Remove "${game.title}" from your vault?`)) {
                            soundEngine.playMenuCancel();
                            onDeleteGame(game.id);
                          }
                        }}
                        className="bg-slate-800 hover:bg-red-600 text-slate-400 hover:text-white p-2 rounded-lg border border-black transition"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}

                    <button
                      id={`play-game-${game.id}`}
                      onClick={() => {
                        soundEngine.playMenuConfirm();
                        onSelectGameToPlay(game);
                      }}
                      className="bg-yellow-400 hover:bg-yellow-300 text-black font-extrabold text-xs px-4 py-2 rounded-xl border-2 border-black shadow-[2px_2px_0px_#000] active:translate-y-0.5 transform -skew-x-6 uppercase flex items-center gap-1.5 transition"
                    >
                      <Play className="w-4 h-4 fill-black" />
                      PLAY NOW
                    </button>
                  </div>

                </div>

              </div>
            </div>
          ))}
        </div>

        {filteredGames.length === 0 && (
          <div className="bg-slate-900 border-2 border-dashed border-slate-700 rounded-2xl p-12 text-center text-slate-400 space-y-3">
            <Gamepad2 className="w-12 h-12 text-slate-600 mx-auto" />
            <h3 className="text-xl font-black text-yellow-400 uppercase">No Games Found</h3>
            <p className="text-xs max-w-md mx-auto">
              No FNF games matched your search criteria. You can add any game or mod using the button below!
            </p>
            <button
              onClick={onOpenAddModal}
              className="bg-pink-600 hover:bg-pink-500 text-white font-black text-xs px-4 py-2 rounded-xl border-2 border-black uppercase inline-flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              ADD GAME NOW
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
