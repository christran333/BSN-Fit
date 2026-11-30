import React from 'react';

// How it works today: a casual text from the coach's own number.
// Just the coach asking. No form, no deadline system, no follow-through. Used on the deck's "Jordan" slide.
const THREAD = [
  { time: ['Mon', '4:12 PM'], first: true },
  { text: 'hey jordan! need your size for the new fall jerseys' },
  { text: 'just text me back when u can' },
  { time: ['Thu', '9:48 PM'] },
  { text: 'jordan?? still need ur size. ordering this weekend' },
  { me: true, text: 'omg sorry! M i think?? or maybe L' },
  { text: '👍' },
];

export default function CoachText() {
  const items = THREAD.map((m, i) => {
    if (m.time) return { ...m, key: i };
    const next = THREAD[i + 1], prev = THREAD[i - 1];
    const side = m.me ? 'me' : 'them';
    const tail = !next || next.time || !!next.me !== !!m.me;
    const start = !prev || prev.time || !!prev.me !== !!m.me;
    return { ...m, key: i, cls: `${side}${tail ? ' tail' : ''}${start ? ' start' : ''}` };
  });
  return (
    <div className="screen sms">
      <header className="sms-head">
        <span className="sms-back" aria-hidden="true">
          <svg width="11" height="19" viewBox="0 0 11 19"><path d="M9.5 1.5L2 9.5l7.5 8" stroke="currentColor" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
          <span className="sms-count">3</span>
        </span>
        <div className="sms-contact">
          <div className="sms-avatar sms-avatar-letter">C</div>
          <div className="sms-name">Coach Newman
            <svg width="5" height="9" viewBox="0 0 5 9" aria-hidden="true"><path d="M1 1l3 3.5L1 8" stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
        </div>
        <span className="sms-video" aria-hidden="true">
          <svg width="27" height="18" viewBox="0 0 27 18"><rect x="1" y="2" width="17" height="14" rx="3.5" stroke="currentColor" strokeWidth="1.7" fill="none" /><path d="M19 7.2l6-3.6v10.8l-6-3.6" stroke="currentColor" strokeWidth="1.7" fill="none" strokeLinejoin="round" /></svg>
        </span>
      </header>
      <div className="screen-scroll sms-thread">
        {items.map((it) => it.time ? (
          <div className="sms-meta" key={it.key}>{it.first && <>Text Message • RCS<br /></>}<b>{it.time[0]}</b> {it.time[1]}</div>
        ) : (
          <div className={`bubble ${it.cls}`} key={it.key}>{it.text}</div>
        ))}
      </div>
      <div className="sms-bar" aria-hidden="true">
        <span className="sms-plus">
          <svg width="14" height="14" viewBox="0 0 14 14"><path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
        </span>
        <span className="sms-input">Text Message • RCS
          <svg width="14" height="18" viewBox="0 0 14 18"><rect x="4" y="1" width="6" height="10" rx="3" fill="currentColor" /><path d="M1.5 8.5a5.5 5.5 0 0 0 11 0M7 14v3" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" /></svg>
        </span>
      </div>
    </div>
  );
}
