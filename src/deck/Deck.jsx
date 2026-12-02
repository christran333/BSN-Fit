import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { SLIDES } from './slides.jsx';
import { DeckCtl } from './context.js';
import { Icon, Mark } from './ui.jsx';
import { useRoute, go as goRoute } from '../router.js';
import { store, DEMO_TOKEN } from '../store.js';
import './deck.css';

const N = SLIDES.length;
const indexFrom = (path) => {
  const n = parseInt(path.split('/')[2], 10);
  return Number.isFinite(n) ? Math.min(Math.max(n, 1), N) - 1 : 0;
};

/** The canvas takes the window's shape so slides fill the whole screen
    (16:10 MacBooks, 4K, ultrawide). Designed at 1080 tall × 1920 wide;
    extra room goes to the layout. Beyond 4:3 or 2.4:1 it stops growing and
    the deck background (same color as the slide) fills the rest. */
const BASE = 16 / 9;
const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);
function useCanvas() {
  const calc = () => {
    const vw = window.innerWidth, vh = window.innerHeight, a = vw / vh;
    const w = 1920 * clamp(a / BASE, 1, 2.4 / BASE);
    const h = 1080 * clamp(BASE / a, 1, BASE / (4 / 3));
    return { w, h, s: Math.min(vw / w, vh / h) };
  };
  const [c, setC] = useState(calc);
  useLayoutEffect(() => {
    const on = () => setC(calc());
    window.addEventListener('resize', on);
    document.addEventListener('fullscreenchange', on);
    return () => { window.removeEventListener('resize', on); document.removeEventListener('fullscreenchange', on); };
  }, []);
  return c;
}

// ── presentation timer: counts up to the 7-minute slot ─────────────
// A switch: it only runs when you click it (or press T); click again to pause. Kept in sessionStorage, so a refresh mid-talk keeps the time.
const LIMIT = 7 * 60;
const fmt = (sec) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, '0')}`;
function useTimer() {
  const load = () => { try { return JSON.parse(sessionStorage.getItem('fc-timer')) || { acc: 0, since: null }; } catch { return { acc: 0, since: null }; } };
  const [t, setT] = useState(load);
  const [, tick] = useState(0);
  useEffect(() => { try { sessionStorage.setItem('fc-timer', JSON.stringify(t)); } catch { /* ignore */ } }, [t]);
  useEffect(() => { if (!t.since) return undefined; const id = setInterval(() => tick((x) => x + 1), 250); return () => clearInterval(id); }, [t.since]);
  const toggle = useCallback(() => setT((v) => (v.since ? { acc: v.acc + Date.now() - v.since, since: null } : { ...v, since: Date.now() })), []);
  const reset = useCallback(() => setT({ acc: 0, since: null }), []);
  return { sec: (t.acc + (t.since ? Date.now() - t.since : 0)) / 1000, running: !!t.since, toggle, reset };
}

const toggleFullscreen = () => {
  if (document.fullscreenElement) document.exitFullscreen?.();
  else document.documentElement.requestFullscreen?.().catch(() => {});
};

// start every presentation from a clean demo (Jordan, first text)
let seeded = false;

export default function Deck() {
  const path = useRoute();
  const index = indexFrom(path);
  const prev = useRef(index);
  const dir = index >= prev.current ? 1 : -1;
  useEffect(() => { prev.current = index; }, [index]);

  if (!seeded) { seeded = true; store.scenario(DEMO_TOKEN, 'first', false); }

  const canvas = useCanvas();
  const timer = useTimer();
  const [demo, setDemo] = useState(false); // a live phone has the keyboard
  const [idle, setIdle] = useState(false);
  const [navNear, setNavNear] = useState(false); // the slide nav only shows with the pointer near the bottom, so it never sits over a slide while presenting

  const go = useCallback((i) => goRoute(`/deck/${Math.min(Math.max(i, 0), N - 1) + 1}`), []);
  // read the slide from the URL at the moment of the key press, so fast presses never use a stale number
  // a slide can take the arrow keys first (e.g. the pivots step through their four tabs): it returns true when it used the press
  const inner = useRef(null);
  const lastDir = useRef(1);
  const step = useCallback((delta) => {
    if (inner.current && inner.current(delta)) return;
    lastDir.current = delta;
    go(indexFrom(window.location.hash.replace(/^#/, '')) + delta);
  }, [go]);
  const setInner = useCallback((fn) => { inner.current = fn; }, []);
  const release = useCallback(() => {
    setDemo(false);
    if (document.activeElement?.tagName === 'IFRAME') document.activeElement.blur();
    window.focus();
  }, []);
  const ctl = useMemo(() => ({ go, setDemo, release, setInner, enteredFrom: () => lastDir.current }), [go, release, setInner]);

  // normalise #/deck → #/deck/1
  useEffect(() => { if (!/^\/deck\/\d+$/.test(path)) go(index); }, [path]);

  // only an arrow press sets the direction a slide is entered from; dots and links count as forward
  useEffect(() => { lastDir.current = 1; }, [index]);

  // leaving a slide always returns the keyboard to the deck
  useEffect(() => { release(); }, [index]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      const k = e.key;
      if (k === 'ArrowRight' || k === 'PageDown' || (k === ' ' && !e.shiftKey && tag !== 'VIDEO')) { e.preventDefault(); step(1); }
      else if (k === 'ArrowLeft' || k === 'PageUp' || (k === ' ' && e.shiftKey)) { e.preventDefault(); step(-1); }
      else if (k === 'Home') go(0);
      else if (k === 'End') go(N - 1);
      else if (k === 'f' || k === 'F') toggleFullscreen();
      else if (k === 't' || k === 'T') timer.toggle();
      else if (k === 'Escape') release();
    };
    const onMsg = (e) => { if (e.origin === window.location.origin && e.data?.fitcheck === 'esc') release(); };
    window.addEventListener('keydown', onKey);
    window.addEventListener('message', onMsg);
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('message', onMsg); };
  }, [index, go, release, timer.toggle]);

  // hide the controls when the mouse rests
  useEffect(() => {
    let t;
    const wake = (e) => {
      setIdle(false); clearTimeout(t); t = setTimeout(() => setIdle(true), 2200);
      if (e) setNavNear(e.clientY > window.innerHeight - 180);
    };
    wake();
    window.addEventListener('mousemove', wake);
    return () => { clearTimeout(t); window.removeEventListener('mousemove', wake); };
  }, []);

  const slide = SLIDES[index];
  const { Body } = slide;

  return (
    <DeckCtl.Provider value={ctl}>
      <MotionConfig reducedMotion="user">
        <div className={`deck theme-${slide.theme}${idle ? ' idle' : ''}`}>
          <div className="canvas" style={{ width: canvas.w, height: canvas.h, '--ey': `${(canvas.h - 1080) / 2}px`, '--s': canvas.s, transform: `translate(-50%, -50%) scale(${canvas.s})` }}>
            {/* One slide mounted at a time: the old one goes immediately and the new one
                fades in over the deck background (same colour), so nothing can get stuck
                half-way, however fast you press the keys or which way you go. */}
            <motion.section
              key={slide.id}
              className={`slide theme-${slide.theme}`}
              aria-label={`${index + 1} of ${N}: ${slide.title}`}
              initial={{ opacity: 0, x: dir * 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <Body />
            </motion.section>
          </div>

          {/* progress hairline, always on */}
          <div className="d-progress" aria-hidden="true"><motion.i animate={{ scaleX: (index + 1) / N }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} /></div>

          <a className="chrome home" href="#/home" title="Home"><Mark size={22} />Fit Check</a>

          {/* always-on slide counter, bottom right */}
          <div className="slide-no" aria-hidden="true">{String(index + 1).padStart(2, '0')}<em> / {N}</em></div>

          <div className={`timer${timer.running ? ' running' : ''}${timer.sec >= LIMIT - 60 && timer.sec < LIMIT ? ' warn' : ''}${timer.sec >= LIMIT ? ' over' : ''}`} role="timer" aria-label={`Presentation time ${fmt(timer.sec)} of 7:00`}>
            <button onClick={timer.toggle} aria-pressed={timer.running} title={timer.running ? 'Pause timer (T)' : 'Start timer (T)'}>
              {timer.running ? <Icon.pause size={14} /> : <Icon.play size={14} />}{fmt(timer.sec)}<em>/ 7:00</em>
            </button>
            <button className="t-reset" onClick={timer.reset} aria-label="Reset timer" title="Reset timer"><Icon.reset size={16} /></button>
          </div>

          <nav className={`chrome nav${navNear ? '' : ' away'}`} aria-label="Slides">
            <button className="nav-btn" onClick={() => step(-1)} disabled={index === 0} aria-label="Previous slide"><Icon.left size={20} /></button>
            <div className="dots">
              {SLIDES.map((s, i) => (
                <button key={s.id} className={`${i === index ? 'on' : ''}${s.section ? ' is-chapter' : ''}`} onClick={() => go(i)} aria-label={`Go to slide ${i + 1}: ${s.title}`} title={`${i + 1} · ${s.title}`} />
              ))}
            </div>
            <span className="count">{String(index + 1).padStart(2, '0')} <em>/ {N}</em></span>
            <button className="nav-btn" onClick={() => step(1)} disabled={index === N - 1} aria-label="Next"><Icon.right size={20} /></button>
            <button className="nav-btn" onClick={toggleFullscreen} aria-label="Fullscreen (F)" title="Fullscreen (F)"><Icon.expand size={18} /></button>
          </nav>

          <AnimatePresence>
            {demo && (
              <motion.div className="demo-pill" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                <span className="live-dot" />Demo has the keyboard · <kbd>Esc</kbd> to return
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </MotionConfig>
    </DeckCtl.Provider>
  );
}
