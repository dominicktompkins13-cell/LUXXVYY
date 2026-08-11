export type CharacterType = 'bf' | 'bf_pixel' | 'dad' | 'skid_pump' | 'pico' | 'mom' | 'tankman' | 'whitty' | 'hex' | 'hypno' | 'custom';

export type Difficulty = 'easy' | 'normal' | 'hard' | 'extreme';

export type NoteDirection = 0 | 1 | 2 | 3; // 0: Left (Purple), 1: Down (Cyan), 2: Up (Green), 3: Right (Red)

export interface ChartNote {
  id: string;
  time: number; // in milliseconds
  key: number; // 0-3 for opponent, 4-7 for player
  duration?: number; // for sustain notes in ms
  type?: string;
}

export interface SongData {
  id: string;
  title: string;
  subtitle?: string;
  bpm: number;
  speed: number; // Scroll speed multiplier
  difficulty: Difficulty;
  opponent: CharacterType;
  opponentName?: string;
  player: CharacterType;
  gf: string;
  bg: string;
  notes: ChartNote[];
  audioUrl?: string;
  icon?: string;
}

export interface WeekData {
  id: string;
  weekNumber: number;
  title: string;
  opponentName: string;
  bannerImage: string;
  songs: SongData[];
}

export type EmbedType = 'native_chart' | 'iframe_game' | 'scratch_embed' | 'webgl_embed';

export interface FnfModItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  thumbnail: string;
  coverArt?: string;
  author: string;
  category: 'official' | 'fan_mod' | 'full_conversion' | 'remix' | 'custom';
  embedType: EmbedType;
  embedUrl?: string;
  weeks?: WeekData[];
  songs?: SongData[];
  rating: number;
  views: number;
  addedAt: string;
  isUserAdded?: boolean;
  tags: string[];
}

export interface Keybinds {
  left: string;
  down: string;
  up: string;
  right: string;
}

export interface GameSettings {
  keybinds: Keybinds;
  scrollDirection: 'up' | 'down';
  ghostTapping: boolean;
  volume: number;
  sfxVolume: number;
  noteSplash: boolean;
  dfjkMode: boolean;
}

export type ViewMode = 
  | 'main_menu'
  | 'story_mode'
  | 'freeplay'
  | 'games_mods'
  | 'game_player'
  | 'chart_editor'
  | 'sound_test'
  | 'options'
  | 'credits';

export interface GameStats {
  score: number;
  highScore: number;
  combo: number;
  maxCombo: number;
  sicks: number;
  goods: number;
  bads: number;
  shits: number;
  misses: number;
  accuracy: number;
}
