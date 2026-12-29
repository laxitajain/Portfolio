"use client";

import { Fragment, useEffect, useRef, useState } from "react";

const LINKS = [
  { label: "Check out my Codolio Profile", href: "https://codolio.com/profile/lax" },
  { label: "Terminal Portfolio!", href: "https://www.laxita.dev/" },
  { label: "Gnome Extensions", href: "https://extensions.gnome.org/accounts/profile/laxitajain" },
];

const REPEAT = 40;
const GAP = " ".repeat(10);
const FADE_MS = 1000; // keep in sync with duration-1000 on <text>

// One wave = 720 units wide. The path spans 7 waves (-1440 → 3600) so the
// text can scroll left by 4 waves without running off the visible 0–1440 area.
const WAVE = 720;
const START_X = -1440;
const WAVE_COUNT = 7;
const MID_Y = 60;
const AMPLITUDE = 40;

const WAVE_PATH =
  `M ${START_X},${MID_Y} ` +
  Array.from({ length: WAVE_COUNT }, (_, i) => {
    const x = START_X + i * WAVE;
    const cx = x + WAVE / 2;
    return `C ${cx},${MID_Y + AMPLITUDE} ${cx},${MID_Y - AMPLITUDE} ${x + WAVE},${MID_Y}`;
  }).join(" ");

export default function WavyBanner() {
  // Stays true for FADE_MS after mouse leave so the text keeps scrolling while it fades out.
  const [isAnimating, setIsAnimating] = useState(false);
  const timeoutRef = useRef(null);
  const bannerRef = useRef(null);

  useEffect(() => () => clearTimeout(timeoutRef.current), []);

  // Touch devices can't hover, so the text is always visible there and scrolls while on screen.
  useEffect(() => {
    const isTouch = window.matchMedia("(hover: none)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isTouch || reduceMotion) return;

    const observer = new IntersectionObserver(([entry]) => setIsAnimating(entry.isIntersecting));
    observer.observe(bannerRef.current);
    return () => observer.disconnect();
  }, []);

  const handlePointerEnter = (e) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(timeoutRef.current);
    setIsAnimating(true);
  };

  const handlePointerLeave = (e) => {
    if (e.pointerType !== "mouse") return;
    timeoutRef.current = setTimeout(() => setIsAnimating(false), FADE_MS);
  };

  return (
    <div
      ref={bannerRef}
      className="w-screen relative left-[50%] right-[50%] -ml-[50vw] -mr-[50vw] overflow-hidden flex items-center justify-center z-10 group"
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
    >
      <svg
        viewBox="0 0 1440 120"
        className="w-full h-auto min-w-[1440px] drop-shadow-xl"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <path id="wavePath" d={WAVE_PATH} />
        </defs>

        {/* Thick stroke acting as the banner */}
        <use href="#wavePath" fill="none" className="stroke-secondary-70" strokeWidth="40" />

        <text
          className="font-yesteryear text-lg md:text-xl fill-accent-100 opacity-0 group-hover:opacity-100 touch:opacity-100 transition-opacity duration-1000 ease-in-out"
          dy="5"
        >
          <textPath href="#wavePath" startOffset="0">
            {isAnimating && (
              <animate
                attributeName="startOffset"
                from="0"
                to={-4 * WAVE}
                dur="40s"
                repeatCount="indefinite"
              />
            )}
            {Array.from({ length: REPEAT }, (_, i) => (
              <Fragment key={i}>
                {LINKS.map(({ label, href }) => (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:fill-white transition-colors duration-300"
                  >
                    {`${label} ↗ ${GAP}`}
                  </a>
                ))}
              </Fragment>
            ))}
          </textPath>
        </text>
      </svg>
    </div>
  );
}
