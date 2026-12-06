export type GameStatus = 'LIVE' | 'IN_DEV'

export type Game = {
  id: string
  title: string
  tagline: string
  /** Search-engine title/description for this game's play + detail pages.
   *  When absent, the play page falls back to "Play <Title> Online Free". */
  seoTitle?: string
  seoDescription?: string
  /** Player count + genre, used for the VideoGame JSON-LD schema so
   *  search engines understand the game. Only set where verified. */
  minPlayers?: number
  maxPlayers?: number
  genre?: string
  tags: string[]
  color: string
  status: GameStatus
  progress: number
  url?: string
  players: string
  mood: string
  shape: 'hex' | 'merge' | 'radar' | 'duel' | 'circle' | 'triangle' | 'bolt'
}

/**
 * Single source of truth for every experiment on the arcade.
 * Add a game here and it appears in the browser, the command
 * palette, the random picker and the cabinet automatically.
 * `url` is what the PLAY button opens; games without one are
 * shown as in-development, never as a dead link.
 */
export const GAMES: Game[] = [
  {
    id: 'bus-yatra',
    title: 'BUS YATRA',
    tagline: 'Walk to the bus stand, drive or ride any bus across 10 real Indian routes. Garage with 8 buses, weather and day & night, tickets, seat selection, coins and progression.',
    color: '#FFB020',
    shape: 'duel',
    tags: ['3D', 'SIMULATOR', 'INDIAN', 'MUSIC'],
    players: '1P + BOTS',
    mood: 'DESI ROAD TRIP',
    seoTitle: 'Play Bus Yatra Online Free — 3D Bus Simulator | Arqadex',
    seoDescription: 'Play Bus Yatra online free — drive 8 buses across 10 real Indian routes or travel as a passenger. 3D bus simulator in your browser, no download.',
    status: 'LIVE',
    progress: 100,
    url: '/play/bus-yatra',
  },
  {
    id: 'uno',
    title: 'UNO',
    tagline: 'The classic 108-card UNO game with official rules. Play solo against bots, pass-and-play with friends, or open an online room — create a room, share the code, and friends join from their own devices. 2 to 14 players.',
    color: '#E01E26',
    shape: 'circle',
    tags: ['CARDS', 'MULTIPLAYER', 'CLASSIC'],
    players: '2-14 PLAYERS',
    mood: 'Classic cards, live rooms',
    seoTitle: 'Play UNO Online Free — Arqadex',
    seoDescription: 'Play UNO online free in your browser — official rules, solo vs bots, pass and play, or online rooms with friends. No download, no sign-up.',
    minPlayers: 2,
    maxPlayers: 14,
    genre: 'Card Game',
    status: 'LIVE',
    progress: 100,
    url: '/play/uno',
  },
  {
    id: 'terra-claim',
    title: 'TERRA CLAIM',
    tagline: 'Claim territory across a blueprint world map. Paint the Earth in your colour, cut off rival trails, and be the first to own half the planet. Solo vs 6 AI rivals.',
    color: '#2E9BFF',
    shape: 'circle',
    tags: ['TERRITORY', 'MULTIPLAYER', 'STRATEGY'],
    players: 'SOLO VS BOTS',
    mood: 'Claim the planet',
    seoTitle: 'Terra Claim — Play Territory Game Online Free | Arqadex',
    seoDescription: 'Play Terra Claim online free — claim territory on a world map, cut rival trails and own 50% of the planet. Solo vs 6 AI rivals, no download.',
    minPlayers: 1,
    maxPlayers: 7,
    genre: 'Strategy Game',
    status: 'LIVE',
    progress: 100,
    url: '/play/terra-claim',
  },
  {
    id: 'ludo',
    title: 'LUDO',
    tagline: 'The classic board game — roll the dice, race all four tokens home, and send rivals back to base. 2 to 4 players, solo vs bots or pass-and-play with friends, plus a Snakes & Ladders tab.',
    color: '#e63946',
    shape: 'circle',
    tags: ['BOARD', 'MULTIPLAYER', 'CLASSIC'],
    players: '2-4 PLAYERS',
    mood: 'Roll the dice',
    seoTitle: 'Play Ludo Online Free with Friends — Arqadex',
    seoDescription: 'Play Ludo online free with friends — classic board game, 2 to 4 players, solo vs bots, pass and play or online rooms. No download, no sign-up.',
    minPlayers: 2,
    maxPlayers: 4,
    genre: 'Board Game',
    status: 'LIVE',
    progress: 100,
    url: '/play/ludo',
  },
  {
    id: 'snake-and-ladders',
    title: 'SNAKE AND LADDERS',
    tagline: 'The timeless board classic — roll the dice, climb the ladders, dodge the snakes, and be the first to square 100. 2 to 4 players, solo vs bots or pass-and-play with friends.',
    color: '#2a9d8f',
    shape: 'circle',
    tags: ['BOARD', 'MULTIPLAYER', 'CLASSIC'],
    players: '2-4 PLAYERS',
    mood: 'Climb and slide',
    seoTitle: 'Play Snake and Ladders Online Free — Arqadex',
    seoDescription: 'Play Snake and Ladders online free — climb ladders, dodge snakes and race to square 100. 2 to 4 players, bots or friends, no download.',
    minPlayers: 2,
    maxPlayers: 4,
    genre: 'Board Game',
    status: 'LIVE',
    progress: 100,
    url: '/play/snake-and-ladders',
  },
  {
    id: 'draw-guess',
    title: 'DRAW & GUESS',
    tagline: 'One player draws a secret word, everyone else races to guess it. 205 funny words, a drawing canvas, a ticking timer and points for speed — solo vs bots, pass-and-play, or online rooms with friends. 2 to 10 players.',
    color: '#ffb703',
    shape: 'circle',
    tags: ['DRAWING', 'PARTY', 'MULTIPLAYER'],
    players: '2-10 PLAYERS',
    mood: 'Draw it, guess it',
    seoTitle: 'Play Draw and Guess Online Free with Friends — Arqadex',
    seoDescription: 'Play Draw & Guess online free — one player draws a secret word, everyone else guesses. 205 funny words, timer and speed points. Solo vs bots, pass and play or online rooms, no download.',
    minPlayers: 2,
    maxPlayers: 10,
    genre: 'Party Game',
    status: 'LIVE',
    progress: 100,
    url: '/play/draw-guess',
  },
  {
    id: 'bomb-arena',
    title: 'BOMB ARENA',
    tagline: 'Drop bombs, blast the crates, grab power-ups and be the last one standing. Timed-fuse bombs with cross blasts and chain reactions on a 15×13 arena — solo vs bots, pass-and-play, or online rooms with friends. 2 to 8 players.',
    color: '#ff5a3c',
    shape: 'bolt',
    tags: ['BOMBS', 'ARENA', 'MULTIPLAYER'],
    players: '2-8 PLAYERS',
    mood: 'Blast or be blasted',
    seoTitle: 'Play Bomb Arena Online Free with Friends — Arqadex',
    seoDescription: 'Play Bomb Arena online free — place bombs, blast crates, grab power-ups and be the last one standing. 2 to 8 players, solo vs bots, pass and play or online rooms, no download.',
    minPlayers: 2,
    maxPlayers: 8,
    genre: 'Arcade Game',
    status: 'LIVE',
    progress: 100,
    url: '/play/bomb-arena',
  },
  {
    id: 'bluff-master',
    title: 'BLUFF MASTER',
    tagline: 'Invent a fake answer. Fool everyone. Spot the truth. 120 funny questions across 6 categories — write a bluff so good your friends vote for it, then spot the real answer before they do. 3 to 8 players.',
    color: '#8b5cf6',
    shape: 'hex',
    tags: ['BLUFF', 'PARTY', 'MULTIPLAYER'],
    players: '3-8 PLAYERS',
    mood: 'Lie well, guess better',
    seoTitle: 'Play Bluff Master Online Free with Friends — Arqadex',
    seoDescription: 'Play Bluff Master online free — invent fake answers to funny questions and fool your friends. 120 questions, 6 categories, voting and points. Solo vs bots, pass and play or online rooms, no download.',
    minPlayers: 3,
    maxPlayers: 8,
    genre: 'Party Game',
    status: 'LIVE',
    progress: 100,
    url: '/play/bluff-master',
  },
  {
    id: 'jhatka',
    title: 'JHATKA',
    tagline:
      'Chatpata reaction duel. Green dekhte hi apni side dabao — jaldi dabaya to jhatka, der ki to haar. Best of 3 rounds, same phone, first to 2 wins. No downloads, no accounts, no ads — or practice solo vs the bot.',
    tags: ['COUPLES', 'REACTION', 'CHATPATA'],
    color: '#FF2DA6',
    status: 'LIVE',
    progress: 100,
    url: '/play/jhatka',
    players: '2 PLAYERS',
    mood: 'Bijli se tez',
    seoTitle: 'Play Jhatka Online Free — Reaction Duel Game | Arqadex',
    seoDescription: 'Play Jhatka online free — a fast reaction duel for couples. Tap the instant the screen turns green. Best of 3 rounds, no download.',
    shape: 'bolt',
  },
  {
    id: 'tap-dhamaka',
    title: 'TAP DHAMAKA',
    tagline:
      'Chatpata tap race. 10 second, bas ungliyaan — sabse zyada tap karo, round tumhara. Best of 3 rounds on one phone, first to 2 wins. No downloads, no accounts, no ads — or practice solo vs the bot.',
    tags: ['COUPLES', 'SPEED', 'CHATPATA'],
    color: '#FF7A00',
    status: 'LIVE',
    progress: 100,
    url: '/play/tap-dhamaka',
    players: '2 PLAYERS',
    mood: 'Ungliyaan aag',
    seoTitle: 'Play Tap Dhamaka Online Free — Tap Race Game | Arqadex',
    seoDescription: 'Play Tap Dhamaka online free — a 10-second tap race for couples. Most taps wins the round. Best of 3, no download, no sign-up.',
    shape: 'circle',
  },
  {
    id: 'hawa-hockey',
    title: 'HAWA HOCKEY',
    tagline:
      'Chatpata air hockey. Puck hawa mein, paddle haath mein — drag your paddle, pehle 3 goal karo. 60-second cap, one phone, two players. No downloads, no accounts, no ads — or practice solo vs the bot.',
    tags: ['COUPLES', 'SPORTS', 'CHATPATA'],
    color: '#00F5FF',
    status: 'LIVE',
    progress: 100,
    url: '/play/hawa-hockey',
    players: '2 PLAYERS',
    mood: 'Goal ya go home',
    seoTitle: 'Play Hawa Hockey Online Free — Air Hockey Game | Arqadex',
    seoDescription: 'Play Hawa Hockey online free — air hockey for couples on one phone. First to 3 goals wins. No download, no sign-up.',
    shape: 'duel',
  },
  {
    id: 'yaaddasht',
    title: 'YAADDASHT',
    tagline:
      'Chatpata memory duel. Dimaag ki kasrat — do cards palto, jodi milao, jeet jao. 8 jodiyaan on one phone, most pairs wins. No downloads, no accounts, no ads — or practice solo vs the bot.',
    tags: ['COUPLES', 'MEMORY', 'CHATPATA'],
    color: '#7A5CFF',
    status: 'LIVE',
    progress: 100,
    url: '/play/yaaddasht',
    players: '2 PLAYERS',
    mood: 'Bhool gaye to gaye',
    seoTitle: 'Play Yaaddasht Online Free — Memory Game | Arqadex',
    seoDescription: 'Play Yaaddasht online free — a memory card duel for couples. Match 8 pairs before your partner does. No download, no sign-up.',
    shape: 'hex',
  },
  {
    id: 'pehchan-kaun',
    title: 'PEHCHAN KAUN',
    tagline:
      'Chatpata know-me quiz. Tu mujhe kitna jaanta hai? Apne baare mein jawaab do, partner guess kare — 6 rounds, zyada sahi guesses jeete. Pyaar ka asli test, one phone. No downloads, no accounts, no ads.',
    tags: ['COUPLES', 'QUIZ', 'CHATPATA'],
    color: '#FF004C',
    status: 'LIVE',
    progress: 100,
    url: '/play/pehchan-kaun',
    players: '2 PLAYERS',
    mood: 'Pyaar ka test',
    seoTitle: 'Play Pehchan Kaun Online Free — Couples Quiz | Arqadex',
    seoDescription: 'Play Pehchan Kaun online free — the couples quiz that tests how well your partner knows you. 6 rounds, no download.',
    shape: 'merge',
  },
  {
    id: 'protocol-zero',
    title: 'PROTOCOL ZERO',
    tagline:
      'High-pressure human response experiment testing reflex, tolerance, decision patterns, and psychological endurance through escalating neural simulations.',
    tags: ['REFLEX', 'PSYCHO', 'SIM', 'NEURAL'],
    color: '#FF004C',
    status: 'LIVE',
    progress: 100,
    url: '/play/protocol-zero',
    players: 'SOLO',
    mood: 'High pressure',
    seoTitle: 'Play Protocol Zero Online Free — Reflex Game | Arqadex',
    seoDescription: 'Play Protocol Zero online free — a high-pressure reflex experiment with escalating neural simulations. No download, no sign-up.',
    shape: 'radar',
  },
  {
    id: 'baldys-escape',
    title: "BALDYS ESCAPE",
    tagline:
      'Navigate corrupted digital landscapes. Reality is fragmented. Speed is you.',
    tags: ['RUNNER', 'GLITCH', 'JUMP'],
    color: '#C7FF4D',
    status: 'LIVE',
    progress: 100,
    url: '/play/baldys-escape',
    players: 'SOLO',
    mood: 'Fast & glitchy',
    seoTitle: 'Play Baldys Escape Online Free — Runner Game | Arqadex',
    seoDescription: 'Play Baldys Escape online free — a fast glitch runner through corrupted digital worlds. Jump, dodge, survive. No download.',
    shape: 'hex',
  },
  {
    id: 'merge-ball',
    title: 'MERGE BALL',
    tagline:
      'Physics-driven chaotic merge experience with neon arcade aesthetics. Drop, collide, and evolve unstable quantum spheres.',
    tags: ['PHYSICS', 'CASUAL', 'NEON'],
    color: '#00F5FF',
    status: 'LIVE',
    progress: 100,
    url: '/play/merge-ball',
    players: 'SOLO',
    mood: 'Chaotic & chill',
    seoTitle: 'Play Merge Ball Online Free — Physics Puzzle | Arqadex',
    seoDescription: 'Play Merge Ball online free — a physics merge puzzle with neon arcade style. Drop, collide and evolve spheres. No download.',
    shape: 'merge',
  },
  {
    id: 'signal-collapse',
    title: 'SIGNAL COLLAPSE',
    tagline:
      'Trace corrupted signals through collapsing neon infrastructure before the entire network fails.',
    tags: ['PUZZLE', 'NETWORK', 'DARK'],
    color: '#FF3410',
    status: 'LIVE',
    progress: 100,
    url: '/signal-collapse/',
    players: 'SOLO',
    mood: 'Race the collapse',
    seoTitle: 'Play Signal Collapse Online Free — Puzzle Game | Arqadex',
    seoDescription: 'Play Signal Collapse online free — trace corrupted signals through a collapsing neon network before time runs out. No download.',
    shape: 'radar',
  },
  {
    id: 'vi-battle',
    title: 'VI-BATTLE',
    tagline:
      'Voice-controlled neural combat simulator where phonetic commands directly control real-time cybernetic warfare.',
    tags: ['VOICE', 'COMBAT', 'AI'],
    color: '#FF3D81',
    status: 'LIVE',
    progress: 100,
    url: '/vi-battle/',
    players: 'SOLO',
    mood: 'Shout to fight',
    seoTitle: 'Play Vi-Battle Online Free — Voice Combat Game | Arqadex',
    seoDescription: 'Play Vi-Battle online free — voice-controlled combat where your shouts drive the battle. No download, no sign-up.',
    shape: 'duel',
  },
  {
    id: 'quantum-drift',
    title: 'QUANTUM DRIFT',
    tagline:
      'Pilot through superposition states. Exist in multiple paths simultaneously until observed.',
    tags: ['PHYSICS', 'QUANTUM', 'RACING'],
    color: '#7A5CFF',
    status: 'LIVE',
    progress: 100,
    url: '/play/quantum-drift',
    players: 'SOLO',
    mood: 'Bend the track',
    seoTitle: 'Play Quantum Drift Online Free — Racing Game | Arqadex',
    seoDescription: 'Play Quantum Drift online free — race through superposition tracks in a physics racer. Bend the track, no download.',
    shape: 'circle',
  },
  {
    id: 'multiplayer-psych',
    title: 'MULTIPLAYER PSYCH',
    tagline:
      'Social dynamics as game loops. Collective behaviour shaping emergent narratives.',
    tags: ['SOCIAL', 'MULTIPLAYER', 'EXPERIMENTAL'],
    color: '#FF2DA6',
    status: 'LIVE',
    progress: 100,
    url: '/multiplayer-psych/',
    players: 'MULTIPLAYER',
    mood: 'People are the mechanic',
    seoTitle: 'Multiplayer Psych — Social Experiment Game | Arqadex',
    seoDescription: 'Multiplayer Psych online — a social experiment game where group behaviour shapes the story. Play with friends, no download.',
    shape: 'duel',
  },
  {
    id: 'neon-duel',
    title: 'NEON DUEL',
    tagline:
      'Arqadex\'s first real multiplayer game. Create a room, share the link, and duel your friends, your group — or your partner — in a fastest-finger reaction battle. No downloads, no accounts, peer-to-peer.',
    tags: ['REACTION', 'MULTIPLAYER', 'PARTY'],
    color: '#FF2DA6',
    status: 'LIVE',
    progress: 100,
    url: '/play/neon-duel',
    players: 'MULTIPLAYER',
    mood: 'Fastest finger wins',
    seoTitle: 'Play Neon Duel Online Free — Reaction Duel Game | Arqadex',
    seoDescription: 'Play Neon Duel online free — fastest-finger reaction duels with friends in live rooms. Create a room, share the link, no download.',
    shape: 'duel',
  },
  {
    id: 'neon-outlaw',
    title: 'NEON OUTLAW',
    tagline:
      'Arqadex\'s first open-city game. You are KAI, a street racer new to Neon City — do the Fixer\'s jobs, win street races against rival crews, and survive the heat. Walk neon streets, jack sports cars and vans, explore the beach, docks and park, and play the full story chain — a GTA-style sandbox in your browser, no downloads.',
    tags: ['OPEN WORLD', 'DRIVING', 'CINEMATIC'],
    color: '#FF2DA6',
    status: 'LIVE',
    progress: 100,
    url: '/play/neon-outlaw',
    players: 'SOLO',
    mood: 'Outrun the heat',
    seoTitle: 'Play Neon Outlaw Online Free — Open City Racer | Arqadex',
    seoDescription: 'Play Neon Outlaw online free — an open-city street racing game. Do jobs, win races and survive the heat. No download.',
    shape: 'duel',
  },
  {
    id: 'reflex-rush',
    title: 'REFLEX RUSH',
    tagline:
      'The arcade\'s own built-in reaction test. Wait for the flash, strike as fast as you can, and beat your best time. No install, no account.',
    tags: ['REFLEX', 'BUILT-IN', 'SPEED'],
    color: '#00FF88',
    status: 'LIVE',
    progress: 100,
    url: '/reflex/',
    players: 'SOLO',
    mood: 'Pure reaction',
    seoTitle: 'Play Reflex Rush Online Free — Reaction Test | Arqadex',
    seoDescription: 'Play Reflex Rush online free — the arcade reaction test. Wait for the flash, strike fast, beat your best. No download.',
    shape: 'bolt',
  },
  {
    id: 'aim-trainer',
    title: 'AIM TRAINER',
    tagline:
      'Thirty seconds, endless targets. Click fast, miss nothing, and chase a score the cabinet remembers.',
    tags: ['AIM', 'SPEED', 'BUILT-IN'],
    color: '#FF7A00',
    status: 'LIVE',
    progress: 100,
    url: '/aim/',
    players: 'SOLO',
    mood: 'Pure aim',
    seoTitle: 'Play Aim Trainer Online Free — Aim Game | Arqadex',
    seoDescription: 'Play Aim Trainer online free — 30 seconds of pure aim. Click fast, miss nothing, chase the high score. No download.',
    shape: 'circle',
  },
  {
    id: 'ctrl',
    title: 'CTRL',
    tagline:
      'Control systems pushed to the breaking point. Every action triggers an unpredictable cascade.',
    tags: ['CONTROL', 'CHAOS', 'REACTION'],
    color: '#FF2DA6',
    status: 'IN_DEV',
    progress: 72,
    players: 'SOLO',
    mood: 'Still in the lab',
    shape: 'triangle',
  },
]

export const LIVE_GAMES = GAMES.filter((g) => g.status === 'LIVE')
export const ALL_TAGS = Array.from(new Set(GAMES.flatMap((g) => g.tags))).sort()

/**
 * Play Store-style listing data for each game's detail page
 * (/games/[slug]). `description` is the long store description,
 * `howTo` is the tutorial shown when the player taps PLAY TUTORIAL.
 * Ratings and download counts are NOT invented — a game with no
 * ratings yet honestly says so on its page.
 */
export type GameFaq = { q: string; a: string }

/** Full SEO guide shown below the game frame on the play page.
 *  Only filled in where the facts are verified against the shipped
 *  game — never invent rules, ladders or snake positions. */
export type GameDetail = {
  description: string
  howTo: string[]
  screenshots: string[]
  rules?: string[]
  modes?: string[]
  tips?: string[]
  faqs?: GameFaq[]
}

/** VideoGame structured data for a game page. Player counts and genre
 *  come from the verified fields on the game; everything else is the
 *  honest, shared truth (free, browser-only, no download). */
export function videoGameJsonLd(game: Game) {
  const players =
    game.minPlayers && game.maxPlayers
      ? {
          '@type': 'QuantitativeValue',
          minValue: game.minPlayers,
          maxValue: game.maxPlayers,
        }
      : undefined
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoGame',
    name: game.title,
    description: game.seoDescription ?? game.tagline,
    url: `https://arqadex.site${game.url ?? `/play/${game.id}`}`,
    applicationCategory: 'GameApplication',
    operatingSystem: 'Web browser',
    genre: game.genre ?? game.tags[0],
    ...(players ? { numberOfPlayers: players } : {}),
    playMode: game.maxPlayers && game.maxPlayers > 1 ? ['SinglePlayer', 'MultiPlayer'] : 'SinglePlayer',
    offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
    author: { '@type': 'Organization', name: 'ARQADEX', url: 'https://arqadex.site/' },
  }
}

const DETAIL_DEFAULTS: GameDetail = {
  description: '',
  howTo: ['Open the game.', 'Follow the on-screen instructions.', 'Have fun.'],
  screenshots: [],
}

export const GAME_DETAILS: Record<string, Partial<GameDetail>> = {
  'bus-yatra': {
    description:
      'BUS YATRA is a 3D Indian bus simulator. Walk through a living city to the bus stand, then choose: DRIVE any of 8 buses across 10 real routes — Vadodara to Ahmedabad and beyond — or TRAVEL as a passenger, buy a ticket, pick your seat and watch the city roll by. Realistic buses with working dashboards, a conductor who checks tickets, passengers who board and alight, weather and day-night driving, a garage to unlock new buses with coins, and original Bollywood-style radio that changes with the place. No downloads, no accounts — just drive.',
    howTo: [
      'Walk to the bus stand using the joystick or WASD keys.',
      'Stand next to a bus and choose DRIVE or TRAVEL.',
      'Driving: steer with the joystick or arrow keys, brake near stops, open the doors to let passengers board.',
      'Travelling: buy a ticket, pick a seat on the seat map, and enjoy the ride.',
      'Earn coins from fares and unlock new buses in the garage.',
    ],
    screenshots: ['/games/bus-yatra/shot-1.png', '/games/bus-yatra/shot-2.png'],
  },
  uno: {
    description:
      'UNO is the classic card game, now on Arqadex with the official 108-card deck and official rules. Play solo against bots, pass-and-play with friends on one phone, or open an online room: create a room, share the 6-letter code, and friends join from their own devices. 2 to 14 players, with Skip, Reverse, Draw Two, Wild and Wild Draw Four, UNO calls and scoring to 500. No downloads, no accounts — just play.',
    howTo: [
      'Pick Solo vs Bots, Pass & Play, or Online Room.',
      'Online Room: tap Create room, share the 6-letter code with friends, and they join from their own device.',
      'On your turn, play a card that matches the top card by colour, number or symbol — or play a Wild.',
      'Down to one card? Call UNO, or pick up 2 cards if someone catches you.',
      'First to empty your hand wins the round. Points are scored from the cards left in everyone else\'s hands.',
    ],
    screenshots: [],
    rules: [
      'The deck has 108 cards: four colours (red, yellow, green, blue), each with numbers 0–9 plus Skip, Reverse and Draw Two, plus 4 Wild and 4 Wild Draw Four cards.',
      'Every player starts with 7 cards. On your turn, play a card that matches the top of the discard pile by colour, number or symbol — or play a Wild card at any time.',
      'Skip skips the next player. Reverse changes the direction of play — with only 2 players it acts as a Skip.',
      'Draw Two makes the next player draw 2 cards and lose their turn. Draw Two cards cannot be stacked.',
      'Wild lets you choose the next colour. Wild Draw Four lets you choose the colour and makes the next player draw 4 — but if you had a card matching the current colour, the next player can challenge you: if the challenge succeeds you draw 4 instead, if it fails they draw 6.',
      'If you cannot play, draw 1 card — and play it immediately if it matches.',
      'Down to your last card? Call UNO. If another player catches you before you do, you draw 2 cards.',
      'The first player to empty their hand wins the round. Everyone else\'s leftover cards are scored — number cards at face value, action cards 20 points, Wild cards 50 — and the first player to 500 points wins the match.',
    ],
    modes: [
      'Solo vs Bots — practice against computer opponents in 3 difficulty levels, 2 to 14 players.',
      'Pass & Play — friends share one phone or computer, taking turns with hidden hands.',
      'Online Room — create a room, share the 6-letter code or invite link, and friends join from their own devices. Empty seats are filled with bots, and a bot takes over if a player drops out.',
    ],
    tips: [
      'Save your Wild cards for the endgame, when no colour is safe to play.',
      'Watch what colours your opponents keep drawing — that tells you what they do not have.',
      'Call UNO the moment you play your second-last card. The button is right there, and forgetting it costs 2 cards.',
      'A Wild Draw Four is a bluff: only play it when you genuinely have no card of the current colour, or a challenge will cost you 4 cards.',
    ],
    faqs: [
      { q: 'How many players can play UNO online on Arqadex?', a: '2 to 14 players. You can mix real friends with bots — bots fill any empty seats, so a room works with just 2 humans too.' },
      { q: 'Can I play UNO online with friends on different phones?', a: 'Yes. Pick Online Room, tap Create room, and share the invite link or 6-letter code. Your friend opens the link, enters a name, and joins straight into your room — no download or sign-up needed. The host phone runs the table, so it needs to stay online with the game open.' },
      { q: 'What happens if I forget to call UNO?', a: 'If another player catches you with one card left before you call UNO, you draw 2 cards as a penalty. Call UNO as soon as you play your second-last card.' },
      { q: 'Can you stack Draw Two cards in UNO?', a: 'No. Arqadex UNO follows the official rules, so Draw Two cards cannot be stacked — the next player draws 2 and loses their turn.' },
      { q: 'How does the Wild Draw Four challenge work?', a: 'If you suspect the player who played Wild Draw Four actually had a card matching the colour in play, challenge them. If you are right, they draw 4 cards instead of you. If you are wrong, you draw 6 cards.' },
      { q: 'Is UNO on Arqadex free?', a: 'Yes — completely free, no download, no account and no sign-up. Open the page in any browser on your phone or computer and play.' },
    ],
  },
  'terra-claim': {
    description:
      'TERRA CLAIM is a territory game on a blueprint world map. You start with a small patch of Earth in your colour and paint your way across the planet — loop back to your land to claim everything inside, but if a rival cuts your trail while you are out, you are done. Play solo against 6 AI rivals and be the first to own 50% of the map. No downloads, no accounts — just claim.',
    howTo: [
      'Move with your mouse, arrow keys, or WASD — on mobile, drag to steer.',
      'Leave your land to draw a trail, then loop back home to claim everything inside it.',
      'Never let a rival touch your trail while you are outside your land.',
      'Cut rival trails to knock them out and take their land.',
      'First to 50% of the map wins.',
    ],
    screenshots: [],
    rules: [
      'You start with a small patch of land in your colour. Leave it to draw a trail behind you — loop back to your own land to claim everything inside the loop.',
      'Crossing a rival\'s exposed trail wipes them out, and the same happens to you: if anyone touches your trail while you are outside your land, you are out.',
      'Each level is a single country with its real borders. Claim 50% of that country to conquer it, then move on to the next country.',
      'The campaign runs through 14 countries across 6 continents: Asia (India, China, Japan), Europe (France, Spain, Italy), Africa (Egypt, South Africa, Madagascar), North America (USA, Mexico), South America (Brazil, Argentina) and Oceania (Australia).',
      'You can start from any country on the map — tap a country on the start screen to begin there. Conquered countries are marked with a tick.',
      '6 AI rivals — Atlas, Nova, Orbit, Vega, Kairo and Zephyr — claim land and cut trails at the same time as you.',
      'Movement is free 360° steering: glide and curve at any angle with WASD or arrow keys, or drag and swipe on mobile.',
    ],
    modes: [
      'Country campaign — conquer one country at a time, 50% to win it, then the next country in the continent, then the next continent.',
      'Solo vs 6 AI rivals — every country is you against Atlas, Nova, Orbit, Vega, Kairo and Zephyr.',
    ],
    tips: [
      'Claim in small loops near your border instead of one giant loop — a long exposed trail is an easy target.',
      'Watch the leaderboard: a rival close to 50% is the one to cut, not the one at the bottom.',
      'Cut a rival\'s trail when they are far from home — that is the fastest way to take them out and grab their land.',
      'Do not hug the country border for long stretches; a rival can trap you against it with nowhere to loop back.',
    ],
    faqs: [
      { q: 'How do you win Terra Claim?', a: 'Claim 50% of the country you are playing. Loop back to your own land to claim the area inside your trail, and cut rival trails to stop them reaching 50% first.' },
      { q: 'What happens if a rival cuts my trail?', a: 'You are out for that country — your trail is wiped and you lose the land you had not yet claimed. You can retry the same country.' },
      { q: 'Can I start from any country?', a: 'Yes. The start screen shows a world map — tap any country to start there. Conquered countries are ticked, and you can switch countries from the pause menu too.' },
      { q: 'How many countries are in Terra Claim?', a: '14 countries across 6 continents: India, China and Japan in Asia; France, Spain and Italy in Europe; Egypt, South Africa and Madagascar in Africa; USA and Mexico in North America; Brazil and Argentina in South America; and Australia in Oceania.' },
      { q: 'Is Terra Claim free to play?', a: 'Yes — free in your browser, no download, no account and no sign-up. It works on phone and computer.' },
    ],
  },
  ludo: {
    description:
      'LUDO is the classic board game, now on Arqadex. Roll the dice, bring your tokens out of base, race them around the board and home — and send rivals back to base when you land on them. 2 to 4 players, solo vs bots or pass-and-play with friends on one device, with a Snakes & Ladders tab in the same game. No downloads, no accounts — just roll.',
    howTo: [
      'Tap the dice to roll. You need a 6 to bring a token out of base.',
      'Tap one of your tokens to move it by the rolled number.',
      'Land on a rival token to send it back to base.',
      'Get all four tokens home first to win.',
      'Switch to the Snakes & Ladders tab for a second classic board.',
    ],
    screenshots: [],
    rules: [
      'Each player has 4 tokens in their base. Roll a 6 to bring a token out onto the board.',
      'On your turn, roll the dice and tap one of your tokens to move it forward by the rolled number.',
      'Land on a rival\'s token to capture it — it goes all the way back to its base.',
      'Star squares are safe: tokens sitting on a star cannot be captured.',
      'You get an extra turn when you roll a 6, capture a rival, or bring a token home. Roll three 6s in a row and you lose your turn.',
      'You need an exact roll to move a token into the centre home. Overshooting does not count.',
      'The first player to bring all 4 tokens home wins the game.',
    ],
    modes: [
      'Solo vs Bots — play against computer opponents, 2 to 4 players.',
      'Pass & Play — friends share one phone or computer and take turns rolling.',
      'Online Room — create a room, share the code or invite link, and friends join from their own devices. Empty seats are filled with bots.',
    ],
    tips: [
      'Do not rush every token out at once — a token sitting in base is safe, and a 6 is worth more when you have a token ready to move.',
      'Spread your tokens around the board so one capture cannot set you back too far.',
      'Park a token on a star square when a rival is close behind you — it cannot be captured there.',
      'Use your extra turn from a 6 to bring out a second token instead of pushing the same one further into danger.',
    ],
    faqs: [
      { q: 'How do I get a token out of base in Ludo?', a: 'Roll a 6. Only a 6 brings a token out of base and onto the starting square.' },
      { q: 'What are the star squares in Ludo?', a: 'Star squares are safe squares. A token on a star cannot be captured, no matter who lands on it.' },
      { q: 'What happens if I roll three 6s in a row?', a: 'You lose your turn. The extra turns from rolling 6s stop at three in a row.' },
      { q: 'Can I play Ludo online with friends?', a: 'Yes. Pick Online Room, create a room, and share the invite link or 6-letter code. Friends join from their own phones, and bots fill any empty seats.' },
      { q: 'Do I need an exact roll to finish in Ludo?', a: 'Yes. A token needs the exact number to move into the centre home — if you roll more than needed, that token cannot move.' },
      { q: 'Is Ludo on Arqadex free?', a: 'Yes — free in your browser, no download, no account and no sign-up. It works on phone and computer.' },
    ],
  },
  'snake-and-ladders': {
    description:
      'SNAKE AND LADDERS is the timeless board classic, now on Arqadex. Roll the dice and race to square 100 — climb the ladders to shoot ahead, but watch out for the snakes waiting to slide you back down. 2 to 4 players, solo vs bots or pass-and-play with friends on one device. No downloads, no accounts — just roll.',
    howTo: [
      'Tap the dice to roll and move your token forward.',
      'Land on the foot of a ladder to climb straight to the top.',
      'Land on a snake head and you slide all the way down its tail.',
      'First player to reach square 100 exactly wins.',
    ],
    screenshots: [],
    rules: [
      'The board has 100 squares, numbered from 1 at the bottom to 100 at the top, winding back and forth row by row.',
      'On your turn, roll the dice and move your token forward that many squares.',
      'Land on the foot of a ladder and you climb straight to its top. This board has 9 ladders: 2 to 38, 4 to 14, 9 to 31, 21 to 42, 28 to 84, 36 to 44, 51 to 67, 71 to 91 and 80 to 100.',
      'Land on a snake\'s head and you slide all the way down its tail. This board has 10 snakes: 16 to 6, 47 to 26, 49 to 11, 56 to 53, 62 to 19, 64 to 60, 87 to 24, 93 to 73, 95 to 75 and 98 to 78.',
      'Rolling a 6 gives you another turn.',
      'You must land on square 100 exactly to win. If you roll more than you need, the extra steps bounce back from 100.',
    ],
    modes: [
      'Solo vs Bots — race computer opponents to square 100, 2 to 4 players.',
      'Pass & Play — friends share one phone or computer and take turns rolling.',
      'Online Room — create a room, share the code or invite link, and friends join from their own devices. Empty seats are filled with bots.',
    ],
    tips: [
      'The ladder from 28 to 84 is the biggest jump on the board — landing on 28 can win you the game.',
      'Watch out after square 80: the snake at 98 drops you to 78, right when the finish is in sight.',
      'A 6 is worth more than a big move — it gives you another roll, so two small climbs can beat one lucky one.',
      'There is no way to dodge a snake except by not landing on its head, so plan your hopes around the ladders, not the snakes.',
    ],
    faqs: [
      { q: 'How do you win Snake and Ladders?', a: 'Be the first to land on square 100 exactly. If you roll more than the squares left, the extra steps bounce back from 100.' },
      { q: 'What happens when you land on a snake?', a: 'You slide down the snake to its tail. On this board the snakes are 16 to 6, 47 to 26, 49 to 11, 56 to 53, 62 to 19, 64 to 60, 87 to 24, 93 to 73, 95 to 75 and 98 to 78.' },
      { q: 'Where are the ladders in Snake and Ladders?', a: 'There are 9 ladders: 2 to 38, 4 to 14, 9 to 31, 21 to 42, 28 to 84, 36 to 44, 51 to 67, 71 to 91 and 80 to 100. Land on the foot of a ladder to climb straight to the top.' },
      { q: 'Does rolling a 6 give you another turn?', a: 'Yes. Rolling a 6 gives you an extra turn in this game.' },
      { q: 'Can I play Snake and Ladders online with friends?', a: 'Yes. Pick Online Room, create a room, and share the invite link or 6-letter code. Friends join from their own phones, and bots fill any empty seats.' },
      { q: 'Is Snake and Ladders on Arqadex free?', a: 'Yes — free in your browser, no download, no account and no sign-up. It works on phone and computer.' },
    ],
  },
  'draw-guess': {
    description:
      'DRAW & GUESS is Arqadex\'s drawing party game. One player draws a secret word on the canvas while everyone else races to guess it in the chat — the faster you guess, the more points you score. 205 funny words, a 60, 80 or 100-second round timer, letter hints as time runs out, and a leaderboard that crowns the winner after everyone has drawn. Play solo against bots that draw their own doodles, pass-and-play on one device, or open an online room and invite friends. No downloads, no accounts — just draw.',
    howTo: [
      'Pick Solo vs Bots, Pass & Play, or Online Room.',
      'Online Room: tap Create room, share the 6-letter code or invite link, and friends join from their own devices.',
      'When it is your turn to draw, pick 1 of 3 secret words, then draw it on the canvas — colours, brush sizes, eraser, undo and clear are all there. No writing letters!',
      'Everyone else types guesses in the chat. The first correct guesses score the most points.',
      'Turns rotate until everyone has drawn. The highest score on the leaderboard wins — then hit Rematch.',
    ],
    screenshots: [],
    rules: [
      'One player is the drawer each round. The drawer picks 1 of 3 secret words, then draws it on the canvas. The word is hidden from the guessers — only its length shows as blanks.',
      'Guessers type their guesses in the chat. A correct guess scores 150 points plus a speed bonus of up to 200 points for guessing early, plus an order bonus of 50 for the first correct guess, 30 for the second and 10 for the third — up to 400 points per round.',
      'The drawer scores 60 points for every player who guesses correctly.',
      'Letter hints appear as the timer runs out, revealing one letter of the word at a time.',
      'Each round lasts 60, 80 or 100 seconds — chosen when the game starts. When the timer ends, the round ends and the next player draws.',
      'Turns rotate until everyone has drawn 1, 2 or 3 times, depending on the setting. The player with the most points at the end wins.',
      'No writing letters or numbers on the canvas — draw it, do not spell it.',
    ],
    modes: [
      'Solo vs Bots — play right now against computer opponents that draw their own doodles and guess your drawings, 2 to 10 players.',
      'Pass & Play — friends share one device, taking turns to draw while the rest guess.',
      'Online Room — create a room, share the code or invite link, and friends join from their own devices. Empty seats can be filled with bots, and everyone can react with emotes during the game.',
    ],
    tips: [
      'Draw the most recognisable part first — a banana is a curve, a house is a square with a triangle roof.',
      'Guess fast: the speed bonus is worth up to 200 points, so an early guess can be worth double a late one.',
      'As the drawer, keep drawing even after someone guesses — every extra correct guess earns you 60 more points.',
      'Watch the letter hints when you are stuck: one revealed letter can turn a wild guess into the right word.',
    ],
    faqs: [
      { q: 'How many players can play Draw & Guess?', a: '2 to 10 players. You can mix real friends with bots — bots fill empty seats in online rooms and play as opponents in solo mode.' },
      { q: 'How does scoring work in Draw & Guess?', a: 'A correct guess scores 150 points plus a speed bonus of up to 200 points for guessing early, plus 50, 30 or 10 points for being the first, second or third to guess — up to 400 points. The drawer scores 60 points for every player who guesses correctly.' },
      { q: 'Can I play Draw & Guess online with friends?', a: 'Yes. Pick Online Room, tap Create room, and share the invite link or 6-letter code. Friends join from their own phones or computers — no download or sign-up. The host phone runs the room, so it needs to stay online with the game open.' },
      { q: 'What words are in Draw & Guess?', a: '205 funny, easy-to-draw words — animals, food, everyday objects and more. The drawer picks 1 of 3 words each round, so no two games play the same.' },
      { q: 'Can bots draw in Draw & Guess?', a: 'Yes. In Solo vs Bots, the computer opponents draw their own doodles for you to guess, and guess your drawings too.' },
      { q: 'Is Draw & Guess on Arqadex free?', a: 'Yes — completely free, no download, no account and no sign-up. Open the page in any browser on your phone or computer and play.' },
    ],
  },
  'bomb-arena': {
    description:
      'BOMB ARENA is Arqadex\'s chaotic bomb battle arena. Drop timed bombs on a 15×13 grid, blast wooden crates to reveal power-ups, and catch your rivals in cross-shaped explosions and chain reactions. Every player has 3 hearts — lose them all and you are out. The last one standing wins the round. Play solo against crafty bot bombers, pass-and-play on one keyboard, or open an online room and invite friends. 2 to 8 players, rounds of about 3 minutes, no downloads — just play.',
    howTo: [
      'Pick Solo vs Bots, Pass & Play, or Online Room.',
      'Online Room: tap Create room, share the 6-letter code or invite link, and friends join from their own devices.',
      'Move with W A S D or the arrow keys — on touch screens, use the on-screen controls.',
      'Drop a bomb with Space (or the bomb button), then run — it explodes after a short fuse in a cross shape.',
      'Blast wooden crates to reveal power-ups, dodge enemy blasts, and be the last one standing.',
    ],
    screenshots: [],
    rules: [
      'The arena is a 15×13 grid of open floor, solid walls and wooden crates. You can walk on open floor; walls and crates block you.',
      'A bomb explodes after a short timed fuse, blasting in a cross shape — up, down, left and right from where it was dropped. Do not stand in the blast.',
      'Blasts smash wooden crates, set off other bombs in chain reactions, and cost any rival caught in them a heart.',
      'Crates hide power-ups: +Bomb (carry one more bomb at a time), +Blast range (longer explosions), +Speed (move faster) and Shield (blocks one hit).',
      'Every player starts with 3 hearts. Lose all 3 and you are out of the round.',
      'Each round lasts about 3 minutes. The last player with hearts left when the timer ends — or the last one standing — wins the round.',
      'Bots play the same game as you: they place bombs, grab power-ups and run from blasts.',
    ],
    modes: [
      'Solo vs Bots — just you against crafty bot bombers. Pick how many rivals join the arena, 2 to 8 players.',
      'Pass & Play — two players on one keyboard. Player 1 uses W A S D, Player 2 uses the arrow keys. Bots fill the rest of the arena.',
      'Online Room — create a room, share the code or invite link, and friends join from their own devices. Empty seats are filled with bots, and everyone can react with emotes during the game.',
    ],
    tips: [
      'Never stand in the cross: after dropping a bomb, move at least two cells away in a direction the blast does not reach.',
      'Chain reactions are free damage — a bomb next to another bomb sets it off early, so bait rivals into a row of bombs.',
      'Grab +Blast range early: a longer blast clears more crates and catches runners who thought they were safe.',
      'A Shield blocks one hit, so grab it before walking into a crowded fight — it is a free mistake.',
      'When the timer is almost up, play safe: the player with the most hearts left wins, so surviving beats one risky kill.',
    ],
    faqs: [
      { q: 'How many players can play Bomb Arena?', a: '2 to 8 players. You can mix real friends with bots — bots fill empty seats in online rooms and play as rivals in solo mode and pass-and-play.' },
      { q: 'How do bombs work in Bomb Arena?', a: 'Drop a bomb and it explodes after a short timed fuse, blasting in a cross shape — up, down, left and right. Blasts smash crates, trigger other bombs in chain reactions, and cost any player caught in them a heart.' },
      { q: 'What power-ups are in Bomb Arena?', a: 'Crates hide four power-ups: +Bomb lets you carry one more bomb at a time, +Blast range makes your explosions longer, +Speed makes you move faster, and Shield blocks one hit.' },
      { q: 'How do you win a round in Bomb Arena?', a: 'Every player has 3 hearts. Lose all 3 and you are out. Be the last one standing — or have the most hearts left when the roughly 3-minute timer ends — to win the round.' },
      { q: 'Can I play Bomb Arena online with friends?', a: 'Yes. Pick Online Rooms, tap Create room, and share the invite link or 6-letter code. Friends join from their own phones or computers — no download or sign-up. The host phone runs the room, so it needs to stay online with the game open.' },
      { q: 'Is Bomb Arena on Arqadex free?', a: 'Yes — completely free, no download, no account and no sign-up. Open the page in any browser on your phone or computer and play.' },
    ],
  },
  'bluff-master': {
    description:
      'BLUFF MASTER is Arqadex\'s bluffing party game. Every round shows a funny question with one real answer — and everyone secretly writes a fake answer that sounds true. All the answers get shuffled together, everyone votes for the one they think is real, and the best liar walks away with the points. 120 funny questions across Animals, Food, Movies, Science, Funny Facts and Around the World, 3 to 8 players, about 5 to 10 minutes a game. Play solo against cheeky bots, pass-and-play on one phone, or open an online room and invite friends. No downloads, no accounts — just lie well.',
    howTo: [
      'Pick Solo vs Bots, Pass & Play, or Online Room.',
      'Online Room: tap Create room, share the 6-letter code or invite link, and friends join from their own devices.',
      'Every round shows a funny question. Secretly write a fake answer that sounds true — if you actually know the real answer, type it: it counts as a correct pick.',
      'All answers get shuffled together with the real one. Vote for the answer you think is the truth — you cannot vote for your own fake.',
      'Score +100 for spotting the truth, and +50 for every player your fake answer fools. Most points after the final round takes the crown.',
    ],
    screenshots: [],
    rules: [
      'Each round shows a funny question with one real answer. Every player secretly writes a fake answer that sounds believable.',
      'If you actually know the real answer, type it in — it counts as a correct pick.',
      'All fake answers and the real answer are shuffled together and shown to everyone. You cannot vote for your own fake.',
      'Everyone votes for the answer they think is the real one.',
      'Score +100 for spotting the truth, and +50 for every player your fake answer fools.',
      'Games last 5, 8 or 10 rounds — chosen when the game starts. The player with the most points after the final round wins.',
      'In Solo vs Bots you play at a table of 3 to 8 players against cheeky bots; in Pass & Play, 2 to 8 friends share one device and bots can fill the table to at least 4 players.',
    ],
    modes: [
      'Solo vs Bots — just you against a table of cheeky bots. Pick a table of 3 to 8 players and play anytime.',
      'Pass & Play — one phone, 2 to 8 friends. Pass it around and keep your fakes secret. Bots can fill the table to at least 4 players.',
      'Online Room — create a room, share the code or invite link, and friends join from their own devices. Everyone can react with emotes during the game.',
    ],
    tips: [
      'The best fakes are almost true: copy the shape of a real answer — same length, same style, one small twist.',
      'Watch for answers that try too hard — the real answer is often the plainest one on the board.',
      'If you know the real answer, type it in: it counts as a correct pick and nobody can fool you that round.',
      'Learn your friends: the player who always writes long, fancy fakes is bluffing — the short confident one might be telling the truth.',
    ],
    faqs: [
      { q: 'How many players can play Bluff Master?', a: '3 to 8 players. You can mix real friends with bots — bots fill empty seats in online rooms and play as opponents in solo mode and pass-and-play.' },
      { q: 'How does scoring work in Bluff Master?', a: 'You score +100 for spotting the real answer, and +50 for every player your fake answer fools. If you actually know the real answer, typing it counts as a correct pick. The most points after the final round wins.' },
      { q: 'What questions are in Bluff Master?', a: '120 funny questions across 6 categories: Animals, Food, Movies, Science, Funny Facts and Around the World. Every round picks a fresh question, so no two games play the same.' },
      { q: 'How long is a game of Bluff Master?', a: 'About 5 to 10 minutes. Games last 5, 8 or 10 rounds — you choose when the game starts.' },
      { q: 'Can I play Bluff Master online with friends?', a: 'Yes. Pick Online Room, tap Create room, and share the invite link or 6-letter code. Friends join from their own phones or computers — no download or sign-up. The host phone runs the room, so it needs to stay online with the game open.' },
      { q: 'Is Bluff Master on Arqadex free?', a: 'Yes — completely free, no download, no account and no sign-up. Open the page in any browser on your phone or computer and play.' },
    ],
  },
  jhatka: {
    description:
      'JHATKA is a Chatpata reaction duel for couples — and anyone with fast fingers. Stare at the screen. The moment it turns green, slam your side. Too early and you get the jhatka; too slow and you lose the round. Best of 3 rounds on one phone, first to 2 wins. Play together on the same phone, or practice solo against the bot.',
    howTo: [
      'Both players hold their side of the phone.',
      'Wait for the screen to turn green.',
      'The instant it turns green, tap your side.',
      'Too early is a false start and loses the round. First to 2 round wins takes the match.',
    ],
    screenshots: ['/games/jhatka/shot-1.png', '/games/jhatka/shot-2.png'],
  },
  'tap-dhamaka': {
    description:
      'TAP DHAMAKA is a Chatpata tap race for couples. Ten seconds. Two thumbs. Whoever taps more wins the round. Best of 3 rounds on one phone, first to 2 wins — pure speed, no skill needed, just ungliyaan on fire. Play together on the same phone, or practice solo against the bot.',
    howTo: [
      'Both players hold their side of the phone.',
      'When the timer starts, tap your side as fast as you can.',
      'You have 10 seconds. Most taps wins the round.',
      'Best of 3 rounds — first to 2 round wins takes the match.',
    ],
    screenshots: ['/games/tap-dhamaka/shot-1.png', '/games/tap-dhamaka/shot-2.png'],
  },
  'hawa-hockey': {
    description:
      'HAWA HOCKEY is Chatpata air hockey for couples. The puck floats on air, the paddle is in your hand — drag it, block, and smash the puck into your partner\'s goal. First to 3 goals wins, with a 60-second cap. One phone, two players, zero mercy. Or practice solo against the bot.',
    howTo: [
      'Each player drags their paddle with a finger.',
      'Push the puck into your opponent\'s goal to score.',
      'First to 3 goals wins the match.',
      'If nobody reaches 3 in 60 seconds, most goals wins.',
    ],
    screenshots: ['/games/hawa-hockey/shot-1.png', '/games/hawa-hockey/shot-2.png'],
  },
  yaaddasht: {
    description:
      'YAADDASHT is a Chatpata memory duel for couples. Flip two cards. Find the pair. Remember where everything is — because your partner is watching the same board. 8 pairs on one phone, most pairs wins. A quiet game with loud consequences. Play together, or practice solo against the bot.',
    howTo: [
      'Take turns flipping two cards.',
      'If they match, you keep the pair and go again.',
      'If they don\'t, remember where they were — the cards flip back.',
      'Most pairs at the end wins the match.',
    ],
    screenshots: ['/games/yaaddasht/shot-1.png', '/games/yaaddasht/shot-2.png'],
  },
  'pehchan-kaun': {
    description:
      'PEHCHAN KAUN is the Chatpata know-me quiz for couples. How well does your partner really know you? Answer questions about yourself, then your partner guesses your answer — 6 rounds, most correct guesses wins. It is the real test of pyaar, on one phone. No downloads, no accounts.',
    howTo: [
      'One player answers a question about themselves — secretly.',
      'The partner guesses what they answered.',
      'Correct guess scores a point.',
      '6 rounds. Most correct guesses wins.',
    ],
    screenshots: ['/games/pehchan-kaun/shot-1.png', '/games/pehchan-kaun/shot-2.png'],
  },
  'neon-duel': {
    description:
      'NEON DUEL is Arqadex\'s first real multiplayer game. Create a room, share the link, and duel your friends, your group — or your partner — in a fastest-finger reaction battle. No downloads, no accounts, peer-to-peer. Up to 6 players in a group, or a 1v1 couples duel. Fastest finger wins.',
    howTo: [
      'Create a room and share the link with your friends.',
      'Everyone joins the room from their own phone.',
      'Wait for the signal, then tap as fast as you can.',
      'Fastest finger wins the round. Play again to settle it.',
    ],
    screenshots: ['/games/neon-duel/shot-1.png', '/games/neon-duel/shot-2.png'],
  },
  'neon-outlaw': {
    description:
      'NEON OUTLAW is Arqadex\'s first open-city game. You are KAI, a street racer new to Neon City. Do the Fixer\'s jobs, win street races against rival crews, and survive the heat. Walk neon streets, jack sports cars and vans, explore the beach, docks and park, and play the full story chain — a GTA-style sandbox in your browser, no downloads.',
    howTo: [
      'Walk the neon streets with WASD or the on-screen joystick.',
      'Talk to the Fixer to take jobs.',
      'Jack a car and race rival crews — win to earn cash and respect.',
      'Watch out for the heat. Finish the story chain to become the Outlaw.',
    ],
    screenshots: ['/games/neon-outlaw/shot-1.png', '/games/neon-outlaw/shot-2.png'],
  },
  'protocol-zero': {
    description:
      'PROTOCOL ZERO is a high-pressure human response experiment. Escalating neural simulations test your reflex, tolerance, decision patterns and psychological endurance. How far can you go before the protocol breaks you?',
    howTo: [
      'Follow the on-screen prompts as fast as you can.',
      'Each round gets faster and harder.',
      'One wrong move costs you. Survive as many rounds as you can.',
    ],
    screenshots: ['/games/protocol-zero/shot-1.png', '/games/protocol-zero/shot-2.png'],
  },
  'baldys-escape': {
    description:
      'BALDYS ESCAPE is a fast glitch runner. Navigate corrupted digital landscapes where reality is fragmented and speed is everything. Jump, dodge, and outrun the corruption.',
    howTo: [
      'Run automatically — you control the jump.',
      'Tap or press Space to jump over gaps and glitches.',
      'Time your jumps. One fall ends the run.',
    ],
    screenshots: ['/games/baldys-escape/shot-1.png', '/games/baldys-escape/shot-2.png'],
  },
  'merge-ball': {
    description:
      'MERGE BALL is a physics-driven chaotic merge experience with neon arcade aesthetics. Drop, collide, and evolve unstable quantum spheres. Merge the small ones, grow the big ones, and don\'t let the board fill up.',
    howTo: [
      'Drop balls from the top of the board.',
      'When two identical balls touch, they merge into a bigger one.',
      'Bigger merges score more. Keep the board from overflowing.',
    ],
    screenshots: ['/games/merge-ball/shot-1.png', '/games/merge-ball/shot-2.png'],
  },
  'quantum-drift': {
    description:
      'QUANTUM DRIFT is a physics racer through superposition states. Pilot your craft through a track that exists in multiple paths at once — until observed. Bend the track, drift the corners, and finish first.',
    howTo: [
      'Steer with the arrow keys or on-screen controls.',
      'Drift through corners to keep your speed.',
      'The track shifts as you race — stay on the path.',
    ],
    screenshots: ['/games/quantum-drift/shot-1.png', '/games/quantum-drift/shot-2.png'],
  },
  'signal-collapse': {
    description:
      'SIGNAL COLLAPSE is a puzzle race through collapsing neon infrastructure. Trace corrupted signals before the entire network fails. Every second counts.',
    howTo: [
      'Trace the signal path through the network.',
      'Reconnect the broken links before the collapse spreads.',
      'Finish before the timer runs out.',
    ],
  },
  'vi-battle': {
    description:
      'VI-BATTLE is a voice-controlled neural combat simulator. Your voice is the weapon — phonetic commands directly control real-time cybernetic warfare. Shout to fight.',
    howTo: [
      'Allow microphone access when asked.',
      'Speak the commands shown on screen to attack and defend.',
      'Louder and clearer commands hit harder.',
    ],
  },
  'multiplayer-psych': {
    description:
      'MULTIPLAYER PSYCH turns social dynamics into game loops. Collective behaviour shapes emergent narratives — the people are the mechanic.',
    howTo: [
      'Join a session with your group.',
      'Follow the prompts and make your choices.',
      'Watch how the group\'s behaviour shapes the story.',
    ],
  },
  'reflex-rush': {
    description:
      'REFLEX RUSH is the arcade\'s own built-in reaction test. Wait for the flash, strike as fast as you can, and beat your best time. No install, no account.',
    howTo: [
      'Wait for the screen to flash.',
      'Tap the instant it changes.',
      'Your reaction time is scored. Beat your best.',
    ],
  },
  'aim-trainer': {
    description:
      'AIM TRAINER is thirty seconds of pure aim. Endless targets, one timer. Click fast, miss nothing, and chase a score the cabinet remembers.',
    howTo: [
      'Targets appear at random. Click them as fast as you can.',
      'You have 30 seconds. Each hit scores.',
      'Misses cost you. Chase the high score.',
    ],
  },
}

export function gameDetail(g: Game): GameDetail {
  const d = GAME_DETAILS[g.id] ?? {}
  return {
    description: d.description ?? g.tagline,
    howTo: d.howTo ?? DETAIL_DEFAULTS.howTo,
    screenshots: d.screenshots ?? [],
    rules: d.rules,
    modes: d.modes,
    tips: d.tips,
    faqs: d.faqs,
  }
}

export function pickRandomGame(excludeId?: string): Game {
  const pool = LIVE_GAMES.filter((g) => g.id !== excludeId)
  return pool[Math.floor(Math.random() * pool.length)]
}

/**
 * Today's Pick — deterministic, so everyone sees the same game on the
 * same day and it changes at midnight (local date, YYYY-MM-DD).
 */
export function pickOfDay(date = new Date()): Game {
  const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
  let hash = 0
  for (let i = 0; i < key.length; i++) hash = (hash * 31 + key.charCodeAt(i)) >>> 0
  return LIVE_GAMES[hash % LIVE_GAMES.length]
}

