'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, Maximize, Minimize, RefreshCw, Palette, Loader2, Trophy, Info, X, Clock, Play, Share2, Check } from 'lucide-react'
import CustomCursor from '@/components/CustomCursor'
import { ThemeProvider, useTheme } from '@/components/theme'
import { THEMES, recordPlay, getPlays, getVault, addVaultScore, getBestVaultScore, ARCADE_EVENT, type ThemeId, type VaultEntry } from '@/lib/arcade'
import { GAMES, gameDetail } from '@/lib/games'

/**
 * GameShell — the frame every game plays inside.
 *
 * Two things a bare <iframe> could never do:
 *  1. Carry the arcade theme INTO the game. Static game builds have their
 *     own hard-coded colours, so the shell tints the whole game with a
 *     per-theme CSS filter and re-skins the frame, header and loader.
 *  2. Carry the custom cursor INTO the game. The parent page never sees
 *     mouse movement over an iframe, so the shell injects a small
 *     dot-and-ring cursor into the game's own document (same origin),
 *     coloured from the active theme.
 * If the game document refuses injection (cross-origin, sandbox), the
 * shell still works — the frame, tint and header just carry the theme.
 *
 * v2.2 adds a third thing: a drawer with a live session timer, the
 * game's own description, and the Score Vault — player-entered scores
 * for games that cannot report their scores back to the arcade.
 */
const IFRAME_FILTER: Record<ThemeId, string> = {
  neon: 'none',
  synthwave: 'hue-rotate(-25deg) saturate(1.25)',
  matrix: 'sepia(0.45) hue-rotate(60deg) saturate(2.4) brightness(0.95)',
  daylight: 'brightness(1.08) saturate(1.05) contrast(0.98)',
}

const CURSOR_ACCENT: Record<ThemeId, string> = {
  neon: '#00f5ff',
  synthwave: '#ff71ce',
  matrix: '#00ff66',
  daylight: '#ff2d78',
}

const IN_GAME_CURSOR_JS = `
(function () {
  if (window.__arqadexCursor) return;
  window.__arqadexCursor = true;
  var dot = document.createElement('div');
  var ring = document.createElement('div');
  dot.id = 'arqadex-cursor-dot';
  ring.id = 'arqadex-cursor-ring';
  document.body.appendChild(dot);
  document.body.appendChild(ring);
  var x = -100, y = -100, rx = -100, ry = -100, raf = 0;
  function frame() {
    rx += (x - rx) * 0.16; ry += (y - ry) * 0.16;
    dot.style.transform = 'translate(' + (x - 4) + 'px,' + (y - 4) + 'px)';
    ring.style.transform = 'translate(' + (rx - 20) + 'px,' + (ry - 20) + 'px)';
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);
  document.addEventListener('mousemove', function (e) { x = e.clientX; y = e.clientY; });
  document.addEventListener('mouseover', function (e) {
    var t = e.target;
    var hot = t && t.closest ? !!t.closest('a,button,canvas,[data-cursor="hover"]') : false;
    ring.classList.toggle('arq-hover', hot);
  });
  document.addEventListener('mousedown', function () {
    var s = document.createElement('div');
    s.className = 'arqadex-cursor-ripple';
    s.style.left = (x - 20) + 'px'; s.style.top = (y - 20) + 'px';
    document.body.appendChild(s);
    setTimeout(function () { s.remove(); }, 450);
  });
})();
`

const IN_GAME_CURSOR_CSS = `
#arqadex-cursor-dot, #arqadex-cursor-ring { position: fixed; top: 0; left: 0; pointer-events: none; z-index: 2147483647; }
#arqadex-cursor-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--arq-cursor, #00f5ff); box-shadow: 0 0 10px var(--arq-cursor, #00f5ff), 0 0 22px var(--arq-cursor, #00f5ff); }
#arqadex-cursor-ring { width: 40px; height: 40px; border-radius: 50%; border: 1.5px solid var(--arq-cursor, #00f5ff); opacity: 0.7; transition: width .18s, height .18s, opacity .18s; }
#arqadex-cursor-ring.arq-hover { width: 60px; height: 60px; opacity: 1; }
.arqadex-cursor-ripple { position: fixed; width: 40px; height: 40px; border-radius: 50%; border: 2px solid var(--arq-cursor, #00f5ff); pointer-events: none; z-index: 2147483647; animation: arq-ripple .45s ease-out forwards; }
@keyframes arq-ripple { from { transform: scale(.4); opacity: .9; } to { transform: scale(1.8); opacity: 0; } }
`

function injectGameCursor(iframe: HTMLIFrameElement, theme: ThemeId) {
  try {
    const doc = iframe.contentDocument
    if (!doc || !doc.body) return
    if (window.matchMedia('(pointer: coarse)').matches) return
    // v2.4: games that ship their own cursor (Quantum Drift's neon
    // dot-and-ring) keep it — injecting a second one on top would
    // double the cursor and was the reported "cursor not there" mess.
    if (doc.getElementById('qd-cursor-dot')) return
    doc.documentElement.style.setProperty('--arq-cursor', CURSOR_ACCENT[theme])
    if (!doc.getElementById('arqadex-cursor-style')) {
      const style = doc.createElement('style')
      style.id = 'arqadex-cursor-style'
      style.textContent = '* { cursor: none !important; }' + IN_GAME_CURSOR_CSS
      doc.head.appendChild(style)
      const script = doc.createElement('script')
      script.textContent = IN_GAME_CURSOR_JS
      doc.body.appendChild(script)
    }
  } catch {
    // Cross-origin or sandboxed game: the shell tint still applies.
  }
}

function fmtElapsed(ms: number) {
  const s = Math.floor(ms / 1000)
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`
}

function ShellInner({ gameId, title, src }: { gameId: string; title: string; src: string }) {
  const { theme, setTheme } = useTheme()
  const [loaded, setLoaded] = useState(false)
  const [isFull, setIsFull] = useState(false)
  const [drawer, setDrawer] = useState(false)
  const [shared, setShared] = useState(false)
  // v2.7 fullscreen shell: the header floats over the game instead of
  // shrinking it, and hides itself during play so the game owns the
  // whole viewport. Re-show via the floating "⋯" pill or any pointer
  // activity near the top of the frame.
  const [headerVisible, setHeaderVisible] = useState(true)
  const hideTimer = useRef<number | null>(null)
  const triedAutoFs = useRef(false)
  // v2.7.1 shell fixes (live-check findings): the floating header used
  // to sit ON TOP of the game's top edge, clipping the game's own
  // title/HUD. The game container is now pushed below the header by
  // exactly the header's measured height while it is visible, and
  // returns to true edge-to-edge (top 0) when it auto-hides.
  const headerRef = useRef<HTMLElement | null>(null)
  const [headerH, setHeaderH] = useState(56)
  useEffect(() => {
    const el = headerRef.current
    if (!el) return
    const measure = () => setHeaderH(el.offsetHeight || 56)
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  // The floating "⋯ MENU" pill and floating fullscreen button are
  // viewport-anchored (fixed) so no wrapper geometry can ever push
  // them off-screen — but they must not stick around over the SEO
  // section below the game when the player scrolls down, so they only
  // render while the shell is in view.
  const [shellInView, setShellInView] = useState(true)
  useEffect(() => {
    const onScroll = () => {
      const r = wrapRef.current?.getBoundingClientRect()
      setShellInView(!r || (r.bottom > 0 && r.top < window.innerHeight))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])
  // ?tutorial=1 (from the game's store page): show the how-to-play
  // guide over the game first. Read client-side: the play page is
  // statically exported, so the server never sees the query string.
  const [showTutorial, setShowTutorial] = useState(false)
  useEffect(() => {
    try {
      if (new URLSearchParams(window.location.search).get('tutorial') === '1') setShowTutorial(true)
    } catch {}
  }, [])

  /* v2.6.4 — traffic lever: one-tap share from every game. The link copied
     is this play page itself, so a friend opens the same game instantly.
     Native share sheet where the device offers one, clipboard otherwise. */
  const shareGame = useCallback(async () => {
    const url = window.location.href
    const text = `${title} on ARQADEX — play instantly, no downloads.`
    try {
      if (navigator.share) { await navigator.share({ title: `${title} — ARQADEX`, text, url }) }
      else throw new Error('no native share')
    } catch {
      try { await navigator.clipboard.writeText(url) }
      catch {
        const ta = document.createElement('textarea')
        ta.value = url
        document.body.appendChild(ta)
        ta.select()
        document.execCommand('copy')
        document.body.removeChild(ta)
      }
    }
    setShared(true)
    window.setTimeout(() => setShared(false), 2000)
  }, [title])
  const [elapsed, setElapsed] = useState(0)
  const [score, setScore] = useState('')
  const [note, setNote] = useState('')
  const [saved, setSaved] = useState(false)
  const [vault, setVault] = useState<VaultEntry[]>([])
  const wrapRef = useRef<HTMLDivElement>(null)
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const [frameKey, setFrameKey] = useState(0)
  const startedAt = useRef(Date.now())

  const game = GAMES.find((g) => g.id === gameId)
  const plays = getPlays()[gameId] ?? 0
  const best = getBestVaultScore(gameId)

  useEffect(() => {
    recordPlay(gameId)
  }, [gameId])

  useEffect(() => {
    const id = setInterval(() => setElapsed(Date.now() - startedAt.current), 1000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    const refresh = () => setVault(getVault().filter((e) => e.gameId === gameId))
    refresh()
    window.addEventListener(ARCADE_EVENT, refresh)
    return () => window.removeEventListener(ARCADE_EVENT, refresh)
  }, [gameId])

  useEffect(() => {
    if (iframeRef.current) injectGameCursor(iframeRef.current, theme)
  }, [theme, frameKey, loaded])

  useEffect(() => {
    const onChange = () => {
      setIsFull(!!document.fullscreenElement)
      // Leaving fullscreen (or entering it) is a good moment to show
      // the header again so the player can find the controls.
      setHeaderVisible(true)
    }
    document.addEventListener('fullscreenchange', onChange)
    return () => document.removeEventListener('fullscreenchange', onChange)
  }, [])

  // v2.7: auto-hide the floating header after 4s of no pointer
  // activity over the shell chrome. Pointer events over the game
  // itself land in the iframe document, so the timer only tracks the
  // shell area — the floating "⋯" pill always brings the header back.
  useEffect(() => {
    const arm = () => {
      if (hideTimer.current) window.clearTimeout(hideTimer.current)
      hideTimer.current = window.setTimeout(() => setHeaderVisible(false), 4000)
    }
    arm()
    const wrap = wrapRef.current
    wrap?.addEventListener('pointermove', arm)
    wrap?.addEventListener('pointerdown', arm)
    return () => {
      if (hideTimer.current) window.clearTimeout(hideTimer.current)
      wrap?.removeEventListener('pointermove', arm)
      wrap?.removeEventListener('pointerdown', arm)
    }
  }, [])

  // v2.7: first tap on the shell chrome tries true browser fullscreen.
  // The tap is a valid user gesture; a denial is swallowed so the game
  // never breaks. (Taps inside the game hit the iframe document, not
  // this wrapper — the prominent fullscreen button covers those.)
  const tryAutoFullscreen = useCallback(() => {
    if (triedAutoFs.current || document.fullscreenElement) return
    triedAutoFs.current = true
    wrapRef.current?.requestFullscreen().catch(() => {})
  }, [])

  const cycleTheme = useCallback(() => {
    const idx = THEMES.findIndex((t) => t.id === theme)
    setTheme(THEMES[(idx + 1) % THEMES.length].id)
  }, [theme, setTheme])

  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {})
    } else {
      wrapRef.current?.requestFullscreen().catch(() => {})
    }
  }, [])

  const saveScore = () => {
    const n = Number(score)
    if (!Number.isFinite(n)) return
    addVaultScore(gameId, n, note)
    setScore('')
    setNote('')
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  const current = THEMES.find((t) => t.id === theme) ?? THEMES[0]

  // UNO-only shell tint: the UNO game itself is light blue (#8ecfff),
  // so the ARQADEX / VAULT / timer header above it used to look like a
  // separate dark strip. Override the theme variables on this wrapper
  // only when gameId is 'uno' — every other game gets no override and
  // behaves exactly as before.
  const unoShellVars = gameId === 'uno'
    ? ({
        '--bg': '#8ecfff',
        '--bg2': '#bfe4ff',
        '--panel': '#8ecfff',
        '--text': '#0b2540',
        '--muted': '#174a73',
        '--accent': '#0b5fa5',
        '--accent2': '#e10600',
        '--on-accent': '#ffffff',
        '--border': 'rgba(11, 60, 110, 0.25)',
      } as React.CSSProperties)
    : undefined

  // Terra Claim-only shell tint, same pattern as UNO: the game itself
  // is a warm atlas palette (parchment, sea-green, terracotta), so the
  // ARQADEX / VAULT / timer header above it used to look like a
  // separate dark strip. Override the theme variables on this wrapper
  // only when gameId is 'terra-claim' — every other game gets no
  // override and behaves exactly as before.
  const terraShellVars = gameId === 'terra-claim'
    ? ({
        '--bg': '#f7f1e1',
        '--bg2': '#efe6cf',
        '--panel': '#f7f1e1',
        '--text': '#3a2e1f',
        '--muted': '#6b5a41',
        '--accent': '#2e7d6b',
        '--accent2': '#c96f4a',
        '--on-accent': '#ffffff',
        '--border': 'rgba(58, 46, 31, 0.25)',
      } as React.CSSProperties)
    : undefined

  return (
    <div
      ref={wrapRef}
      onPointerDown={tryAutoFullscreen}
      className="relative w-full h-[100dvh] overflow-hidden"
      style={{ ...unoShellVars, ...terraShellVars, background: 'var(--bg)', color: 'var(--text)' }}
    >
      <CustomCursor />
      {/* v2.7: slim floating overlay header — the game underneath is
          the full viewport (100dvh), never a box below a header bar. */}
      <header
        ref={headerRef}
        className={`absolute top-0 inset-x-0 z-30 flex items-center gap-3 px-4 py-3 transition-all duration-300 ${headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'}`}
        style={{ background: 'color-mix(in srgb, var(--panel) 88%, transparent)', borderBottom: '1px solid var(--border)', backdropFilter: 'blur(12px)' }}
      >
        <a href="/" className="inline-flex items-center gap-2 text-sm font-bold tracking-widest" style={{ color: 'var(--muted)' }}>
          <ArrowLeft className="w-4 h-4" /> ARCADE
        </a>
        <div className="flex-1 min-w-0">
          <h1 className="font-black truncate" style={{ fontFamily: 'var(--font-orbitron)', color: 'var(--accent)' }}>
            {title}
          </h1>
        </div>
        <span className="hidden md:inline-flex items-center gap-1.5 px-2 py-1 rounded text-[10px] tracking-widest" style={{ border: '1px solid var(--border)', color: 'var(--muted)', fontFamily: 'var(--font-orbitron)' }}>
          <Clock className="w-3 h-3" /> {fmtElapsed(elapsed)}
        </span>
        <span
          className="hidden sm:inline-block px-2 py-1 rounded text-[10px] tracking-widest"
          style={{ border: '1px solid var(--border)', color: 'var(--muted)', fontFamily: 'var(--font-orbitron)' }}
        >
          THEME: {current.label}
        </span>
        <button
          onClick={shareGame}
          title="Share this game — send a friend straight here"
          className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-bold tracking-widest transition-transform hover:scale-105"
          style={{ background: 'color-mix(in srgb, var(--accent) 14%, transparent)', color: 'var(--accent)', border: '1px solid var(--border)' }}
        >
          {shared ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />} <span className="hidden sm:inline">{shared ? 'COPIED!' : 'SHARE'}</span>
        </button>
        <button
          onClick={() => setDrawer((v) => !v)}
          title="About this game & Score Vault"
          className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-bold tracking-widest transition-transform hover:scale-105"
          style={{ background: drawer ? 'var(--accent)' : 'color-mix(in srgb, var(--accent) 14%, transparent)', color: drawer ? 'var(--on-accent)' : 'var(--accent)', border: '1px solid var(--border)' }}
        >
          <Trophy className="w-4 h-4" /> <span className="hidden sm:inline">VAULT</span>
        </button>
        <button
          onClick={cycleTheme}
          title="Cycle theme — the game re-tints with it"
          className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-bold tracking-widest transition-transform hover:scale-105"
          style={{ background: 'var(--accent)', color: 'var(--on-accent)' }}
        >
          <Palette className="w-4 h-4" /> <span className="hidden sm:inline">THEME</span>
        </button>
        <button
          onClick={() => setFrameKey((k) => k + 1)}
          title="Reload game"
          className="p-2 rounded-lg"
          style={{ border: '1px solid var(--border)', color: 'var(--muted)' }}
        >
          <RefreshCw className="w-4 h-4" />
        </button>
        <button
          onClick={toggleFullscreen}
          title={isFull ? 'Exit fullscreen' : 'Fullscreen — play edge to edge'}
          className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-bold tracking-widest transition-transform hover:scale-105"
          style={{ background: 'var(--accent)', color: 'var(--on-accent)' }}
        >
          {isFull ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />} <span className="hidden sm:inline">FULLSCREEN</span>
        </button>
      </header>

      {/* v2.7.1: when the header auto-hides, this pill is the way back.
          Viewport-anchored (fixed) and clearly labelled, so it can never
          be pushed off-screen or blend into the game's own top-right
          controls — the live check read the old tiny "⋯" pill as a
          clipped sliver next to the game's Quit button. Hidden once the
          player scrolls past the game, so it never floats over the SEO
          text below. */}
      {!headerVisible && shellInView && (
        <button
          onClick={() => setHeaderVisible(true)}
          title="Show menu"
          aria-label="Show menu"
          className="fixed z-50 inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-bold tracking-widest shadow-lg"
          style={{ top: 'max(8px, env(safe-area-inset-top))', right: 'max(8px, env(safe-area-inset-right))', background: 'color-mix(in srgb, var(--panel) 94%, transparent)', color: 'var(--muted)', border: '1px solid var(--border)', backdropFilter: 'blur(12px)' }}
        >
          ⋯ MENU
        </button>
      )}
      {!isFull && shellInView && (
        <button
          onClick={toggleFullscreen}
          title="Fullscreen — play edge to edge"
          aria-label="Fullscreen"
          className="fixed z-50 inline-flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold tracking-widest shadow-lg transition-transform hover:scale-105"
          style={{ bottom: 'max(12px, env(safe-area-inset-bottom))', right: 'max(12px, env(safe-area-inset-right))', background: 'var(--accent)', color: 'var(--on-accent)', fontFamily: 'var(--font-orbitron)' }}
        >
          <Maximize className="w-4 h-4" /> FULLSCREEN
        </button>
      )}

      {drawer && (
        <div className="absolute top-0 inset-x-0 z-40 max-h-[45vh] overflow-y-auto px-4 py-4" style={{ background: 'var(--panel)', borderBottom: '1px solid var(--border)' }}>
          <div className="max-w-3xl mx-auto grid md:grid-cols-2 gap-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <h2 className="font-orbitron font-bold flex items-center gap-2" style={{ fontFamily: 'var(--font-orbitron)' }}>
                  <Info className="w-4 h-4" style={{ color: 'var(--accent)' }} /> ABOUT THIS EXPERIMENT
                </h2>
                <button onClick={() => setDrawer(false)} aria-label="Close drawer" className="p-1" style={{ color: 'var(--muted)' }}><X className="w-4 h-4" /></button>
              </div>
              {game && <p className="text-sm leading-relaxed mb-3" style={{ color: 'var(--muted)' }}>{game.tagline}</p>}
              {game && (
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {game.tags.map((t) => (
                    <span key={t} className="px-2 py-0.5 text-xs rounded" style={{ border: '1px solid var(--border)', color: 'var(--muted)', fontFamily: 'var(--font-orbitron)' }}>{t}</span>
                  ))}
                </div>
              )}
              <p className="text-xs leading-relaxed" style={{ color: 'var(--muted)' }}>
                Session: {fmtElapsed(elapsed)} in this frame · {plays} play{plays === 1 ? '' : 's'} counted from the arcade
                {game ? ` · ${game.players} · ${game.mood}` : ''}. Controls live inside the game itself — check its own
                menu or tutorial first.
              </p>
            </div>
            <div>
              <h2 className="font-orbitron font-bold flex items-center gap-2 mb-2" style={{ fontFamily: 'var(--font-orbitron)' }}>
                <Trophy className="w-4 h-4" style={{ color: 'var(--accent2)' }} /> SCORE VAULT
              </h2>
              <p className="text-xs leading-relaxed mb-3" style={{ color: 'var(--muted)' }}>
                These games don&apos;t report scores back to the arcade, so the vault runs on trust:
                type the final score you saw in the game. It stays in this browser only.
              </p>
              <div className="flex gap-2 mb-2">
                <input
                  value={score}
                  onChange={(e) => setScore(e.target.value)}
                  inputMode="numeric"
                  placeholder="Your final score"
                  className="flex-1 min-w-0 px-3 py-2 rounded-lg text-sm outline-none"
                  style={{ background: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--text)' }}
                />
                <input
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Note (optional)"
                  className="flex-1 min-w-0 px-3 py-2 rounded-lg text-sm outline-none"
                  style={{ background: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--text)' }}
                />
                <button onClick={saveScore} disabled={score.trim() === '' || !Number.isFinite(Number(score))} className="px-4 py-2 rounded-lg text-xs font-bold tracking-widest disabled:opacity-40" style={{ background: 'var(--accent)', color: 'var(--on-accent)', fontFamily: 'var(--font-orbitron)' }}>
                  {saved ? 'SAVED ✓' : 'SAVE'}
                </button>
              </div>
              {best ? (
                <p className="text-sm mb-2" style={{ color: 'var(--text)' }}>
                  Your best here: <b style={{ color: 'var(--accent)' }}>{best.score.toLocaleString()}</b>
                  {best.note ? ` — ${best.note}` : ''}
                </p>
              ) : (
                <p className="text-sm mb-2" style={{ color: 'var(--muted)' }}>No vault score yet for this game.</p>
              )}
              {vault.length > 0 && (
                <ul className="space-y-1">
                  {vault.slice(0, 5).map((e, i) => (
                    <li key={`${e.at}-${i}`} className="flex justify-between gap-3 text-xs" style={{ color: 'var(--muted)' }}>
                      <span>{e.score.toLocaleString()}{e.note ? ` — ${e.note}` : ''}</span>
                      <span>{new Date(e.at).toLocaleDateString()}</span>
                    </li>
                  ))}
                </ul>
              )}
              <a href="/#cabinet" className="inline-flex items-center gap-1 text-xs font-bold mt-3" style={{ color: 'var(--accent)' }}>
                <Play className="w-3 h-3" /> See all vault bests in Your Cabinet →
              </a>
            </div>
          </div>
        </div>
      )}

      {/* v2.7.1: the game owns the whole viewport MINUS the header while
          the header is visible (top = measured header height, so the
          header never clips the game's own title/HUD), and returns to
          true edge-to-edge (top 0) the moment the header auto-hides.
          The 300ms top transition matches the header's slide. */}
      <div className="absolute inset-x-0 bottom-0 transition-[top] duration-300 ease-in-out" style={{ top: headerVisible ? headerH : 0, background: '#000' }}>
        {!loaded && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3" style={{ background: 'var(--bg)', color: 'var(--muted)' }}>
            <Loader2 className="w-8 h-8 animate-spin" style={{ color: 'var(--accent)' }} />
            <span className="text-xs tracking-[0.3em]" style={{ fontFamily: 'var(--font-orbitron)' }}>
              LOADING THE LAB…
            </span>
          </div>
        )}
        {showTutorial && game && (
          <div className="absolute inset-0 z-20 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.82)', backdropFilter: 'blur(6px)' }}>
            <div className="max-w-md w-full rounded-2xl p-6" style={{ background: 'var(--panel)', border: '1px solid var(--border)' }}>
              <h2 className="font-black text-lg mb-1" style={{ fontFamily: 'var(--font-orbitron)', color: 'var(--accent)' }}>
                HOW TO PLAY — {title}
              </h2>
              <p className="text-xs mb-4" style={{ color: 'var(--muted)' }}>A quick guide before you jump in.</p>
              <ol className="space-y-2.5 mb-5">
                {(gameDetail(game).howTo).map((step, i) => (
                  <li key={i} className="flex gap-3 text-sm leading-relaxed" style={{ color: 'var(--text)' }}>
                    <span className="shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-black" style={{ background: 'var(--accent)', color: 'var(--on-accent)' }}>{i + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
              <button
                onClick={() => setShowTutorial(false)}
                className="w-full py-3 rounded-xl font-black text-sm tracking-widest transition-transform hover:scale-[1.02] active:scale-95"
                style={{ background: 'var(--accent)', color: 'var(--on-accent)', fontFamily: 'var(--font-orbitron)' }}
              >
                GOT IT — PLAY
              </button>
            </div>
          </div>
        )}
        <iframe
          key={frameKey}
          ref={iframeRef}
          src={src}
          title={title}
          className="w-full h-full border-0"
          style={{ filter: IFRAME_FILTER[theme] }}
          onLoad={(e) => {
            setLoaded(true)
            injectGameCursor(e.currentTarget, theme)
            // Quantum Drift (and other keyboard games) only receive keys
            // when the frame has focus — give it focus on load so the
            // first keypress works without an extra click.
            try { e.currentTarget.focus() } catch {}
          }}
          allow="autoplay; fullscreen; gamepad; microphone"
        />
      </div>
    </div>
  )
}

export default function GameShell({ gameId, title, src }: { gameId: string; title: string; src: string }) {
  return (
    <ThemeProvider>
      <ShellInner gameId={gameId} title={title} src={src} />
    </ThemeProvider>
  )
}
