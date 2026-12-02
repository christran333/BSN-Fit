import React, { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { useDeckCtl, useStatic } from './context.js';

// A real, running copy of the Fit Check app inside a phone frame.
// The app is loaded in an iframe (?embed) so it keeps its own routes and
// keyboard: while the pointer is over the phone, keys and clicks go to the
// demo; moving off it or pressing Esc gives them back to the presentation.
//
// `live={false}` makes a still: same real screen, no input.
const W = 430;
const H = 884;
const src = (path) => `${import.meta.env.BASE_URL}index.html?embed=1#${path}`;

const LivePhone = forwardRef(function LivePhone({ path, scale = 1, live = true, onRoute, className = '', label }, ref) {
  const frame = useRef(null);
  const ctl = useDeckCtl();
  const still = useStatic() || !live;
  const [key, setKey] = useState(0);
  const [ready, setReady] = useState(false);

  useImperativeHandle(ref, () => ({
    go: (p) => { try { frame.current.contentWindow.location.hash = p; } catch { /* not loaded yet */ } },
    reload: () => { setReady(false); setKey((k) => k + 1); },
  }));

  // report the app's route (e.g. so captions can follow the demo)
  useEffect(() => {
    const f = frame.current;
    if (!f || !onRoute) return;
    let win;
    const report = () => { try { onRoute(f.contentWindow.location.hash.replace(/^#/, '')); } catch { /* ignore */ } };
    const attach = () => {
      try { win = f.contentWindow; win.addEventListener('hashchange', report); report(); } catch { /* ignore */ }
    };
    f.addEventListener('load', attach);
    return () => { f.removeEventListener('load', attach); try { win?.removeEventListener('hashchange', report); } catch { /* ignore */ } };
  }, [key, onRoute]);

  const enter = () => { if (still) return; try { frame.current.contentWindow.focus(); } catch { /* ignore */ } ctl?.setDemo(true); };
  const leave = () => { if (still) return; ctl?.release(); };

  return (
    <div
      className={`lp ${still ? 'lp-still' : 'lp-live'} ${className}`}
      style={{ width: W * scale, height: H * scale }}
      onMouseEnter={enter}
      onMouseLeave={leave}
    >
      <div className="phone lp-phone" style={{ transform: `scale(${scale})` }}>
        <div className="phone-screen lp-screen">
          <iframe
            key={key}
            ref={frame}
            src={src(path)}
            title={label || 'Fit Check live demo'}
            tabIndex={still ? -1 : 0}
            onLoad={() => setReady(true)}
            className={ready ? 'on' : ''}
          />
        </div>
      </div>
    </div>
  );
});

export default LivePhone;
