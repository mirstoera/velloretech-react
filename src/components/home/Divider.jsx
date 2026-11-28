import { memo } from 'react';

/* Static markup converted 1:1 from the original HTML.
   It never re-renders on purpose: the original vanilla JS (lucide icons, mascot,
   dropdowns, carousel, ...) decorates this DOM after mount. */
function Divider() {
  return (
      <div className="section-divider-glow"></div>
  );
}

export default memo(Divider);
