/**
 * VI-BATTLE — mobile touch controls + small-screen layout.
 *
 * Why this file exists: vi-battle ships as a prebuilt static bundle
 * (public/vi-battle-static/) rendered inside GameShell's iframe, with no
 * in-repo source. The bundle is keyboard-only (WASD/arrows move, W jump,
 * S shield, Space melee, F fire, E/Shift overdrive — `initKeyboardListeners`
 * on window), so the only way to make it playable on touch is to inject a
 * touch layer into the bundle's own document that drives the SAME input
 * path: it dispatches synthetic KeyboardEvents with the same `code` values
 * the game's listeners already read. No bundle code is modified, desktop
 * keyboard behaviour is untouched, and this whole file only activates on
 * small touch screens ((max-width: 900px) and (pointer: coarse)).
 *
 * What it adds:
 *  - Virtual joystick (bottom-left): left/right movement (KeyA/KeyD held
 *    while pushed), push up to jump (KeyW). Pointer + touch events.
 *  - Action buttons (bottom-right, >= 44px): JUMP (KeyW), MELEE (Space),
 *    FIRE (KeyF), SHIELD (KeyS, hold-to-block), plus START (Enter) and
 *    PAUSE (KeyP) — Enter is the only way to start a match without a
 *    keyboard or a microphone, so START is essential, not a bonus.
 *  - Mobile layout: the arena panel moves first (visible at load, no
 *    scrolling past the voice panels), full-bleed canvas, and the voice
 *    transducer / COMPUTATIONAL INVOCATION GRID panels are collapsed by
 *    default behind a VOICE CONTROLS toggle — optional, never the only
 *    input path.
 *  - Controls are fixed overlays at the bottom corners, semi-transparent,
 *    sitting below the arena (arena is at the top) and above the shell's
 *    floating FULLSCREEN button, so they never cover the play area.
 */
(function () {
  'use strict';

  // Small touch screens only — desktop keeps the keyboard-only layout.
  if (!window.matchMedia('(max-width: 900px) and (pointer: coarse)').matches) return;

  var KEYMAP = { KeyW: 'w', KeyA: 'a', KeyS: 's', KeyD: 'd', KeyF: 'f', Space: ' ', Enter: 'Enter', KeyP: 'p' };

  /* --- Same input path as the keyboard: synthetic KeyboardEvents --- */
  var held = Object.create(null);
  function dispatch(type, code) {
    window.dispatchEvent(new KeyboardEvent(type, {
      code: code, key: KEYMAP[code] || code, bubbles: true, cancelable: true,
    }));
  }
  function setKey(code, down) {
    if (held[code] === down) return;
    held[code] = down;
    dispatch(down ? 'keydown' : 'keyup', code);
  }
  function tapKey(code) {
    setKey(code, true);
    window.setTimeout(function () { setKey(code, false); }, 120);
  }
  function releaseAll() {
    Object.keys(held).forEach(function (c) { setKey(c, false); });
  }
  window.addEventListener('blur', releaseAll);
  document.addEventListener('visibilitychange', function () { if (document.hidden) releaseAll(); });

  /* --- Styles: mobile layout + touch controls (theme-matched neon) --- */
  var CSS = [
    '@media (max-width: 900px) and (pointer: coarse) {',
    '  html, body { touch-action: manipulation; }',
    '  #app { padding: 8px 8px 0 !important; max-width: 100% !important; }',
    '  .vib-dashboard { gap: 10px !important; }',
    '  .vib-header { flex-wrap: wrap; gap: 6px; padding-bottom: 6px; margin-bottom: 0; }',
    '  .header-glitch { font-size: 1.05rem; letter-spacing: 1px; }',
    '  .system-status { font-size: .68rem; padding: 3px 8px; }',
    // Arena first, full-bleed, visible at load — no scrolling past the
    // voice panels to reach the fight.
    '  .dashboard-grid { display: flex !important; flex-direction: column; gap: 10px; }',
    '  .game-panel { order: -1; padding: 10px; }',
    '  .game-panel .panel-header { margin-bottom: 8px; padding-bottom: 5px; }',
    '  .game-canvas-container { min-height: 200px; }',
    '  .game-canvas-container canvas { width: 100% !important; max-width: none !important; height: auto !important; }',
    '  .game-controls-help { display: none !important; }',
    // Voice transducer + invocation grid: optional, collapsed by default.
    '  .control-panel, .mappings-panel { display: none !important; }',
    '  body.vib-show-voice .control-panel, body.vib-show-voice .mappings-panel { display: flex !important; }',
    '  .vib-touch-hint { font-family: var(--font-hud); color: #ffffff59; text-align: center; font-size: .68rem; letter-spacing: .5px; margin-top: 8px; }',
    '  .vib-voice-toggle { width: 100%; margin-top: 8px; padding: 10px; min-height: 44px; }',
    // Touch layer: fixed bottom corners, above the shell FULLSCREEN pill
    // (bottom ~48px in the parent page) and below the arena at the top.
    '  .vib-touch-layer { position: fixed; left: 0; right: 0; bottom: max(76px, calc(env(safe-area-inset-bottom, 0px) + 64px)); height: 0; z-index: 9999; pointer-events: none; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; -webkit-tap-highlight-color: transparent; }',
    '  .vib-stick { position: absolute; left: 14px; bottom: 0; width: 128px; height: 128px; border-radius: 50%; border: 2px solid rgba(0,240,255,.55); background: rgba(13,20,35,.45); backdrop-filter: blur(2px); pointer-events: auto; touch-action: none; }',
    '  .vib-stick::after { content: "MOVE"; position: absolute; left: 0; right: 0; bottom: 10px; text-align: center; font-family: var(--font-hud); font-size: .6rem; letter-spacing: 2px; color: rgba(0,240,255,.6); }',
    '  .vib-stick-knob { position: absolute; left: 50%; top: 50%; width: 56px; height: 56px; border-radius: 50%; border: 2px solid var(--neon-cyan); background: rgba(0,240,255,.35); box-shadow: 0 0 14px rgba(0,240,255,.45); transform: translate(-50%, -50%); }',
    '  .vib-actions { position: absolute; right: 14px; bottom: 0; display: grid; grid-template-columns: 60px 60px; gap: 10px; pointer-events: auto; }',
    '  .vib-act { width: 60px; height: 60px; min-width: 60px; min-height: 60px; border-radius: 50%; border: 2px solid; background: rgba(13,20,35,.55); backdrop-filter: blur(2px); color: #fff; font-family: var(--font-hud); cursor: pointer; touch-action: none; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1px; padding: 0; }',
    '  .vib-act-label { font-size: .72rem; font-weight: 700; letter-spacing: .5px; }',
    '  .vib-act-sub { font-size: .55rem; opacity: .65; letter-spacing: 1px; }',
    '  .vib-act-fire { border-color: var(--neon-purple); box-shadow: 0 0 12px rgba(189,0,255,.35); }',
    '  .vib-act-shield { border-color: var(--neon-cyan); box-shadow: 0 0 12px rgba(0,240,255,.35); }',
    '  .vib-act-melee { border-color: var(--neon-red); box-shadow: 0 0 12px rgba(255,59,48,.35); }',
    '  .vib-act-jump { border-color: var(--neon-green); box-shadow: 0 0 12px rgba(0,255,102,.35); }',
    '  .vib-act.vib-active { filter: brightness(1.7); transform: scale(.93); }',
    '  .vib-utils { position: absolute; left: 50%; transform: translateX(-50%); bottom: 0; display: flex; gap: 6px; pointer-events: auto; }',
    '  .vib-util { width: 44px; height: 44px; min-height: 44px; border-radius: 10px; border: 1.5px solid rgba(0,240,255,.55); background: rgba(13,20,35,.55); backdrop-filter: blur(2px); color: var(--neon-cyan); font-family: var(--font-hud); font-size: .6rem; font-weight: 700; letter-spacing: .5px; cursor: pointer; touch-action: none; padding: 0; }',
    '  .vib-util.vib-active { filter: brightness(1.7); transform: scale(.94); }',
    '}',
  ].join('\n');

  function injectCSS() {
    var style = document.createElement('style');
    style.id = 'vib-mobile-controls-style';
    style.textContent = CSS;
    document.head.appendChild(style);
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  /**
   * Press binding for action buttons. Pointer events are primary; touch
   * events are also wired (for browsers without PointerEvent) but skip
   * when a pointerdown already handled the same touch, so one physical
   * press never fires twice. preventDefault + touch-action:none stop the
   * press from scrolling/zooming the page.
   */
  function bindPress(node, onDown, onUp) {
    var lastPointerTs = 0;
    function stamp(e) { return (e && e.timeStamp) || Date.now(); }
    function markActive(on) { node.classList.toggle('vib-active', on); }
    node.addEventListener('pointerdown', function (e) {
      e.preventDefault();
      lastPointerTs = stamp(e);
      try { node.setPointerCapture(e.pointerId); } catch (err) { /* noop */ }
      markActive(true);
      onDown(e);
    });
    node.addEventListener('pointerup', function (e) { e.preventDefault(); markActive(false); onUp(e); });
    node.addEventListener('pointercancel', function () { markActive(false); onUp(); });
    node.addEventListener('lostpointercapture', function () { markActive(false); onUp(); });
    node.addEventListener('touchstart', function (e) {
      if (stamp(e) - lastPointerTs < 300) { e.preventDefault(); return; }
      e.preventDefault();
      markActive(true);
      onDown(e);
    }, { passive: false });
    node.addEventListener('touchend', function (e) {
      if (stamp(e) - lastPointerTs < 300) { e.preventDefault(); return; }
      e.preventDefault();
      markActive(false);
      onUp(e);
    }, { passive: false });
    node.addEventListener('touchcancel', function () { markActive(false); onUp(); });
    node.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  }

  function actionButton(label, sub, code, kind) {
    var b = el('button', 'vib-act vib-act-' + kind);
    b.type = 'button';
    b.setAttribute('aria-label', label);
    var lab = el('span', 'vib-act-label', label);
    var s = el('span', 'vib-act-sub', sub);
    b.appendChild(lab);
    b.appendChild(s);
    // Hold-to-press for every action: keydown on press, keyup on release.
    // That matches the keyboard exactly (movement/shield are held-state,
    // jump/melee/fire trigger on keydown).
    bindPress(b, function () { setKey(code, true); }, function () { setKey(code, false); });
    return b;
  }

  /* --- Virtual joystick: horizontal move, push up to jump --- */
  function buildJoystick() {
    var base = el('div', 'vib-stick');
    base.setAttribute('aria-label', 'Move joystick — drag left or right to move, push up to jump');
    var knob = el('div', 'vib-stick-knob');
    base.appendChild(knob);
    var activeId = null;
    var jumped = false;
    var R = 42;
    var lastPointerTs = 0;

    function center() {
      var r = base.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    }
    function update(cx, cy) {
      var c = center();
      var dx = cx - c.x, dy = cy - c.y;
      var len = Math.sqrt(dx * dx + dy * dy);
      if (len > R) { dx = dx * R / len; dy = dy * R / len; }
      knob.style.transform = 'translate(calc(-50% + ' + dx + 'px), calc(-50% + ' + dy + 'px))';
      if (dx < -14) { setKey('KeyA', true); setKey('KeyD', false); }
      else if (dx > 14) { setKey('KeyD', true); setKey('KeyA', false); }
      else { setKey('KeyA', false); setKey('KeyD', false); }
      // Push up = jump, once per push (re-arms when the stick drops).
      if (dy < -26 && !jumped) { jumped = true; tapKey('KeyW'); }
      else if (dy > -10) { jumped = false; }
    }
    function end() {
      activeId = null; jumped = false;
      knob.style.transform = 'translate(-50%, -50%)';
      setKey('KeyA', false); setKey('KeyD', false);
    }

    base.addEventListener('pointerdown', function (e) {
      e.preventDefault();
      lastPointerTs = e.timeStamp || Date.now();
      if (activeId !== null) return;
      activeId = e.pointerId;
      try { base.setPointerCapture(e.pointerId); } catch (err) { /* noop */ }
      update(e.clientX, e.clientY);
    });
    base.addEventListener('pointermove', function (e) {
      if (e.pointerId !== activeId) return;
      e.preventDefault();
      update(e.clientX, e.clientY);
    });
    base.addEventListener('pointerup', function (e) { if (e.pointerId === activeId) end(); });
    base.addEventListener('pointercancel', function () { end(); });
    base.addEventListener('touchstart', function (e) {
      if ((e.timeStamp || Date.now()) - lastPointerTs < 300) { e.preventDefault(); return; }
      e.preventDefault();
      if (activeId !== null) return;
      var t = e.changedTouches[0];
      activeId = 't' + t.identifier;
      update(t.clientX, t.clientY);
    }, { passive: false });
    base.addEventListener('touchmove', function (e) {
      if ((e.timeStamp || Date.now()) - lastPointerTs < 300) { e.preventDefault(); return; }
      e.preventDefault();
      for (var i = 0; i < e.changedTouches.length; i++) {
        var t = e.changedTouches[i];
        if ('t' + t.identifier === activeId) update(t.clientX, t.clientY);
      }
    }, { passive: false });
    base.addEventListener('touchend', function (e) {
      if ((e.timeStamp || Date.now()) - lastPointerTs < 300) { e.preventDefault(); return; }
      e.preventDefault();
      for (var i = 0; i < e.changedTouches.length; i++) {
        if ('t' + e.changedTouches[i].identifier === activeId) end();
      }
    }, { passive: false });
    base.addEventListener('touchcancel', function () { end(); });
    base.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    return base;
  }

  function buildControls() {
    var layer = el('div', 'vib-touch-layer');
    layer.setAttribute('aria-label', 'Touch controls');

    layer.appendChild(buildJoystick());

    var utils = el('div', 'vib-utils');
    utils.appendChild((function () {
      var b = el('button', 'vib-util', 'START');
      b.type = 'button';
      b.setAttribute('aria-label', 'Start match');
      bindPress(b, function () { setKey('Enter', true); }, function () { setKey('Enter', false); });
      return b;
    })());
    utils.appendChild((function () {
      var b = el('button', 'vib-util', 'PAUSE');
      b.type = 'button';
      b.setAttribute('aria-label', 'Pause match');
      bindPress(b, function () { setKey('KeyP', true); }, function () { setKey('KeyP', false); });
      return b;
    })());
    layer.appendChild(utils);

    var cluster = el('div', 'vib-actions');
    cluster.appendChild(actionButton('FIRE', 'F', 'KeyF', 'fire'));
    cluster.appendChild(actionButton('SHIELD', 'HOLD · S', 'KeyS', 'shield'));
    cluster.appendChild(actionButton('MELEE', 'SPACE', 'Space', 'melee'));
    cluster.appendChild(actionButton('JUMP', 'W', 'KeyW', 'jump'));
    layer.appendChild(cluster);

    document.body.appendChild(layer);
  }

  /* --- Voice panels: collapsed by default, toggleable, never removed --- */
  function buildVoiceToggle() {
    var panel = document.querySelector('.game-panel');
    if (!panel) return;
    var hint = el('div', 'vib-touch-hint',
      'LEFT STICK TO MOVE · BUTTONS TO FIGHT · ROTATE PHONE FOR A BIGGER ARENA');
    panel.appendChild(hint);
    var btn = el('button', 'vib-btn primary vib-voice-toggle', 'VOICE CONTROLS — SHOW');
    btn.type = 'button';
    btn.addEventListener('click', function () {
      var show = document.body.classList.toggle('vib-show-voice');
      btn.textContent = show ? 'VOICE CONTROLS — HIDE' : 'VOICE CONTROLS — SHOW';
    });
    panel.appendChild(btn);
  }

  function init() {
    injectCSS();
    buildControls();
    buildVoiceToggle();
  }

  // The bundle is a deferred module script; its buildUI() runs before
  // DOMContentLoaded, but poll defensively so ordering never matters.
  if (document.getElementById('game-canvas')) {
    init();
  } else {
    var tries = 0;
    var id = window.setInterval(function () {
      if (document.getElementById('game-canvas') || ++tries > 100) {
        window.clearInterval(id);
        if (document.getElementById('game-canvas')) init();
      }
    }, 50);
  }
})();
