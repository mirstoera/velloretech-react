import { memo } from 'react';

/* Static markup converted 1:1 from the original HTML.
   It never re-renders on purpose: the original vanilla JS (lucide icons, mascot,
   dropdowns, carousel, ...) decorates this DOM after mount. */
function Chrome() {
  return (
      <>
      <div className="cursor-dot"></div>
      <div className="cursor-ring"></div>
      <div className="scroll-progress-track">
        <div className="scroll-progress-fill"></div>
      </div>
      <canvas id="particleConstellationCanvas" aria-hidden="true"></canvas>
      </>
  );
}

export default memo(Chrome);
