import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { R, Head, Icon, Mark, EASE, at, DUR } from './ui.jsx';
import LivePhone from './LivePhone.jsx';
import { useDeckCtl, useStatic } from './context.js';
import { TEAM, DEMO_TOKEN, store } from '../store.js';

const BASE = import.meta.env.BASE_URL;
const img = (f) => `${BASE}deck/${f}`;
const CONTACT = 'christophertran2005@gmail.com';
const COACH = TEAM.coach; // "Coach Newman", same as the app and the film

/* Slide copy lives right here in the JSX. Each slide is { id, theme, title, Body }.
   theme: 'light' | 'dark' | 'red' | 'paper'. Reorder SLIDES at the bottom to reorder the deck. */

// ── 01 · title ──────────────────────────────────────────────────
function Title() {
  return (
    <div className="s-title">
      <div className="size-marquee" aria-hidden="true">
        <div className="row"><span>XS S M L XL 2XL XS S M L XL 2XL&nbsp;</span><span>XS S M L XL 2XL XS S M L XL 2XL&nbsp;</span></div>
        <div className="row rev"><span>YS YM YL S M L YS YM YL S M L&nbsp;</span><span>YS YM YL S M L YS YM YL S M L&nbsp;</span></div>
      </div>
      <div className="pad col title-col">
        <R className="brand-row" y={10}><Mark size={44} /><span>Fit Check</span><i />BSN Sports × ATCM 4341</R>
        <div className="grow" />
        <Head as="h1" className="d-h1 xl" lines={['Team apparel ordering,', 'without the guesswork.']} d={0.15} />
        <R d={0.6} className="d-lede on-dark title-lede">One wrong uniform size can follow an athlete for an entire season.</R>
        <div className="grow" />
        <R d={0.85} className="title-foot">
          <span>Seulgi Kim</span><span>Dung Nguyen</span><span>Christopher Tran</span>
          <em>ATCM 4341.501 · December 2026</em>
        </R>
      </div>
    </div>
  );
}

// ── 02 · meet Jordan ────────────────────────────────────────────
function Jordan() {
  const pts = [
    [Icon.search, 'Can’t try it on, and every brand cuts differently.'],
    [Icon.lock, 'Custom orders can’t be returned.'],
    [Icon.clock, `${COACH} needs an answer by the deadline.`],
  ];
  return (
    <div className="pad split">
      <div className="col">
        <Head lines={['Jordan has one chance', 'to get the size right.']} />
        <R d={0.35} className="d-lede">Jordan Lee is 17 and plays for {TEAM.short} girls varsity. {COACH} just texted a link to order uniforms.</R>
        <ul className="pts">
          {pts.map(([Ic, t], i) => (
            <R as="li" key={i} d={0.55 + i * 0.12} x={-16} y={0}>
              <span className="pt-ic"><Ic size={34} /></span>{t}
            </R>
          ))}
        </ul>
      </div>
      <R d={0.3} y={40} className="phone-col">
        <LivePhone path={`/sms/${DEMO_TOKEN}`} scale={0.92} label="Jordan’s text thread" />
      </R>
    </div>
  );
}

// ── 03 · six tools ──────────────────────────────────────────────
const TOOLS = [
  [Icon.form, 'Forms', 'Collect sizes'],
  [Icon.chat, 'Group chat', 'Chase and answer'],
  [Icon.ruler, 'Size chart / AI', 'Guess the fit'],
  [Icon.sheet, 'Spreadsheet', 'Reconcile'],
  [Icon.template, 'Vendor template', 'Reformat'],
  [Icon.store, 'Vendor portal', 'Submit'],
];
function Tools() {
  const still = useStatic();
  const W = 1664;
  const tileW = 248;
  const gap = (W - tileW * 6) / 5;
  const cx = (i) => tileW / 2 + i * (tileW + gap);
  return (
    <div className="pad col s-center">
      <Head lines={['Six tools. One person', 'connecting them all.']} />
      <div className="tools">
        {TOOLS.map(([Ic, t, s], i) => (
          <R key={t} d={0.3 + i * 0.08} className="tool" style={{ width: tileW }}>
            <span className="tool-ic"><Ic size={44} /></span>
            <b>{t}</b>
            <span>{s}</span>
          </R>
        ))}
      </div>
      {/* bracket: each tool drops to one rail, the rail flows to the centre, one stem down to the coach */}
      <svg className="tool-lines" viewBox={`0 0 ${W} 112`} width={W} height={112} aria-hidden="true">
        {TOOLS.map((_, i) => (
          <motion.path key={i} d={`M ${cx(i)} 6 V 46`}
            initial={still ? false : { pathLength: 0 }} animate={{ pathLength: 1 }}
            transition={{ duration: 0.3, delay: at(1.1), ease: EASE }} />
        ))}
        {[[cx(0), W / 2], [cx(5), W / 2]].map(([from, to]) => (
          <motion.path key={from} d={`M ${from} 46 H ${to}`}
            initial={still ? false : { pathLength: 0 }} animate={{ pathLength: 1 }}
            transition={{ duration: 0.45, delay: at(1.1) + 0.28, ease: EASE }} />
        ))}
        <motion.path d={`M ${W / 2} 46 V 98`}
          initial={still ? false : { pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ duration: 0.25, delay: at(1.1) + 0.7, ease: EASE }} />
        <motion.circle cx={W / 2} cy={100} r={7} className="node"
          initial={still ? false : { scale: 0 }} animate={{ scale: 1 }} transition={{ delay: at(1.1) + 0.9, duration: 0.3, ease: EASE }} />
      </svg>
      <R d={1.6} className="banner tools-banner">
        <Icon.person size={28} />
        <span><b>One coach is the only link between all six tools,</b> for 30 to 70 items per order.</span>
      </R>
      <R d={2.0} className="foot-note">Every handoff is another chance for error.</R>
    </div>
  );
}

// ── 04 · research ───────────────────────────────────────────────
function Research() {
  const who = [
    [Icon.whistle, 'Organizers', 'Powerlifting, club soccer'],
    [Icon.run, 'Athletes', 'Lifting, soccer, volleyball'],
    [Icon.family, 'Parents', 'Youth sports'],
  ];
  const rows = [
    [Icon.database, <><b>Brand cuts differ.</b> S, M, L can’t be trusted.</>, 'Start from a shirt they already own'],
    [Icon.bubble, <><b>People already ask ChatGPT</b> to pick a size.</>, 'Explain the fit in plain words'],
    [Icon.repeat, <><b>Organizers re-key everything</b> and lose history each season.</>, 'One roster that remembers last order'],
  ];
  return (
    <div className="pad col">
      <Head lines={['What an outsider would miss.']} />
      <R d={0.3} className="who">
        {who.map(([Ic, t, s]) => (
          <div key={t} className="who-i"><span className="who-ic"><Ic size={36} /></span><div><b>{t}</b><span>{s}</span></div></div>
        ))}
        <div className="who-m">6 interviews · workflow mapping<br />review analysis · usability testing</div>
      </R>
      <div className="ins">
        <R d={0.5} y={0} className="ins-h"><span>What we heard</span><span /><span>So we designed for</span></R>
        {rows.map(([Ic, a, b], i) => (
          <div className="ins-row" key={i}>
            <R d={0.6 + i * 0.2} y={14} className="ins-a"><span className="ins-ic"><Ic size={30} /></span><span>{a}</span></R>
            <R d={0.75 + i * 0.2} y={0} x={-20} className="ins-arrow"><Icon.arrow size={40} /></R>
            <R d={0.85 + i * 0.2} y={14} className="ins-b">{b}</R>
          </div>
        ))}
      </div>
      <R d={1.5} className="foot-note">Synthesized from UTD club and youth apparel interviews · n = 6</R>
    </div>
  );
}

// ── 05 · journeys ───────────────────────────────────────────────
function Curve({ steps, values, low, d }) {
  const still = useStatic();
  const w = 720, h = 260, mx = 40;
  const x = (i) => mx + (i * (w - mx * 2)) / (steps.length - 1);
  const y = (v) => 30 + ((v - 345) / (460 - 345)) * (h - 70);
  const path = values.map((v, i) => `${i ? 'L' : 'M'} ${x(i)} ${y(v)}`).join(' ');
  return (
    <svg viewBox={`0 0 ${w} ${h + 50}`} className="curve" aria-hidden="true">
      <line x1={mx - 20} x2={w - mx + 20} y1={h} y2={h} className="axis" />
      <motion.path d={path} className="cline" initial={still ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.9, delay: at(d), ease: EASE }} />
      {values.map((v, i) => (
        <motion.g key={i} initial={still ? false : { opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: at(d) + 0.1 + i * 0.1, duration: 0.35, ease: EASE }} style={{ transformOrigin: `${x(i)}px ${y(v)}px` }}>
          {i === low && <circle cx={x(i)} cy={y(v)} r={22} className="pulse" />}
          <circle cx={x(i)} cy={y(v)} r={i === low ? 14 : 9} className={i === low ? 'cdot low' : 'cdot'} />
        </motion.g>
      ))}
      {steps.map((s, i) => <text key={s} x={x(i)} y={h + 40} className={`clabel${i === low ? ' low' : ''}`}>{s}</text>)}
    </svg>
  );
}
function Journeys() {
  return (
    <div className="pad col">
      <Head lines={['Two users. One broken system.']} />
      <div className="journeys">
        <R d={0.3} className="jr">
          <div className="jr-k">Player</div>
          <div className="jr-q">“Will this actually fit me?”</div>
          <Curve steps={['Request', 'Guess', 'Submit', 'Hope', 'Receive', 'Surprise']} values={[365, 445, 400, 409, 382, 418]} low={1} d={0.6} />
          <div className="jr-low"><b>Lowest point:</b> choosing a size with no try-on.</div>
        </R>
        <R d={0.45} className="jr">
          <div className="jr-k">Organizer</div>
          <div className="jr-q">“Did I get everyone’s size right?”</div>
          <Curve steps={['Form', 'Chase', 'Resolve', 'Copy', 'Confirm', 'Order']} values={[355, 400, 452, 418, 382, 364]} low={2} d={0.9} />
          <div className="jr-low"><b>Lowest point:</b> sizing guesswork with no tool to lean on.</div>
        </R>
      </div>
      <R d={2.2} className="banner red">Player doubt creates organizer chasing. One problem, two sides.</R>
    </div>
  );
}

// ── 06 · point of view ──────────────────────────────────────────
function Pov() {
  const cols = [
    ['Who', 'Jordan, a player', `and ${COACH}, who collects every size`],
    ['Needs', 'A size she can trust', 'before a no-return order locks in'],
    ['Because', 'Brand cuts differ', 'so labels mislead and people improvise'],
  ];
  return (
    <div className="pad col">
      <div className="pov">
        {cols.map(([k, a, b], i) => (
          <R key={k} d={0.15 + i * 0.12} className="pov-c"><span className="pov-k">{k}</span><b>{a}</b><span>{b}</span></R>
        ))}
      </div>
      <div className="grow" />
      <R d={0.6} className="hmw-k">How might we</R>
      <Head className="hmw" d={0.65} lines={['help players choose sizes with confidence,', 'while giving organizers a reliable way', 'to verify team orders?']} />
      <div className="grow" />
      <R d={1.2} className="chips-row">
        <span className="chips-k">Design principles</span>
        {['Trust', 'Simplicity', 'Connection'].map((c) => <span className="pchip" key={c}>{c}</span>)}
      </R>
    </div>
  );
}

// ── 07 · iteration ──────────────────────────────────────────────
const STAGES = [
  ['Sketch', 'Camera scan, % score, 8-step setup'],
  ['Lo-fi', 'Player, organizer and shopper concepts'],
  ['Test 1', '“What does 72% mean?”'],
  ['Revision', 'Reference item, plain-word reasons'],
  ['Test 2', 'Coaches want “Needs a look”'],
  ['Hi-fi', 'Phone web app, live today'],
];
const GALLERIES = {
  player: { title: 'Player flow · lo-fi wireframes', images: ['v1-player-flow.webp'] },
  org: { title: 'Organizer flow · desktop wireframes', images: ['v1-org-setup.webp', 'v1-org-roster.webp', 'v1-org-review.webp'] },
  shop: { title: 'Early concepts · measurement fit finder and a returns membership', images: ['v1-dung-finder.webp', 'v1-dung-results.webp', 'v1-dung-rally.webp'], wide: true },
};
function Iteration() {
  const [open, setOpen] = useState(null);
  const still = useStatic();
  return (
    <div className="pad col">
      <Head lines={['Many rounds of work, not one.']} />
      <div className="tl">
        <motion.div className="tl-line" initial={still ? false : { scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.9, delay: at(0.3), ease: EASE }} />
        {STAGES.map(([t, s], i) => (
          <R key={t} d={0.35 + i * 0.14} y={10} className="tl-s">
            <span className={`tl-dot${i === STAGES.length - 1 ? ' last' : ''}`} />
            <b>{t}</b>
            <span>{s}</span>
          </R>
        ))}
      </div>
      <div className="arts">
        <R d={1.1} as="button" className="art" onClick={() => setOpen('player')}>
          <div className="art-img"><img src={img('v1-player-flow.webp')} alt="Player flow wireframes: join, find size by reference, size result" /></div>
          <div className="art-cap"><span className="d-tag">Lo-fi</span>Player flow<Icon.expand size={22} /></div>
        </R>
        <R d={1.2} as="button" className="art" onClick={() => setOpen('org')}>
          <div className="art-img fan">
            <img src={img('v1-org-review.webp')} alt="" />
            <img src={img('v1-org-roster.webp')} alt="" />
            <img src={img('v1-org-setup.webp')} alt="Organizer desktop wireframes: create order, roster, review" />
          </div>
          <div className="art-cap"><span className="d-tag">Lo-fi</span>Organizer flow, desktop<Icon.expand size={22} /></div>
        </R>
        <R d={1.25} as="button" className="art" onClick={() => setOpen('shop')}>
          <div className="art-img fan wide">
            <img src={img('v1-dung-rally.webp')} alt="" />
            <img src={img('v1-dung-results.webp')} alt="" />
            <img src={img('v1-dung-finder.webp')} alt="Early concepts: measurement fit finder and a returns membership" />
          </div>
          <div className="art-cap"><span className="d-tag">Concept</span>Measure-and-match<Icon.expand size={22} /></div>
        </R>
        <R d={1.35} className="art hifi">
          <div className="art-img dark">
            <LivePhone path="/coach" scale={0.38} live={false} label="Hi-fi coach dashboard" />
            <LivePhone path={`/r/${DEMO_TOKEN}`} scale={0.38} live={false} label="Hi-fi fit check" />
          </div>
          <div className="art-cap"><span className="d-tag red">Hi-fi</span>Fit Check, on the phone</div>
        </R>
      </div>
      <Lightbox gallery={open && GALLERIES[open]} onClose={() => setOpen(null)} />
    </div>
  );
}
function Lightbox({ gallery, onClose }) {
  useEffect(() => {
    if (!gallery) return;
    const k = (e) => { if (['Escape', 'ArrowLeft', 'ArrowRight', ' ', 'PageDown', 'PageUp'].includes(e.key)) { e.stopImmediatePropagation(); e.preventDefault(); if (e.key === 'Escape' || e.key === ' ') onClose(); } };
    window.addEventListener('keydown', k, true);
    return () => window.removeEventListener('keydown', k, true);
  }, [gallery, onClose]);
  return (
    <AnimatePresence>
      {gallery && (
        <motion.div className="lightbox" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
          <div className="lb-head"><b>{gallery.title}</b><button className="icon-btn" onClick={onClose} aria-label="Close"><Icon.close size={28} /></button></div>
          <motion.div className={`lb-imgs${gallery.wide ? ' wide' : ''}`} initial={{ y: 30, scale: 0.97 }} animate={{ y: 0, scale: 1 }} transition={{ duration: 0.4, ease: EASE }}>
            {gallery.images.map((f) => <img key={f} src={img(f)} alt="" />)}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ── 08 · V2, the long flow ──────────────────────────────────
function LongFlow() {
  const [open, setOpen] = useState(false);
  const still = useStatic();
  const stats = [['22', 'screens'], ['8', 'step order setup'], ['4', 'ways to check fit']];
  return (
    <div className="pad col">
      <Head lines={['V2 did everything.', 'That was the problem.']} />
      <div className="lf">
        <R d={0.3} y={30} as="button" className="lf-map" onClick={() => setOpen(true)} aria-label="Open the full V2 flow">
          <img className={still ? '' : 'pan'} src={img('v2-flow.webp')} alt="V2: the full athlete and organizer flow, 22 screens" />
          <span className="lf-zoom"><Icon.expand size={22} />See every screen</span>
        </R>
        <div className="lf-side">
          {stats.map(([n, t], i) => (
            <R key={t} d={0.6 + i * 0.15} x={20} y={0} className="lf-stat"><b>{n}</b><span>{t}</span></R>
          ))}
          <R d={1.2} className="lf-final">
            <span className="d-tag red">Final</span>
            <b>One screen, five taps</b> for athletes. <b>One roster</b> for coaches.
          </R>
        </div>
      </div>
      <Lightbox gallery={open && { title: 'V2 · the full flow', images: ['v2-flow.webp'] }} onClose={() => setOpen(false)} />
    </div>
  );
}

// ── 09 · four pivots ────────────────────────────────────────────
function WireCamera() {
  return (
    <div className="wf wf-cam">
      <div className="wf-top">Scan your fit</div>
      <div className="wf-view">
        <span className="wf-body"><Icon.body size={150} /></span>
        <span className="c c-tl" /><span className="c c-tr" /><span className="c c-bl" /><span className="c c-br" />
      </div>
      <div className="wf-note">Stand 6 ft back. Arms out.</div>
      <div className="wf-shutter"><span /></div>
    </div>
  );
}
function WireScore() {
  return (
    <div className="wf">
      <div className="wf-top">Your fit match</div>
      <div className="wf-ring"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="50" className="bg" /><circle cx="60" cy="60" r="50" className="fg" /></svg><b>72%</b></div>
      <div className="wf-center">match for size <b>M</b></div>
      <div className="wf-bars"><i style={{ width: '80%' }} /><i style={{ width: '55%' }} /><i style={{ width: '68%' }} /></div>
      <div className="wf-btn">Add to order</div>
    </div>
  );
}
const PIVOTS = [
  { n: 1, t: 'Camera → reference', why: 'Privacy and accuracy doubts.', src: 'Critique and testing', V1: WireCamera, v2: `/r/${DEMO_TOKEN}`, v2cap: 'Starts from a size and brand they know' },
  { n: 2, t: 'Score → reasoning', why: 'Users asked what the % meant.', src: 'Usability testing', V1: WireScore, v2: '/r/sofia-k2r/done', v2cap: 'A size and the reasons, in plain words. No uncertain percentage.' },
  { n: 3, t: 'Generic → tailored', why: 'Seven typed measurements nobody knows. Returning players and growing kids need their own paths.', src: 'Research', V1img: 'v1-dung-finder.webp', v1cap: 'Measurement fit finder, desktop', v2: '/r/mia-7kq', v2cap: 'A parent gets a growth check, built on last season’s data when we have it.' },
  { n: 4, t: 'Long setup → Needs a look', why: 'Setup felt long; coaches need “Needs a look”.', src: 'Usability testing', V1img: 'v1-org-setup.webp', v1cap: 'Desktop setup, one long form', v2: '/coach', v2cap: 'The roster leads with who needs a look' },
];
function Pivots() {
  const [i, setI] = useState(0);
  const still = useStatic();
  const p = PIVOTS[i];
  const shown = still ? PIVOTS : [p];
  return (
    <div className="pad col">
      <Head lines={['We didn’t get it right the first time.']} />
      <div className="pv-wrap">
        <div className="pv-tabs" role="tablist" aria-label="Pivots">
          {PIVOTS.map((q, k) => (
            <R key={q.n} d={0.25 + k * 0.08} as="button" role="tab" aria-selected={k === i} className="pv-tab" onClick={() => setI(k)}>
              <span className="pv-n">Pivot {q.n}</span>
              <b>{q.t}</b>
              <span className="pv-why">{q.why}</span>
              <span className="pv-src">Source: {q.src}</span>
            </R>
          ))}
        </div>
        <div className="pv-stage">
          <AnimatePresence mode="wait" initial={false}>
            {shown.slice(0, 1).map((q) => (
              <motion.div key={q.n} className="pv-pair" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35, ease: EASE }}>
                <div className="pv-side">
                  <span className="vtag">V1</span>
                  {q.V1 ? <div className="wf-phone"><q.V1 /></div> : <div className="pv-desk"><img src={img(q.V1img)} alt="V1: desktop setup wireframe" /></div>}
                  <span className="pv-cap">{q.V1 ? 'Early concept, redrawn' : q.v1cap}</span>
                </div>
                <div className="pv-arrow"><Icon.arrow size={56} /></div>
                <div className="pv-side">
                  <span className="vtag red">Final</span>
                  <LivePhone path={q.v2} scale={0.7} live={false} label={`Final: ${q.t}`} />
                  <span className="pv-cap">{q.v2cap}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

// ── 09 · UX decisions ───────────────────────────────────────────
function Decisions() {
  const items = [
    [Icon.tshirt, 'Familiar reference', 'Start with a size and brand they know.', `/r/${DEMO_TOKEN}`],
    [Icon.tap, 'Simple input', 'Short, labeled taps. Nothing to type.', '/r/mia-7kq'],
    [Icon.explain, 'Explain the fit', 'Plain words, not a score. Between sizes, we size up.', '/r/sofia-k2r/done'],
    [Icon.confirm, 'Confirm', 'A text back, so nobody wonders if it went through.', '/sms/sofia-k2r'],
  ];
  return (
    <div className="pad col">
      <Head lines={['Confidence shouldn’t require expertise.']} />
      <div className="dec">
        {items.map(([Ic, t, s, path], i) => (
          <R key={t} d={0.3 + i * 0.12} className="dec-i">
            <LivePhone path={path} scale={0.56} live={false} label={t} />
            <div className="dec-t"><span className="dec-ic"><Ic size={30} /></span><b>{t}</b></div>
            <div className="dec-s">{s}</div>
          </R>
        ))}
      </div>
      <R d={1.0} className="foot-note">Large labeled buttons · plain language · status never shown by color alone</R>
    </div>
  );
}

// ── 10 · innovation ─────────────────────────────────────────────
function Innovation() {
  const still = useStatic();
  const [merged, setMerged] = useState(still);
  useEffect(() => { if (still) return; const t = setTimeout(() => setMerged(true), 1300); return () => clearTimeout(t); }, [still]);
  const chips = ['Forms', 'Chat', 'Sizing', 'Sheets', 'Template', 'Portal'];
  const rows = [
    ['Sizing help', 'Built in, in plain words'],
    ['Collecting sizes', 'One link; notify only who’s missing'],
    ['Order prep', 'Roster ready, no re-keying'],
  ];
  return (
    <div className="pad split">
      <div className="col">
        <Head lines={['From six tools', 'to one workflow.']} />
        <div className="merge">
          <div className="merge-chips">
            {chips.map((c, i) => (
              <motion.span key={c} className="mchip"
                initial={still ? false : { opacity: 0, y: 16 }}
                animate={merged ? { opacity: 0.18, x: 0, y: 0, scale: 0.92 } : { opacity: 1, y: 0 }}
                transition={merged ? { duration: 0.45, delay: i * 0.03, ease: EASE } : { duration: DUR, delay: at(0.6) + i * 0.04, ease: EASE }}
              >{c}</motion.span>
            ))}
          </div>
          <motion.span className="merge-arrow" initial={still ? false : { opacity: 0, x: -10 }} animate={merged ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.15, duration: 0.4, ease: EASE }}><Icon.arrow size={44} /></motion.span>
          <motion.span className="mchip big" initial={still ? false : { opacity: 0, scale: 0.92 }} animate={merged ? { opacity: 1, scale: 1 } : {}} transition={{ delay: 0.25, duration: 0.5, ease: EASE }}>Fit Check</motion.span>
        </div>
        <div className="cmp">
          {rows.map(([a, b], i) => (
            <R key={a} d={1.9 + i * 0.12} className="cmp-r"><span>{a}</span><b>{b}</b></R>
          ))}
        </div>
        <R d={2.4} className="d-lede sm">Retail fit tools serve solo shoppers. <b className="ink">Fit Check serves the whole team.</b></R>
      </div>
      <R d={0.3} y={40} className="phone-col">
        <LivePhone path="/coach" scale={0.92} label="Coach dashboard" />
      </R>
    </div>
  );
}

// ── player data: why it scales ──────────────────────────────────
function PlayerData() {
  const sources = [
    [Icon.history, 'Last season’s BSN order'],
    [Icon.camera, 'Photo of a roster'],
    [Icon.sheet, 'Spreadsheet'],
    [Icon.userPlus, 'Add by hand'],
  ];
  const record = [
    ['Age', '10'],
    ['Last size', 'Youth M'],
    ['Height then', '4′4″'],
    ['Last order', '15 months ago'],
  ];
  const checks = [
    ['Returning adult', 'Same as last year?', 'One tap'],
    ['Growing teen', 'Growth + fit check', '5 taps'],
    ['Under 13', 'Parent growth check from last height', '4 taps'],
    ['New player', 'Full fit check', '5 taps'],
  ];
  return (
    <div className="pad col">
      <Head lines={['Every season starts', 'from what we know.']} />
      <div className="pd">
        <div className="pd-col">
          <R d={0.3} className="pd-k">Coach imports the roster</R>
          {sources.map(([Ic, t], i) => (
            <R key={t} d={0.4 + i * 0.08} className="pd-src"><span className="pd-ic"><Ic size={26} /></span>{t}</R>
          ))}
        </div>
        <R d={0.8} x={-10} y={0} className="pd-arrow"><Icon.arrow size={40} /></R>
        <div className="pd-col">
          <R d={0.9} className="pd-k">Each player gets a record</R>
          <R d={1.0} className="pd-card">
            <div className="pd-who"><span className="pd-av">MT</span><div><b>Mia Torres</b><span>#3 · Eagles</span></div></div>
            {record.map(([k, v]) => <div key={k} className="pd-row"><span>{k}</span><b>{v}</b></div>)}
          </R>
        </div>
        <R d={1.2} x={-10} y={0} className="pd-arrow"><Icon.arrow size={40} /></R>
        <div className="pd-col">
          <R d={1.3} className="pd-k">So each link asks only what it needs</R>
          {checks.map(([who, what, n], i) => (
            <R key={who} d={1.4 + i * 0.08} className="pd-check"><span className="pd-who2">{who}</span><b>{what}</b><span className="d-tag">{n}</span></R>
          ))}
        </div>
      </div>
      <R d={1.9} className="banner red pd-banner"><Icon.plant size={28} />Every season adds data, so sizes get more accurate and players answer fewer questions.</R>
    </div>
  );
}

// ── 11 · product film ───────────────────────────────────────────
function Film() {
  const v = useRef(null);
  const [state, setState] = useState('idle'); // idle | playing | paused | ended
  const play = () => { const el = v.current; if (!el) return; el.muted = false; el.play(); };
  return (
    <div className="pad col film">
      <div className="film-head">
        <div>
          <Head lines={['The right size, the first time.']} />
        </div>
      </div>
      <R d={0.35} y={40} className="film-box">
        <video
          ref={v}
          src={img('fitcheck-film.mp4')}
          poster={img('fitcheck-film-poster.jpg')}
          playsInline
          preload="auto"
          controls={state !== 'idle'}
          onPlay={() => setState('playing')}
          onPause={(e) => setState(e.currentTarget.ended ? 'ended' : 'paused')}
          onEnded={() => setState('ended')}
        />
        <AnimatePresence>
          {(state === 'idle' || state === 'ended') && (
            <motion.button className="film-play" onClick={() => { if (state === 'ended') v.current.currentTime = 0; play(); }}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} aria-label={state === 'ended' ? 'Replay film' : 'Play film'}>
              <span className="film-btn">{state === 'ended' ? <Icon.reset size={44} /> : <Icon.play size={44} />}</span>
              <span className="film-hint">{state === 'ended' ? 'Replay' : 'Play with sound'}</span>
            </motion.button>
          )}
        </AnimatePresence>
      </R>
    </div>
  );
}

// ── 12 · live demo ──────────────────────────────────────────────
const CHAPTERS = [
  { t: 'Link opens', s: 'A text from the coach. No app, no account, no password.', path: `/sms/${DEMO_TOKEN}`, match: (p) => p.startsWith('/sms/') },
  { t: 'Fit check', s: 'Five taps on one screen. The questions match what we already know.', path: `/r/${DEMO_TOKEN}`, match: (p) => p.startsWith('/r/') && !p.includes('/done') },
  { t: 'Size + reason', s: 'Her size and why. Between sizes, we size up.', path: `/r/${DEMO_TOKEN}/done`, match: (p) => p.startsWith('/r/') && p.includes('/done'), needsSubmit: true },
  { t: 'Coach roster', s: 'Progress at a glance. Notify only who’s missing.', path: '/coach', match: (p) => p === '/coach' || p === '/' },
  { t: 'Needs a look', s: 'Answers that disagree with the size picked get flagged.', path: '/coach/p/p2', match: (p) => p.startsWith('/coach/p/') },
];
const jordanSubmitted = () => {
  try {
    const s = JSON.parse(localStorage.getItem('bsn-fitcheck-v5'));
    const j = s.players.find((p) => p.token === DEMO_TOKEN);
    return j.status === 'ready' || j.status === 'review';
  } catch { return false; }
};
function Demo() {
  const phone = useRef(null);
  const [route, setRoute] = useState(`/sms/${DEMO_TOKEN}`);
  const [submitted, setSubmitted] = useState(jordanSubmitted);
  const onRoute = useCallback((r) => { setRoute(r); setSubmitted(jordanSubmitted()); }, []);
  const at = CHAPTERS.findIndex((c) => c.match(route));
  const reset = () => { store.scenario(DEMO_TOKEN, 'first', false); setSubmitted(false); setRoute(`/sms/${DEMO_TOKEN}`); phone.current?.reload(); };
  return (
    <div className="pad split">
      <div className="col">
        <Head lines={['Jordan and', `${COACH}.`]} />
        <ol className="chap">
          {CHAPTERS.map((c, i) => {
            const off = c.needsSubmit && !submitted;
            return (
              <R as="li" key={c.t} d={0.3 + i * 0.08} y={0} x={-14} className={`${i === at ? 'on' : ''}${off ? ' off' : ''}`}>
                <button onClick={() => !off && phone.current?.go(c.path)} disabled={off}>
                  <span className="chap-n">0{i + 1}</span>
                  <span className="chap-b"><b>{c.t}</b>{i === at && <motion.span className="chap-s" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>{c.s}</motion.span>}{off && <span className="chap-s">Submit the fit check first</span>}</span>
                </button>
              </R>
            );
          })}
        </ol>
        <R d={0.8} className="demo-tools">
          <button className="pill-btn" onClick={reset}><Icon.reset size={22} />Reset demo</button>
          <span className="hint">Point at the phone to use it · <kbd>Esc</kbd> gives the keys back</span>
        </R>
      </div>
      <R d={0.25} y={40} className="phone-col">
        <LivePhone ref={phone} path={`/sms/${DEMO_TOKEN}`} scale={0.96} onRoute={onRoute} label="Live demo phone" />
      </R>
    </div>
  );
}

// ── 13 · closing ────────────────────────────────────────────────
function Closing() {
  const out = [
    [Icon.thumb, 'Players', 'More confidence'],
    [Icon.check, 'Organizers', 'Less manual work'],
    [Icon.badge, 'Teams', 'Fewer preventable mistakes'],
  ];
  return (
    <div className="pad col">
      <Head as="h1" className="d-h1 xl" lines={['Better fit.', 'Less chasing.']} />
      <R d={0.45} className="d-lede on-red">From sizing guesswork to a connected team ordering experience.</R>
      <div className="grow" />
      <div className="out">
        {out.map(([Ic, t, s], i) => (
          <R key={t} d={0.7 + i * 0.12} className="out-i"><Ic size={40} /><b>{t}</b><span>{s}</span></R>
        ))}
      </div>
    </div>
  );
}

// ── thank you / questions (last slide) ─────────────────────────
function Thanks() {
  const ctl = useDeckCtl();
  return (
    <div className="pad col s-center thanks">
      <Head as="h1" className="d-h1 xl" lines={['Thank you.']} />
      <R d={0.3} className="thanks-q">Questions?</R>
      <R d={0.6} className="thanks-team">Seulgi Kim · Dung Nguyen · Christopher Tran</R>
      <R d={0.9} className="thanks-more">
        <span>Want a deeper dive? See how it was built?</span>
        <a className="pill-btn" href={`mailto:${CONTACT}?subject=${encodeURIComponent('Fit Check')}`}><Icon.mail size={22} />{CONTACT}</a>
      </R>
      {ctl && <R d={1.1}><button className="pill-btn ghost" onClick={() => ctl.go(FILM_INDEX)}><Icon.play size={18} />Replay film</button></R>}
    </div>
  );
}

// ── section dividers (one per graded part of the talk) ─────────
const SECTIONS = [
  { t: 'The people', s: 'One athlete, one coach, one deadline.' },
  { t: 'What we learned', s: 'Six interviews and two journeys.' },
  { t: 'The problem', s: 'Our point of view.' },
  { t: 'How we got here', s: 'Many rounds, four pivots.' },
  { t: 'What’s new', s: 'Built for the whole team, not one shopper.' },
];
function section(n) {
  const { t, s: sub } = SECTIONS[n - 1];
  return function Section() {
    const still = useStatic();
    return (
      <div className="pad sec">
        <div className="sec-num" aria-hidden="true">
          <motion.span initial={still ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: DUR + 0.1, delay: at(0), ease: EASE }}>{String(n).padStart(2, '0')}</motion.span>
        </div>
        <div className="sec-body">
          <Head as="h2" className="d-h1 sec-t" lines={[t]} d={0.15} />
          <R d={0.4} className="sec-sub">{sub}</R>
        </div>
        <ol className="sec-bar" aria-label="Sections">
          {SECTIONS.map((x, i) => (
            <li key={x.t} className={i + 1 === n ? 'on' : i + 1 < n ? 'done' : ''}>
              <span className="sec-track">
                <motion.i initial={still || i + 1 !== n ? false : { scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.8, delay: at(0.6), ease: EASE }} />
              </span>
              <b>{String(i + 1).padStart(2, '0')}</b>{x.t}
            </li>
          ))}
        </ol>
      </div>
    );
  };
}
const sec = (n) => ({ id: `section-${n}`, theme: 'dark', title: SECTIONS[n - 1].t, Body: section(n), section: true });

export const SLIDES = [
  { id: 'title', theme: 'dark', title: 'Title', Body: Title },
  sec(1),
  { id: 'jordan', theme: 'light', title: 'Meet Jordan', Body: Jordan },
  { id: 'tools', theme: 'light', title: 'Six tools', Body: Tools },
  sec(2),
  { id: 'research', theme: 'light', title: 'Research', Body: Research },
  { id: 'journeys', theme: 'light', title: 'User journeys', Body: Journeys },
  sec(3),
  { id: 'pov', theme: 'dark', title: 'Point of view', Body: Pov },
  sec(4),
  { id: 'iteration', theme: 'light', title: 'Iteration', Body: Iteration },
  { id: 'longflow', theme: 'light', title: 'V2, the long flow', Body: LongFlow },
  { id: 'pivots', theme: 'light', title: 'Four pivots', Body: Pivots },
  { id: 'decisions', theme: 'light', title: 'UX decisions', Body: Decisions },
  sec(5),
  { id: 'innovation', theme: 'light', title: 'Innovation', Body: Innovation },
  { id: 'data', theme: 'light', title: 'Player data', Body: PlayerData },
  { id: 'film', theme: 'paper', title: 'Product film', Body: Film },
  { id: 'demo', theme: 'dark', title: 'Live demo', Body: Demo },
  { id: 'closing', theme: 'red', title: 'Closing', Body: Closing },
  { id: 'thanks', theme: 'dark', title: 'Thank you', Body: Thanks },
];
const FILM_INDEX = SLIDES.findIndex((s) => s.id === 'film');
