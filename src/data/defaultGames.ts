import { FnfModItem, SongData, WeekData, ChartNote } from '../types';

// Helper to generate a fun rhythm chart sequence based on BPM & difficulty
export function generateSampleChart(bpm: number = 125, lengthSeconds: number = 60): ChartNote[] {
  const notes: ChartNote[] = [];
  const beatIntervalMs = (60 / bpm) * 1000;
  const stepMs = beatIntervalMs / 4; // 16th notes
  const totalSteps = Math.floor((lengthSeconds * 1000) / stepMs);

  let noteId = 1;

  for (let step = 16; step < totalSteps; step += 2) {
    // Generate opponent notes (keys 0-3)
    if (step % 4 === 0 || Math.random() > 0.4) {
      const oppKey = Math.floor(Math.random() * 4); // 0, 1, 2, 3
      notes.push({
        id: `opp_${noteId++}`,
        time: Math.round(step * stepMs),
        key: oppKey,
      });
    }

    // Generate player notes (keys 4-7) slightly offset or mirroring
    if (step % 2 === 0 && Math.random() > 0.25) {
      const playerKey = Math.floor(Math.random() * 4) + 4; // 4, 5, 6, 7
      notes.push({
        id: `pl_${noteId++}`,
        time: Math.round(step * stepMs + (step % 8 === 0 ? 0 : stepMs * 0.5)),
        key: playerKey,
        duration: Math.random() > 0.85 ? Math.round(stepMs * 2) : undefined,
      });
    }
  }

  return notes.sort((a, b) => a.time - b.time);
}

// Sample Songs
export const SAMPLE_SONGS: Record<string, SongData> = {
  bopeebo: {
    id: 'bopeebo',
    title: 'Bopeebo',
    subtitle: 'VS Daddy Dearest',
    bpm: 100,
    speed: 1.8,
    difficulty: 'normal',
    opponent: 'dad',
    opponentName: 'Daddy Dearest',
    player: 'bf',
    gf: 'gf',
    bg: 'stage',
    notes: generateSampleChart(100, 45),
  },
  fresh: {
    id: 'fresh',
    title: 'Fresh',
    subtitle: 'VS Daddy Dearest',
    bpm: 120,
    speed: 2.1,
    difficulty: 'hard',
    opponent: 'dad',
    opponentName: 'Daddy Dearest',
    player: 'bf',
    gf: 'gf',
    bg: 'stage',
    notes: generateSampleChart(120, 50),
  },
  spookeez: {
    id: 'spookeez',
    title: 'Spookeez',
    subtitle: 'VS Skid & Pump',
    bpm: 150,
    speed: 2.3,
    difficulty: 'hard',
    opponent: 'skid_pump',
    opponentName: 'Skid & Pump',
    player: 'bf',
    gf: 'gf',
    bg: 'spooky',
    notes: generateSampleChart(150, 50),
  },
  pico: {
    id: 'pico',
    title: 'Pico',
    subtitle: 'VS Pico',
    bpm: 150,
    speed: 2.4,
    difficulty: 'hard',
    opponent: 'pico',
    opponentName: 'Pico',
    player: 'bf',
    gf: 'gf',
    bg: 'philly',
    notes: generateSampleChart(150, 55),
  },
  ugh: {
    id: 'ugh',
    title: 'Ugh!',
    subtitle: 'VS Tankman',
    bpm: 160,
    speed: 2.6,
    difficulty: 'extreme',
    opponent: 'tankman',
    opponentName: 'Captain Tankman',
    player: 'bf',
    gf: 'gf',
    bg: 'desert',
    notes: generateSampleChart(160, 60),
  },
  lo_fight: {
    id: 'lo_fight',
    title: 'Lo-Fight',
    subtitle: 'VS Whitty',
    bpm: 140,
    speed: 2.3,
    difficulty: 'hard',
    opponent: 'whitty',
    opponentName: 'Whitty Bomb',
    player: 'bf',
    gf: 'gf',
    bg: 'alleyway',
    notes: generateSampleChart(140, 50),
  },
  ballistic: {
    id: 'ballistic',
    title: 'Ballistic',
    subtitle: 'VS Whitty (Crazy Mode)',
    bpm: 210,
    speed: 3.2,
    difficulty: 'extreme',
    opponent: 'whitty',
    opponentName: 'Whitty Unleashed',
    player: 'bf',
    gf: 'gf',
    bg: 'alleyway_fire',
    notes: generateSampleChart(210, 65),
  },
};

// Official Weeks
export const OFFICIAL_WEEKS: WeekData[] = [
  {
    id: 'week1',
    weekNumber: 1,
    title: 'WEEK 1: DADDY DEAREST',
    opponentName: 'Daddy Dearest',
    bannerImage: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&auto=format&fit=crop&q=80',
    songs: [SAMPLE_SONGS.bopeebo, SAMPLE_SONGS.fresh],
  },
  {
    id: 'week2',
    weekNumber: 2,
    title: 'WEEK 2: SPOOKY MONTH',
    opponentName: 'Skid & Pump',
    bannerImage: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=600&auto=format&fit=crop&q=80',
    songs: [SAMPLE_SONGS.spookeez],
  },
  {
    id: 'week3',
    weekNumber: 3,
    title: 'WEEK 3: PICO',
    opponentName: 'Pico',
    bannerImage: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&auto=format&fit=crop&q=80',
    songs: [SAMPLE_SONGS.pico],
  },
  {
    id: 'week7',
    weekNumber: 7,
    title: 'WEEK 7: TANKMAN',
    opponentName: 'Captain Tankman',
    bannerImage: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=600&auto=format&fit=crop&q=80',
    songs: [SAMPLE_SONGS.ugh],
  },
];

// Initial Catalog of FNF Mods & Games (Official & Community Fan Mods)
export const INITIAL_FNF_MODS: FnfModItem[] = [
  {
    id: 'funkadelix_fnf',
    title: "FNF Funkadelix (With Lyrics)",
    subtitle: 'Official Funkadelix Edition • Vocal Lyrics',
    description: "Battle through Friday Night Funkin' Funkadelix edition featuring full synchronized voice lyrics, high quality remixed beats, and original animated cutscenes!",
    thumbnail: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&auto=format&fit=crop&q=80',
    author: 'Funkadelix Team & KData',
    category: 'full_conversion',
    embedType: 'iframe_game',
    embedUrl: 'https://fnf.kdata1.com/2024/funkadelix-fnf-with-lyrics/60/',
    rating: 5.0,
    views: 340000,
    addedAt: '2026-08-10',
    tags: ['With Lyrics', 'Funkadelix', 'Featured', 'Full Game'],
  },
  {
    id: 'official_fnf',
    title: "Friday Night Funkin' (Official Original)",
    subtitle: 'The Funkin Crew - Full Native Web Engine',
    description: "The original rhythm game sensation created by ninjamuffin99, PhantomArcade, evilsk8r, and Kawai Sprite. Play all standard weeks with full rhythmic controls!",
    thumbnail: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&auto=format&fit=crop&q=80',
    author: 'ninjamuffin99 & Kawai Sprite',
    category: 'official',
    embedType: 'native_chart',
    weeks: OFFICIAL_WEEKS,
    songs: [SAMPLE_SONGS.bopeebo, SAMPLE_SONGS.fresh, SAMPLE_SONGS.spookeez, SAMPLE_SONGS.pico, SAMPLE_SONGS.ugh],
    rating: 5.0,
    views: 184000,
    addedAt: '2026-01-01',
    tags: ['Official', 'Full Week', 'Classics'],
  },
  {
    id: 'vs_whitty_full',
    title: 'VS Whitty Definitive Edition',
    subtitle: 'Full Bomb Character Mod',
    description: "Meet Whitty, a hot-headed explosive humanoid with a bomb for a head! Features Lo-Fight, Overhead, and the legendary ultra-fast Ballistic track.",
    thumbnail: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&auto=format&fit=crop&q=80',
    author: 'NateAnim8, Sock.clip, KadeDev',
    category: 'fan_mod',
    embedType: 'native_chart',
    songs: [SAMPLE_SONGS.lo_fight, SAMPLE_SONGS.ballistic],
    rating: 4.9,
    views: 92400,
    addedAt: '2026-02-15',
    tags: ['Popular Mod', 'Fast BPM', 'Hard'],
  },
  {
    id: 'vs_hex_mod',
    title: 'VS Hex - Weekend Update',
    subtitle: 'Basketball Robot Rhythms',
    description: "Hex is a cheerful TV-headed basketball playing robot ready to jam with Boyfriend! Smooth upbeat electro-funk tunes and wholesome vibes.",
    thumbnail: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&auto=format&fit=crop&q=80',
    author: 'YingYang48, KadeDev, Reed',
    category: 'fan_mod',
    embedType: 'native_chart',
    songs: [SAMPLE_SONGS.fresh, SAMPLE_SONGS.bopeebo],
    rating: 4.8,
    views: 65100,
    addedAt: '2026-03-01',
    tags: ['Funky', 'Full Week', 'Robot'],
  },
  {
    id: 'indie_cross_fnf',
    title: 'Indie Cross - Cuphead, Sans & Bendy',
    subtitle: 'Ultimate Crossover Mod',
    description: "Epic showdown featuring iconic indie game heroes: Cuphead, Sans from Undertale, and Bendy! Features bullet dodge mechanics and custom HUD.",
    thumbnail: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=600&auto=format&fit=crop&q=80',
    author: 'Moro & Team Indie Cross',
    category: 'full_conversion',
    embedType: 'iframe_game',
    embedUrl: 'https://html5.gamedistribution.com/rvvASMiq/5a7090b4bfcf4b95a89ee18e9597df60/index.html',
    rating: 4.95,
    views: 120500,
    addedAt: '2026-03-10',
    tags: ['Crossover', 'Cuphead', 'Sans', 'Epic'],
  },
  {
    id: 'fnf_b_side_remixes',
    title: 'FNF B-Side Remixes',
    subtitle: 'Remixed Beats & Color Swaps',
    description: "The classic songs completely remixed with higher BPM, altered charts, and vibrant neon character palette swaps for a fresh challenge!",
    thumbnail: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=600&auto=format&fit=crop&q=80',
    author: 'Rozebud & Jaden Williams',
    category: 'remix',
    embedType: 'native_chart',
    songs: [SAMPLE_SONGS.pico, SAMPLE_SONGS.spookeez],
    rating: 4.7,
    views: 48900,
    addedAt: '2026-04-05',
    tags: ['Remix', 'Hardcore', 'Color Swaps'],
  },
  {
    id: 'marios_madness',
    title: "Mario's Madness V2",
    subtitle: 'Retro Horror creepypasta FNF Mod',
    description: "Step into the haunted cart of Super Mario! Face off against MX, Ultra M, Hypno, and retro NES glitches in intense rhythmic battles.",
    thumbnail: 'https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?w=600&auto=format&fit=crop&q=80',
    author: 'Marco Antonio & Team Madness',
    category: 'full_conversion',
    embedType: 'iframe_game',
    embedUrl: 'https://scratch.mit.edu/projects/562142109/embed',
    rating: 4.9,
    views: 89000,
    addedAt: '2026-05-12',
    tags: ['Horror', 'Mario', 'Retro'],
  },
  {
    id: 'smoke_em_out_garcello',
    title: 'Smoke ' + "'" + 'Em Out Struggle (VS Garcello)',
    subtitle: 'Emotional Smoked Beat',
    description: "Battle Garcello in a quiet back alley. Includes tight jazz melodies, emotional song progression, and unforgettable ghostly vocals.",
    thumbnail: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&auto=format&fit=crop&q=80',
    author: 'atsu24 & Rastro',
    category: 'fan_mod',
    embedType: 'native_chart',
    songs: [SAMPLE_SONGS.lo_fight],
    rating: 4.88,
    views: 74200,
    addedAt: '2026-06-01',
    tags: ['Jazz', 'Story', 'Chill'],
  },
];

// LocalStorage Persistence helper
const STORAGE_KEY = 'FNF_CENTRAL_GAMES_MODS';

export function getSavedGames(): FnfModItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_FNF_MODS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      // Ensure any new default mods like Funkadelix are prepended if missing
      const existingIds = new Set(parsed.map((g: FnfModItem) => g.id));
      const missingInitial = INITIAL_FNF_MODS.filter((g) => !existingIds.has(g.id));
      if (missingInitial.length > 0) {
        return [...missingInitial, ...parsed];
      }
      return parsed;
    }
  } catch (e) {
    console.error('Failed to load saved FNF games:', e);
  }
  return INITIAL_FNF_MODS;
}

export function saveGamesList(games: FnfModItem[]) {
  try {
    localStorage.getItem(STORAGE_KEY);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(games));
  } catch (e) {
    console.error('Failed to save FNF games:', e);
  }
}
