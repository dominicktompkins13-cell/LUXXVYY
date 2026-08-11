import React, { useState } from 'react';
import { FnfModItem, EmbedType } from '../types';
import { soundEngine } from '../services/soundEngine';
import { X, Plus, Image as ImageIcon, Link as LinkIcon, Sparkles, Check, Info } from 'lucide-react';

interface AddGameModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddGame: (newGame: FnfModItem) => void;
}

export const AddGameModal: React.FC<AddGameModalProps> = ({
  isOpen,
  onClose,
  onAddGame,
}) => {
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [author, setAuthor] = useState('');
  const [description, setDescription] = useState('');
  const [thumbnail, setThumbnail] = useState('');
  const [category, setCategory] = useState<'official' | 'fan_mod' | 'full_conversion' | 'remix' | 'custom'>('fan_mod');
  const [embedType, setEmbedType] = useState<EmbedType>('iframe_game');
  const [embedUrl, setEmbedUrl] = useState('');
  const [tags, setTags] = useState('FNF, Playable, Mod');
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  // Preset image thumbnails for convenience
  const PRESET_THUMBNAILS = [
    { label: 'Neon DJ', url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&auto=format&fit=crop&q=80' },
    { label: 'Cyber Robot', url: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&auto=format&fit=crop&q=80' },
    { label: 'Retro Gaming', url: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=600&auto=format&fit=crop&q=80' },
    { label: 'Street Art', url: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&auto=format&fit=crop&q=80' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setErrorMsg('Please provide a game / mod title!');
      return;
    }

    const finalThumbnail = thumbnail.trim() || PRESET_THUMBNAILS[0].url;
    const formattedTags = tags.split(',').map((t) => t.trim()).filter(Boolean);

    const newMod: FnfModItem = {
      id: `custom_mod_${Date.now()}`,
      title: title.trim(),
      subtitle: subtitle.trim() || `By ${author.trim() || 'Community Creator'}`,
      author: author.trim() || 'Anonymous',
      description: description.trim() || 'A custom Friday Night Funkin game added by user.',
      thumbnail: finalThumbnail,
      category,
      embedType,
      embedUrl: embedUrl.trim() || undefined,
      rating: 5.0,
      views: 1,
      addedAt: new Date().toISOString().split('T')[0],
      isUserAdded: true,
      tags: formattedTags,
    };

    soundEngine.playMenuConfirm();
    onAddGame(newMod);
    onClose();

    // Reset form
    setTitle('');
    setSubtitle('');
    setAuthor('');
    setDescription('');
    setThumbnail('');
    setEmbedUrl('');
    setErrorMsg('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in select-none">
      <div className="bg-slate-900 border-4 border-yellow-400 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-[0_0_40px_rgba(250,204,21,0.3)] text-white p-6 relative">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b-2 border-slate-800 pb-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="bg-pink-600 p-2 rounded-lg border-2 border-black shadow-[2px_2px_0px_#000] transform -rotate-3">
              <Plus className="w-6 h-6 text-yellow-300 stroke-[3]" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-yellow-400 uppercase italic tracking-wide drop-shadow-[2px_2px_0px_#000]">
                ADD A NEW FNF GAME / MOD
              </h2>
              <p className="text-xs text-slate-300 font-mono">Import Scratch, Itch.io, Newgrounds, or Web FNF games to your library</p>
            </div>
          </div>

          <button
            onClick={() => {
              soundEngine.playMenuCancel();
              onClose();
            }}
            className="bg-slate-800 hover:bg-red-600 text-slate-300 hover:text-white p-2 rounded-lg border-2 border-black transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {errorMsg && (
          <div className="bg-red-500/20 border-2 border-red-500 text-red-200 p-3 rounded-xl mb-4 text-xs font-mono flex items-center gap-2">
            <Info className="w-4 h-4 text-red-400 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Title & Author */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-black uppercase tracking-wider text-yellow-400 mb-1">
                Game / Mod Title *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. VS Whitty V2, Sonic.EXE, Mario Mod"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-slate-950 border-2 border-slate-700 focus:border-yellow-400 rounded-xl px-3.5 py-2.5 text-sm font-semibold outline-none transition"
              />
            </div>

            <div>
              <label className="block text-xs font-black uppercase tracking-wider text-yellow-400 mb-1">
                Author / Modder Name
              </label>
              <input
                type="text"
                placeholder="e.g. Sock.clip, KadeDev, Team Funkin"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="w-full bg-slate-950 border-2 border-slate-700 focus:border-yellow-400 rounded-xl px-3.5 py-2.5 text-sm font-semibold outline-none transition"
              />
            </div>
          </div>

          {/* Subtitle & Category */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-black uppercase tracking-wider text-yellow-400 mb-1">
                Subtitle Tagline
              </label>
              <input
                type="text"
                placeholder="e.g. Full Bomb Week Crossover"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                className="w-full bg-slate-950 border-2 border-slate-700 focus:border-yellow-400 rounded-xl px-3.5 py-2.5 text-sm font-semibold outline-none transition"
              />
            </div>

            <div>
              <label className="block text-xs font-black uppercase tracking-wider text-yellow-400 mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full bg-slate-950 border-2 border-slate-700 focus:border-yellow-400 rounded-xl px-3.5 py-2.5 text-sm font-semibold outline-none transition"
              >
                <option value="fan_mod">Fan Mod / Custom Week</option>
                <option value="full_conversion">Full Conversion Game</option>
                <option value="remix">Remix / B-Side</option>
                <option value="official">Official Fan Port</option>
                <option value="custom">Custom Mod</option>
              </select>
            </div>
          </div>

          {/* Embed Type & URL */}
          <div className="border-2 border-yellow-400/40 bg-slate-950/80 p-4 rounded-xl space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-black uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
                <LinkIcon className="w-4 h-4" />
                Play Type & Embed Link
              </label>
              <span className="text-[10px] font-mono text-slate-400">Supports Web Games & iFrames</span>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setEmbedType('iframe_game')}
                className={`flex-1 py-2 text-xs font-extrabold rounded-lg border-2 uppercase transition ${
                  embedType === 'iframe_game'
                    ? 'bg-cyan-500 text-black border-black shadow-[2px_2px_0px_#000]'
                    : 'bg-slate-800 text-slate-300 border-slate-700'
                }`}
              >
                Web Embed / Scratch Game
              </button>
              <button
                type="button"
                onClick={() => setEmbedType('native_chart')}
                className={`flex-1 py-2 text-xs font-extrabold rounded-lg border-2 uppercase transition ${
                  embedType === 'native_chart'
                    ? 'bg-pink-500 text-white border-black shadow-[2px_2px_0px_#000]'
                    : 'bg-slate-800 text-slate-300 border-slate-700'
                }`}
              >
                Native FNF Engine
              </button>
            </div>

            {embedType === 'iframe_game' && (
              <div>
                <input
                  type="url"
                  placeholder="Paste Game Embed URL (e.g. Scratch embed, html5 game link, itch.io iframe)"
                  value={embedUrl}
                  onChange={(e) => setEmbedUrl(e.target.value)}
                  className="w-full bg-slate-900 border-2 border-slate-700 focus:border-cyan-400 rounded-xl px-3.5 py-2.5 text-xs font-mono outline-none transition"
                />
                <p className="text-[11px] text-slate-400 font-mono mt-1">
                  Example Scratch embed: <code className="text-cyan-300">https://scratch.mit.edu/projects/562142109/embed</code>
                </p>
              </div>
            )}
          </div>

          {/* Thumbnail Image URL & Presets */}
          <div>
            <label className="block text-xs font-black uppercase tracking-wider text-yellow-400 mb-1 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <ImageIcon className="w-4 h-4" />
                Cover / Thumbnail Image URL
              </span>
              <span className="text-[10px] text-slate-400 font-mono">Paste link or pick preset below</span>
            </label>
            <input
              type="url"
              placeholder="https://images.unsplash.com/photo-..."
              value={thumbnail}
              onChange={(e) => setThumbnail(e.target.value)}
              className="w-full bg-slate-950 border-2 border-slate-700 focus:border-yellow-400 rounded-xl px-3.5 py-2 text-xs font-mono outline-none transition"
            />

            <div className="flex flex-wrap items-center gap-2 mt-2">
              <span className="text-[11px] text-slate-400 font-mono">Quick Preset Cover Art:</span>
              {PRESET_THUMBNAILS.map((p) => (
                <button
                  type="button"
                  key={p.label}
                  onClick={() => setThumbnail(p.url)}
                  className={`text-[11px] font-bold px-2 py-0.5 rounded border transition ${
                    thumbnail === p.url
                      ? 'bg-yellow-400 text-black border-black'
                      : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-black uppercase tracking-wider text-yellow-400 mb-1">
              Mod Description
            </label>
            <textarea
              rows={2}
              placeholder="What makes this FNF game or mod awesome?"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-slate-950 border-2 border-slate-700 focus:border-yellow-400 rounded-xl px-3.5 py-2 text-xs font-medium outline-none transition"
            />
          </div>

          {/* Tags */}
          <div>
            <label className="block text-xs font-black uppercase tracking-wider text-yellow-400 mb-1">
              Tags (Comma separated)
            </label>
            <input
              type="text"
              placeholder="Full Week, Crossover, Hardcore, Fast BPM"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              className="w-full bg-slate-950 border-2 border-slate-700 focus:border-yellow-400 rounded-xl px-3.5 py-2 text-xs font-semibold outline-none transition"
            />
          </div>

          {/* Submit Action */}
          <div className="pt-4 border-t border-slate-800 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => {
                soundEngine.playMenuCancel();
                onClose();
              }}
              className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold px-4 py-2.5 rounded-xl border-2 border-black text-xs uppercase"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-300 hover:to-amber-400 text-black font-black px-6 py-2.5 rounded-xl border-2 border-black shadow-[3px_3px_0px_#000] active:translate-y-0.5 transform -skew-x-6 uppercase tracking-wider text-sm flex items-center gap-2 transition"
            >
              <Check className="w-5 h-5 stroke-[3]" />
              SAVE GAME TO VAULT
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
