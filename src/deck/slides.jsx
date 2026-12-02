import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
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
      <div className="title-img" aria-hidden="true" style={{ backgroundImage: `url(${img('title-rack.webp')})` }} />
      <div className="pad col title-col">
        <R className="brand-row" y={10}><Mark size={44} /><span>Fit Check</span><i />BSN Sports × ATCM 4341</R>
        <div className="grow" />
        <Head as="h1" className="d-h1 xl" lines={['Fit Check']} d={0.15} />
        <R d={0.6} className="d-lede on-dark title-lede">A mobile website for getting team uniform sizes right the first time</R>
        <div className="grow" />
        <R d={0.85} className="title-foot">
          <span>Seulgi Kim</span><span>Dung Nguyen</span><span>Christopher Tran</span>
          <em>ATCM 4341.501 · December 2026</em>
        </R>
      </div>
    </div>
  );
}

// ── the two people every order runs through ─────────────────────
/* Quotes are verbatim from the team's interview empathy maps. */
const PEOPLE_INTRO = [
  {
    key: 'athlete', photo: 'person-athlete.webp', icon: 'run', role: 'Athlete',
    name: 'Jordan, 17', sub: `${TEAM.short} girls varsity`,
    quote: { text: 'I never feel confident buying anything online.', from: 'Athlete interview' },
    facts: ['Gets a text asking for a size', 'Can’t try anything on first', 'Custom jerseys can’t be returned'],
  },
  {
    key: 'coach', photo: 'person-coach.webp', icon: 'whistle', role: 'Coach',
    name: COACH, sub: 'Orders for the whole team',
    quote: { text: 'A lot of the people were asking, ‘Do you think this size will fit?’', from: 'Club organizer interview' },
    facts: ['Collects 30 to 70 items per order', 'Chases missing sizes by text', 'Re-keys it all for the vendor'],
  },
];
function PersonPhoto({ file }) {
  return <div className="pp-photo"><img src={img(file)} alt="" /></div>;
}
function People() {
  return (
    <div className="pad col people">
      <Head lines={['Every team order runs through', 'an athlete and a coach']} />
      <div className="pp-grid">
        {PEOPLE_INTRO.map((p, i) => (
          <R key={p.key} d={0.3 + i * 0.2} y={24} className="pp-card">
            <PersonPhoto file={p.photo} />
            <div className="pp-body">
              <div className="pp-who"><span className="d-tag red">{p.role}</span><b>{p.name}</b><span>{p.sub}</span></div>
              <blockquote className="pp-q">“{p.quote.text}”<cite>{p.quote.from}</cite></blockquote>
              <ul className="pp-facts">{p.facts.map((f) => <li key={f}>{f}</li>)}</ul>
            </div>
          </R>
        ))}
      </div>
      <R d={1.0} className="pp-foot"><Icon.phone size={26} /><span>We built Fit Check as a <b>mobile website</b> for both of them. It opens from a text: no app, no download, no account.</span></R>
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
        <Head lines={['Jordan is an athlete who has to', 'pick a size she can’t try on']} />
        <R d={0.35} className="d-lede">Jordan Lee is 17 and plays for {TEAM.short} girls varsity. Today the ask is a text from {COACH}’s own phone.</R>
        <ul className="pts">
          {pts.map(([Ic, t], i) => (
            <R as="li" key={i} d={0.55 + i * 0.12} x={-16} y={0}>
              <span className="pt-ic"><Ic size={34} /></span>{t}
            </R>
          ))}
        </ul>
      </div>
      <R d={0.3} y={40} className="phone-col">
        <LivePhone path="/text/coach" scale={0.92} live={false} label="A text from the coach today" />
      </R>
    </div>
  );
}

// ── 03 · six tools, as messy as it really is ───────────────────
function MiniForm() {
  return (<div className="mw-form"><div className="mw-form-top" /><b>Eagles jersey sizes</b><span className="mw-req">* Required</span>
    {['XS', 'S', 'M', 'L', 'XL'].map((x) => <div className="mw-radio" key={x}><i />{x}</div>)}</div>);
}
function MiniChat() {
  const m = [['Kayla', 'what size r we doing??'], ['Jordan', 'between M and L 😭'], ['Dana', 'did anyone fill out the form'], ['Coach', 'SIZES DUE FRIDAY'], ['Mia’s mom', 'is youth L the same as adult S?']];
  return <div className="mw-chat">{m.map(([w, t], i) => <div key={i} className={`mw-msg${w === 'Coach' ? ' me' : ''}`}><em>{w}</em>{t}</div>)}</div>;
}
function MiniChart() {
  const r = [['S', '18"', '27"'], ['M', '20"', '28"'], ['L', '22"', '29"'], ['XL', '24"', '30"']];
  return (<div className="mw-chart"><table><thead><tr><th>Size</th><th>Chest</th><th>Length</th></tr></thead><tbody>{r.map((x) => <tr key={x[0]}>{x.map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody></table>
    <div className="mw-ai"><span>AI</span>what jersey size if I’m 5′7″?</div></div>);
}
function MiniSheet() {
  const r = [['Jordan Lee', 'M?'], ['Mia Torres', 'YL'], ['Kayla Brooks', ''], ['Dana Ortiz', 'L'], ['Maya Chen', 'S or M'], ['Sofia K.', '']];
  return (<div className="mw-sheet"><div className="mw-row h"><span /><span>A</span><span>B</span></div>
    {r.map(([n, z], i) => <div className="mw-row" key={n}><span>{i + 1}</span><span>{n}</span><span className={!z || /\?| or /.test(z) ? 'bad' : ''}>{z || '—'}</span></div>)}</div>);
}
function MiniTemplate() {
  return (<div className="mw-tpl"><b>TEAM ORDER FORM</b><div className="mw-tpl-meta"><span>Style # ______</span><span>Color ______</span></div>
    <div className="mw-tpl-grid">{['Name', 'No.', 'Size', 'Qty'].map((h) => <span key={h} className="h">{h}</span>)}{Array.from({ length: 16 }, (_, i) => <span key={i} />)}</div></div>);
}
function MiniPortal() {
  return (<div className="mw-portal"><div className="mw-url">vendor-portal.com/orders/new</div><b>Upload roster</b><div className="mw-drop">roster_FINAL_v3.xlsx</div>
    <div className="mw-err"><Icon.warn size={18} />3 rows are missing a size</div></div>);
}
const MESS = [
  { k: 'Forms', ic: 'form', C: MiniForm, x: 30, y: 40, w: 300, r: -6 },
  { k: 'Group chat', ic: 'chat', C: MiniChat, x: 300, y: 190, w: 330, r: 4 },
  { k: 'Size chart / ChatGPT', ic: 'ruler', C: MiniChart, x: 640, y: 10, w: 330, r: -3 },
  { k: 'Spreadsheet', ic: 'sheet', C: MiniSheet, x: 960, y: 230, w: 360, r: 5 },
  { k: 'Vendor template', ic: 'template', C: MiniTemplate, x: 1300, y: 30, w: 330, r: 7 },
  { k: 'Vendor portal', ic: 'store', C: MiniPortal, x: 640, y: 330, w: 330, r: -5 },
];
function Tools() {
  const still = useStatic();
  // handoff lines, deliberately tangled: form → chat → chart → sheet → template → portal → back to chat
  const tangle = 'M 180 260 C 260 520, 520 120, 470 330 S 760 -40, 800 170 S 1240 120, 1130 330 S 1500 -60, 1470 240 S 1180 640, 860 470 S 560 640, 470 420';
  return (
    <div className="pad col s-center">
      <Head lines={['Behind every team order,', 'a coach juggles six tools']} />
      <div className="mess">
        <svg className="mess-lines" viewBox="0 0 1664 600" aria-hidden="true">
          <motion.path d={tangle} initial={still ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2.2, delay: at(1.4), ease: 'easeInOut' }} />
        </svg>
        {MESS.map(({ k, ic, C, x, y, w, r }, i) => {
          const Ic = Icon[ic];
          return (
            <motion.div key={k} className="mw" style={{ left: x, top: y, width: w }}
              initial={still ? false : { opacity: 0, y: -40, rotate: r * 2.5, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, rotate: r, scale: 1 }}
              whileHover={{ rotate: 0, scale: 1.04, zIndex: 10 }}
              transition={{ duration: 0.55, delay: still ? 0 : at(0.3 + i * 0.16), ease: EASE }}>
              <div className="mw-bar"><Ic size={20} /><b>{k}</b><span className="mw-dots"><i /><i /><i /></span></div>
              <div className="mw-body"><C /></div>
            </motion.div>
          );
        })}
      </div>
      <R d={2.2} className="banner tools-banner">
        <Icon.person size={28} />
        <span>One coach holds it all together, for 30 to 70 items per order</span>
      </R>
    </div>
  );
}

// ── interview quotes, verbatim from the empathy maps ─────────────
const VOICES = [
  { who: 'Club organizer', q: 'There is definitely that pain point because… the sizes are different.' },
  { who: 'Club organizer', q: 'Not everyone [is] very responsive to those Google Forms.' },
  { who: 'Club organizer', q: 'If I was really not sure, I… would run through ChatGPT.' },
  { who: 'Athlete', q: 'You don’t know if something runs smaller or bigger, especially if it’s something that needs to be fitted.' },
  { who: 'Athlete', q: 'My proportions does not fit exactly to sizing guide.' },
  { who: 'Athlete', q: 'I use other items that [I] have purchased as references when picking what size to choose.', led: 'Became the reference-item fit check' },
];
function Voices() {
  const [open, setOpen] = useState(false);
  return (
    <div className="pad col">
      <Head lines={['In their own words']} />
      <div className="vo">
        {VOICES.map((v, i) => (
          <R key={i} d={0.25 + i * 0.1} className={`vo-c${v.led ? ' led' : ''}`}>
            <q>{v.q}</q>
            <div className="vo-foot"><span className="d-tag">{v.who}</span>{v.led && <span className="vo-led"><Icon.arrow size={20} />{v.led}</span>}</div>
          </R>
        ))}
      </div>
      <R d={1.0} className="vo-bottom">
        <span className="foot-note">Quotes verbatim from our interviews with club organizers, athletes and parents</span>
        <button className="pill-btn line" onClick={() => setOpen(true)}><Icon.expand size={20} />See all 7 empathy maps</button>
      </R>
      <Lightbox gallery={open && { title: 'Empathy maps · 3 organizers, 4 athletes and parents', images: ['empathy-maps.webp'], tall: true }} onClose={() => setOpen(false)} />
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
      <Head lines={['What we heard from players,', 'parents and organizers']} />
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
// From the team's journey maps (interviews with powerlifting and soccer club organizers and players at UTD).
// Each step: [stage, what they're thinking, emotion, v] with v = 1 positive, 0 negative.
const JOURNEYS = [
  {
    who: 'Athlete', low: 1, lowWhy: 'Has to choose without trying it on, and S/M/L changes from vendor to vendor',
    steps: [
      ['Asked for size', 'What size should I put?', 'Neutral', 0.86],
      ['Figure out size', 'Is this vendor’s sizing the same as what I normally wear?', 'Uncertain', 0.12],
      ['Submit size', 'I think this should fit.', 'Cautious', 0.5],
      ['Wait for order', 'I hope I chose the right size.', 'Anxious', 0.46],
      ['Receive uniform', 'This feels smaller, or larger, than I expected.', 'Disappointed', 0.36],
      ['Wear it', 'Can I actually move comfortably in this?', 'Content', 0.9],
    ],
  },
  {
    who: 'Coach', low: 2, lowWhy: 'Falls back on ChatGPT, because no tool links measurements to vendor sizes',
    steps: [
      ['Plan order', 'What vendor and blank should we use?', 'Manageable', 0.9],
      ['Collect sizes', 'Who hasn’t responded yet?', 'Frustrated', 0.58],
      ['Resolve uncertainty', 'What size will actually fit them? Charts don’t match.', 'Anxious', 0.1],
      ['Prepare order', 'Did I copy everything correctly? So many tabs open.', 'Tedious', 0.6],
      ['Final check', 'What if someone changes their mind at the last second?', 'Worried', 0.5],
      ['Submit and receive', 'I hope the sizes are right. No returns possible.', 'Relieved, nervous', 0.66],
    ],
  },
];
const JH = 104;
function JourneyRow({ j, d }) {
  const still = useStatic();
  // the chart spans the whole row, so measure it (canvas width changes with the window shape)
  const box = useRef(null);
  const [JW, setJW] = useState(1380);
  useLayoutEffect(() => {
    const el = box.current; if (!el) return undefined;
    const ro = new ResizeObserver(() => setJW(el.offsetWidth || 1380));
    ro.observe(el); setJW(el.offsetWidth || 1380);
    return () => ro.disconnect();
  }, []);
  const n = j.steps.length;
  const x = (i) => ((i + 0.5) * JW) / n;
  const y = (v) => 14 + (1 - v) * (JH - 28);
  // smooth curve: each segment eases in and out horizontally, like the original maps
  const path = j.steps.map((st, i) => { if (!i) return `M ${x(0)} ${y(st[3])}`; const h = (x(i) - x(i - 1)) / 2; return `C ${x(i - 1) + h} ${y(j.steps[i - 1][3])} ${x(i) - h} ${y(st[3])} ${x(i)} ${y(st[3])}`; }).join(' ');
  return (
    <R d={d} className="jm-row">
      <div className="jm-who"><span className="d-tag red">{j.who}</span><b>Lowest at {j.steps[j.low][0].toLowerCase()}</b><span>{j.lowWhy}</span></div>
      <div className="jm-main" ref={box}>
        <svg className="jm-curve" viewBox={`0 0 ${JW} ${JH}`} aria-hidden="true">
          <line x1="0" x2={JW} y1={JH / 2} y2={JH / 2} className="mid" />
          <motion.path d={path} className="cline" initial={still ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.9, delay: at(d + 0.3), ease: EASE }} />
          {j.steps.map((st, i) => (
            <g key={i}>
              {i === j.low && <circle cx={x(i)} cy={y(st[3])} r={22} className="pulse" />}
              <circle cx={x(i)} cy={y(st[3])} r={i === j.low ? 12 : 7} className={i === j.low ? 'cdot low' : 'cdot'} />
            </g>
          ))}
        </svg>
        <div className="jm-axis"><span>Positive</span><span>Negative</span></div>
        <div className="jm-steps">
          {j.steps.map(([t, q, e], i) => (
            <div key={t} className={`jm-step${i === j.low ? ' low' : ''}`}><b>{t}</b><q>{q}</q><em>{e}</em></div>
          ))}
        </div>
      </div>
    </R>
  );
}
function Journeys() {
  return (
    <div className="pad col">
      <Head lines={['Both sides hit their low point at sizing']} />
      <div className="jm">
        <JourneyRow j={JOURNEYS[0]} d={0.3} />
        <JourneyRow j={JOURNEYS[1]} d={0.7} />
      </div>
      <R d={2.0} className="banner red">Athlete doubt turns into follow-up work for the coach</R>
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
  ['Test 1', 'A 72% match felt inaccurate, not reassuring'],
  ['Revision', 'Reference item, plain-word reasons'],
  ['Test 2', 'Coaches want “Needs a look”'],
  ['Hi-fi', 'Mobile website, live today'],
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
      <Head lines={['Each round of testing changed the design']} />
      <div className="tl">
        <motion.div className="tl-line" initial={still ? false : { scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.9, delay: at(0.3), ease: EASE }} />
        {STAGES.map(([t, s], i) => (
          <R key={t} d={0.35 + i * 0.14} y={10} className={`tl-s${t.startsWith('Test') ? ' is-test' : ''}`}>
            <span className={`tl-dot${i === STAGES.length - 1 ? ' last' : ''}${t.startsWith('Test') ? ' test' : ''}`} />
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
          <motion.div className={`lb-imgs${gallery.wide ? ' wide' : ''}${gallery.tall ? ' tall' : ''}`} onClick={gallery.tall ? (e) => e.stopPropagation() : undefined} initial={{ y: 30, scale: 0.97 }} animate={{ y: 0, scale: 1 }} transition={{ duration: 0.4, ease: EASE }}>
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
      <Head lines={['V2 covered everything,', 'which made it too long']} />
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
  { n: 1, t: 'Camera → Reference', why: 'Privacy, feasibility and accuracy doubts.', src: 'Critique and testing', V1: WireCamera, v2: `/r/${DEMO_TOKEN}`, v2cap: 'Starts from a size and brand they know' },
  { n: 2, t: 'Score → Reasoning', why: 'Anything under 100% felt inaccurate, so the score hurt trust.', src: 'Usability testing', V1: WireScore, v2: '/r/sofia-k2r/done', v2cap: 'A size and the reasons, in plain words. No uncertain percentage.' },
  { n: 3, t: 'Generic → Tailored', why: 'Nobody does lay-flat measurements, and most people aren’t on a desktop.', src: 'Research', V1img: 'v1-dung-finder.webp', v1cap: 'Measurement fit finder, desktop', v2: '/r/mia-7kq', v2cap: 'A mobile website opened from a text, built on last season’s data' },
  { n: 4, t: 'Desktop setup → Needs a look', why: 'Uploading and managing a roster on desktop was too confusing for coaches.', src: 'Usability testing', V1img: 'v1-org-setup.webp', v1cap: 'Desktop setup, one long form', v2: '/coach', v2cap: 'On the phone, the roster leads with who needs a look' },
];
function Pivots() {
  const ctl = useDeckCtl();
  const still = useStatic();
  // arriving with the back arrow lands on the last pivot
  const [i, setI] = useState(() => (ctl?.enteredFrom() < 0 ? PIVOTS.length - 1 : 0));
  const cur = useRef(i); cur.current = i;
  // next / back walk through the four pivots before leaving the slide
  useEffect(() => {
    if (!ctl) return undefined;
    ctl.setInner((delta) => {
      const k = cur.current + delta;
      if (k < 0 || k >= PIVOTS.length) return false;
      setI(k); return true;
    });
    return () => ctl.setInner(null);
  }, [ctl]);
  const p = PIVOTS[i];
  const shown = still ? PIVOTS : [p];
  return (
    <div className="pad col">
      <Head lines={['Four changes that came from testing']} />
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
              <motion.div key={q.n} className="pv-card" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35, ease: EASE }}>
              {/* one grid for the heading and the screens: old over V1, arrow over arrow, new over Final */}
              <div className="pv-grid">
                <span className="pv-from">{q.t.split(' → ')[0]}</span>
                <span className="pv-harrow"><Icon.arrow size={40} /></span>
                <span className="pv-to">{q.t.split(' → ')[1]}</span>
                <span className="pv-found"><b>What testing showed</b>{q.why}</span>
                <div className="pv-side pv-old">
                  <span className="vtag">Before · V1</span>
                  <div className="pv-shot">{q.V1 ? <div className="wf-phone"><q.V1 /></div> : <div className="pv-desk"><img src={img(q.V1img)} alt="V1: desktop setup wireframe" /></div>}</div>
                  <span className="pv-cap">{q.V1 ? 'Early concept, redrawn' : q.v1cap}</span>
                </div>
                <div className="pv-arrow"><Icon.arrow size={56} /></div>
                <div className="pv-side">
                  <span className="vtag red">After · Final</span>
                  <div className="pv-shot"><LivePhone path={q.v2} scale={0.56} live={false} label={`Final: ${q.t}`} /></div>
                  <span className="pv-cap">{q.v2cap}</span>
                </div>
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
      <Head lines={['Designed for people who', 'aren’t sizing experts']} />
      <div className="dec">
        {items.map(([Ic, t, s, path], i) => (
          <R key={t} d={0.3 + i * 0.12} className="dec-i">
            <LivePhone path={path} scale={0.5} live={false} label={t} />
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
        <Head lines={['One shared workflow', 'replaces six tools']} />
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
        <R d={2.4} className="d-lede sm">Retail fit tools help one shopper at a time. <b className="ink">Fit Check is a mobile website built for the whole team</b>, with no app to download.</R>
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
      <Head lines={['Each season builds on the last']} />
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
      <R d={1.9} className="banner red pd-banner"><Icon.plant size={28} />Each season adds data, so sizes get more accurate and players answer fewer questions</R>
    </div>
  );
}

// ── 11 · product film ───────────────────────────────────────────
// the v4 cut is already paced for a projector (39.5 s), so it plays at normal speed
const FILM_RATE = 1;
function Film() {
  const v = useRef(null);
  const [state, setState] = useState('idle'); // idle | playing | paused | ended
  const play = () => { const el = v.current; if (!el) return; el.muted = false; el.playbackRate = FILM_RATE; el.play(); };
  return (
    <div className="pad col film">
      <div className="film-head">
        <div>
          <Head lines={['Fit Check in 40 seconds']} />
        </div>
      </div>
      <R d={0.35} y={40} className="film-box">
        <video
          ref={v}
          src={img('fitcheck-film.mp4')}
          poster={img('fitcheck-film-poster.jpg')}
          playsInline
          preload="auto"
          onLoadedMetadata={(e) => { e.currentTarget.defaultPlaybackRate = FILM_RATE; e.currentTarget.playbackRate = FILM_RATE; }}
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
        <Head lines={['Jordan and', `${COACH}, live`]} />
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
    <>
    <div className="summary-img" aria-hidden="true" style={{ backgroundImage: `url(${img('summary-jerseys.webp')})` }} />
    <div className="pad col summary">
      <Head as="h1" className="d-h2" lines={['Better fit for players,', 'less chasing for coaches']} />
      <R d={0.45} className="d-lede on-red">From sizing guesswork to one connected team order</R>
      
      <div className="out">
        {out.map(([Ic, t, s], i) => (
          <R key={t} d={0.7 + i * 0.12} className="out-i"><Ic size={40} /><b>{t}</b><span>{s}</span></R>
        ))}
      </div>
    </div>
    </>
  );
}

// ── thank you / questions (last slide) ─────────────────────────
function Thanks() {
  const ctl = useDeckCtl();
  return (
    <div className="pad col s-center thanks">
      <Head as="h1" className="d-h1 xl" lines={['Thank you']} />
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
  { t: 'The people', s: 'An athlete, a coach and one team order' },
  { t: 'What we learned', s: 'Six interviews and two journey maps' },
  { t: 'The problem', s: 'Where sizing breaks down' },
  { t: 'How we got here', s: 'Four rounds of changes from testing' },
  { t: 'What we built', s: 'A mobile website for the whole team’s sizing. No app to download.' },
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
  { id: 'people', theme: 'light', title: 'An athlete and a coach', Body: People },
  { id: 'jordan', theme: 'light', title: 'Meet Jordan', Body: Jordan },
  { id: 'tools', theme: 'light', title: 'Six tools', Body: Tools },
  sec(2),
  { id: 'voices', theme: 'light', title: 'In their own words', Body: Voices },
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
