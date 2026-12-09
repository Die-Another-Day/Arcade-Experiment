import GameShell from '@/components/GameShell'

// Mobile touch controls (virtual joystick + action buttons) and the
// small-screen arena layout live in the game's own static bundle —
// public/vi-battle-static/assets/mobile-controls.js, loaded by
// public/vi-battle-static/index.html. The game is a prebuilt bundle
// rendered inside GameShell's iframe, so the touch layer has to be
// injected into that document: it dispatches the same KeyboardEvents
// the bundle's initKeyboardListeners already handles, and restyles the
// bundle's own layout (arena first, voice panels collapsible).
// Desktop keyboard controls are untouched by it.

export default function ViBattlePage() {
  return <GameShell gameId="vi-battle" title="VI-BATTLE" src="/vi-battle-static/index.html" />
}
