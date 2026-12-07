'use client'

import { motion } from 'framer-motion'
import { Play, Users } from 'lucide-react'
import { GAMES, type Game } from '@/lib/games'

// The 14 new multiplayer games, in launch order.
const SPOTLIGHT_IDS = [
  'draw-guess',
  'bomb-arena',
  'bluff-master',
  'mini-mayhem',
  'quiz-royale',
  'word-clash',
  'reflex-rush',
  'chess-blitz',
  'connect-4-battle',
  'sea-battle',
  'ultimate-tic-tac-toe',
  'neon-drift-battle',
  'snake-royale',
  'tank-wars',
] as const

const SPOTLIGHT_GAMES: Game[] = SPOTLIGHT_IDS
  .map((id) => GAMES.find((g) => g.id === id))
  .filter((g): g is Game => Boolean(g))

function ScreenshotVisual({ game }: { game: Game }) {
  const c = game.color
  return (
    <div className="relative w-full aspect-video overflow-hidden" style={{ background: '#0a0a12' }}>
      <img
        src={`/games/${game.id}/shot-1.png`}
        alt={`${game.title} gameplay`}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
      />
      <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/40 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-0.5" style={{ background: c }} />
      <span className="absolute top-2 right-2 flex items-center gap-1 px-2 py-1 rounded text-[10px] font-bold tracking-widest" style={{ background: `${c}18`, border: `1px solid ${c}55`, color: c, fontFamily: 'var(--font-orbitron)' }}>
        <span className="w-1.5 h-1.5 rounded-full status-live" style={{ background: c }} /> NEW
      </span>
    </div>
  )
}

export default function MultiplayerSpotlight() {
  return (
    <section id="multiplayer" className="relative py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-8 h-px" style={{ background: 'var(--accent)' }} />
          <span className="text-xs tracking-widest" style={{ color: 'var(--accent)', fontFamily: 'var(--font-orbitron)' }}>
            NEW — PLAY TOGETHER
          </span>
        </div>
        <h2 className="font-syne text-5xl md:text-7xl font-black mb-4" style={{ color: 'var(--text)', fontFamily: 'var(--font-syne)' }}>
          PLAY <span style={{ color: 'var(--accent)' }}>TOGETHER</span>
        </h2>
        <p className="max-w-xl mb-12" style={{ color: 'var(--muted)' }}>
          14 new multiplayer games — solo vs bots, pass-and-play, or online rooms with friends. No downloads.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {SPOTLIGHT_GAMES.map((game, i) => (
            <motion.article
              key={game.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: (i % 4) * 0.08 }}
              className="relative rounded-xl overflow-hidden group flex flex-col"
              style={{ background: 'var(--panel)', border: '1px solid var(--border)' }}
            >
              <ScreenshotVisual game={game} />
              <div className="p-5 flex flex-col flex-1">
                <h3 className="font-orbitron text-lg font-black mb-1" style={{ color: 'var(--text)', fontFamily: 'var(--font-orbitron)' }}>
                  {game.title}
                </h3>
                <p className="text-xs mb-3 flex items-center gap-1.5" style={{ color: 'var(--muted)' }}>
                  <Users className="w-3.5 h-3.5 shrink-0" style={{ color: game.color }} />
                  {game.players} · {game.mood}
                </p>
                <p className="text-sm leading-relaxed mb-4 line-clamp-2" style={{ color: 'var(--muted)' }}>
                  {game.tagline}
                </p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {game.tags.slice(0, 3).map((t) => (
                    <span key={t} className="px-2 py-0.5 text-xs rounded" style={{ border: `1px solid ${game.color}22`, color: game.color, background: `${game.color}0d`, fontFamily: 'var(--font-orbitron)' }}>
                      {t}
                    </span>
                  ))}
                </div>
                <a
                  href={game.url}
                  aria-label={`Play ${game.title} online free on Arqadex`}
                  className="mt-auto block text-center py-2.5 rounded text-xs font-bold tracking-widest transition-transform hover:scale-[1.01]"
                  style={{ background: game.color, color: '#0a0a12', fontFamily: 'var(--font-orbitron)' }}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Play className="w-3.5 h-3.5" fill="currentColor" /> PLAY NOW
                  </span>
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
