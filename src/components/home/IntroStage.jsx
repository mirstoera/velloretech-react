import { memo } from 'react';

/* Static markup converted 1:1 from the original HTML.
   It never re-renders on purpose: the original vanilla JS (lucide icons, mascot,
   dropdowns, carousel, ...) decorates this DOM after mount. */
function IntroStage() {
  return (
      <div className="intro-stage">
        <svg className="intro-mark" viewBox="0 0 360 155" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="introInfGrad" x1="15%" y1="50%" x2="85%" y2="50%">
              <stop offset="0%" stopColor="#1E54E8"></stop>
              <stop offset="50%" stopColor="#354CE0"></stop>
              <stop offset="100%" stopColor="#6F35D6"></stop>
            </linearGradient>
            <linearGradient id="introCheckGrad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0B1B4D"></stop>
              <stop offset="65%" stopColor="#14338F"></stop>
              <stop offset="100%" stopColor="#1F56E8"></stop>
            </linearGradient>
          </defs>
          <path className="intro-track" pathLength="100" d="M 180 75 C 202 51, 222 28, 248 28 C 282 28, 304 49, 304 75 C 304 101, 282 122, 248 122 C 222 122, 202 99, 180 75 C 158 51, 138 28, 112 28 C 78 28, 56 49, 56 75 C 56 101, 78 122, 112 122 C 138 122, 158 99, 180 75 Z"></path>
          <path className="intro-runner" pathLength="100" d="M 180 75 C 202 51, 222 28, 248 28 C 282 28, 304 49, 304 75 C 304 101, 282 122, 248 122 C 222 122, 202 99, 180 75 C 158 51, 138 28, 112 28 C 78 28, 56 49, 56 75 C 56 101, 78 122, 112 122 C 138 122, 158 99, 180 75 Z"></path>
          <path d="M 127 101 L 148 127 L 185 70" fill="none" stroke="#FFFFFF" strokeWidth="28" strokeLinecap="butt" strokeLinejoin="miter" strokeMiterlimit="6"></path>
          <path d="M 127 101 L 148 127 L 188 66" fill="none" stroke="url(#introCheckGrad)" strokeWidth="20" strokeLinecap="butt" strokeLinejoin="miter" strokeMiterlimit="6"></path>
        </svg>
        {" "}
        <div className="intro-wordmark">
          <span className="iw-dark">
            Vellore
          </span>
          <span className="iw-blue">
            Tech
          </span>
        </div>
        {" "}
        <div className="intro-progress">
          <div className="intro-bar"></div>
        </div>
        {" "}
        <p className="intro-status">
          Loading
          <span className="idot">
            .
          </span>
          <span className="idot">
            .
          </span>
          <span className="idot">
            .
          </span>
        </p>
      </div>
  );
}

export default memo(IntroStage);
