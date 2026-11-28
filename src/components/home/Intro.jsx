import { useEffect, useState } from 'react';
import IntroStage from './IntroStage';

// Port of the inline <script> that sat under #intro in the original index.html.
// Same behaviour: plays once per visit, min 2.2s, 7s safety timeout.
export default function Intro() {
  const [phase, setPhase] = useState('show'); // show -> hide (fade) -> gone

  useEffect(() => {
    let seen = false;
    try { seen = !!sessionStorage.getItem('introSeen'); } catch (e) {}
    if (seen) { setPhase('gone'); return undefined; } // plays once per visit

    document.body.classList.add('intro-lock');
    const MIN_TIME = 2200;
    const t0 = performance.now();
    let done = false;
    const timers = [];

    function hideIntro() {
      if (done) return; done = true;
      setPhase('hide');
      document.body.classList.remove('intro-lock');
      try { sessionStorage.setItem('introSeen', '1'); } catch (e) {}
      timers.push(setTimeout(() => setPhase('gone'), 700));
    }

    const start = () => timers.push(setTimeout(hideIntro, Math.max(0, MIN_TIME - (performance.now() - t0))));
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });
    timers.push(setTimeout(hideIntro, 7000)); // safety: never get stuck

    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener('load', start);
      document.body.classList.remove('intro-lock');
    };
  }, []);

  if (phase === 'gone') return null;

  return (
    <div id="intro" className={phase === 'hide' ? 'hide' : undefined} role="status" aria-live="polite" aria-label="Loading VelloreTech">
      <IntroStage />
    </div>
  );
}
