import { memo } from 'react';

/* Static markup converted 1:1 from the original HTML.
   It never re-renders on purpose: the original vanilla JS (lucide icons, mascot,
   dropdowns, carousel, ...) decorates this DOM after mount. */
function Catalog() {
  return (
      <section className="section-catalog" id="catalog"></section>
  );
}

export default memo(Catalog);
