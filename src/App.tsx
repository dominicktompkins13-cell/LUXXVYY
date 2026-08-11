import React, { useState, useEffect } from 'react';
import { ViewMode, FnfModItem, SongData, GameSettings } from './types';
import { getSavedGames, saveGamesList, SAMPLE_SONGS } from './data/defaultGames';
import { soundEngine } from './services/soundEngine';
import { Navbar } from './components/Navbar';
import { MainMenu } from './components/MainMenu';
import { GamesModsVault } from './components/GamesModsVault';
import { AddGameModal } from './components/AddGameModal';
import { RhythmEngine } from './components/RhythmEngine';
import { GameEmbedPlayer } from './components/GameEmbedPlayer';
import { ChartEditor } from './components/ChartEditor';
import { SoundTest } from './components/SoundTest';
import { OptionsModal } from './components/OptionsModal';
import { StoryMode } from './components/StoryMode';
import { Freeplay } from './components/Freeplay';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewMode>('main_menu');
  const [games, setGames] = useState<FnfModItem[]>([]);
  const [selectedGame, setSelectedGame] = useState<FnfModItem | null>(null);
  const [selectedSong, setSelectedSong] = useState<SongData | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const [settings, setSettings] = useState<GameSettings>({
    keybinds: { left: 'a', down: 's', up: 'w', right: 'd' },
    scrollDirection: 'up',
    ghostTapping: true,
    volume: 0.8,
    sfxVolume: 0.9,
    noteSplash: true,
    dfjkMode: true,
  });

  // Load games list from LocalStorage
  useEffect(() => {
    const loaded = getSavedGames();
    setGames(loaded);
  }, []);

  const handleUpdateSettings = (newSettings: Partial<GameSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  };

  const handleAddGame = (newGame: FnfModItem) => {
    const updated = [newGame, ...games];
    setGames(updated);
    saveGamesList(updated);
  };

  const handleDeleteGame = (gameId: string) => {
    const updated = games.filter((g) => g.id !== gameId);
    setGames(updated);
    saveGamesList(updated);
  };

  const handleSelectGameToPlay = (game: FnfModItem, song?: SongData) => {
    setSelectedGame(game);
    if (game.embedType === 'iframe_game') {
      setCurrentView('game_player');
    } else {
      const activeSong = song || (game.songs && game.songs.length > 0 ? game.songs[0] : SAMPLE_SONGS.bopeebo);
      setSelectedSong(activeSong);
      setCurrentView('game_player');
    }
  };

  const handleSelectSongDirect = (song: SongData) => {
    setSelectedSong(song);
    setSelectedGame(null);
    setCurrentView('game_player');
  };

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-100 flex flex-col">
      {/* Top Header */}
      <Navbar
        currentView={currentView}
        onNavigate={(view) => setCurrentView(view)}
        onOpenAddModal={() => setIsAddModalOpen(true)}
        settings={settings}
        onUpdateSettings={handleUpdateSettings}
      />

      {/* Main View Router */}
      <main className="flex-1">
        {currentView === 'main_menu' && (
          <MainMenu
            onNavigate={(view) => setCurrentView(view)}
            onOpenAddModal={() => setIsAddModalOpen(true)}
            gamesCount={games.length}
          />
        )}

        {currentView === 'games_mods' && (
          <GamesModsVault
            games={games}
            onSelectGameToPlay={handleSelectGameToPlay}
            onOpenAddModal={() => setIsAddModalOpen(true)}
            onDeleteGame={handleDeleteGame}
          />
        )}

        {currentView === 'story_mode' && (
          <StoryMode
            onSelectSongToPlay={handleSelectSongDirect}
            onBackToMenu={() => setCurrentView('main_menu')}
          />
        )}

        {currentView === 'freeplay' && (
          <Freeplay
            onSelectSongToPlay={handleSelectSongDirect}
            onBackToMenu={() => setCurrentView('main_menu')}
          />
        )}

        {currentView === 'game_player' && (
          selectedGame && selectedGame.embedType === 'iframe_game' ? (
            <GameEmbedPlayer
              game={selectedGame}
              onBack={() => setCurrentView('games_mods')}
            />
          ) : (
            <RhythmEngine
              song={selectedSong || SAMPLE_SONGS.bopeebo}
              settings={settings}
              onExit={() => setCurrentView('games_mods')}
            />
          )
        )}

        {currentView === 'chart_editor' && (
          <ChartEditor
            onTestPlaySong={(customSong) => {
              setSelectedSong(customSong);
              setSelectedGame(null);
              setCurrentView('game_player');
            }}
            onSaveChartToVault={(newMod) => {
              handleAddGame(newMod);
            }}
          />
        )}

        {currentView === 'sound_test' && <SoundTest />}

        {currentView === 'options' && (
          <OptionsModal
            settings={settings}
            onUpdateSettings={handleUpdateSettings}
            onBack={() => setCurrentView('main_menu')}
          />
        )}
      </main>

      {/* Add New Game / Mod Modal */}
      <AddGameModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddGame={handleAddGame}
      />
    </div>
  );
}
