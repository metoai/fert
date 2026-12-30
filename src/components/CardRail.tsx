import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Lang, UI_COPY } from '../data/fertData';
import { ChevronLeftIcon, ChevronRightIcon } from './Icons';

interface CardRailProps {
  lang: Lang;
  variant: 'video' | 'four' | 'three';
  ariaLabel: string;
  children: React.ReactNode;
}

/**
 * Unified horizontal snap-scroll rail with mobile swipe support, live progress
 * bar, and accessible previous/next controls for all card sections.
 */
export const CardRail: React.FC<CardRailProps> = ({
  lang,
  variant,
  ariaLabel,
  children,
}) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [progress, setProgress] = useState(0);

  const syncBounds = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < maxScroll - 4);
    setProgress(maxScroll > 0 ? Math.min(1, Math.max(0, el.scrollLeft / maxScroll)) : 0);
  }, []);

  useEffect(() => {
    syncBounds();
    window.addEventListener('resize', syncBounds, { passive: true });
    return () => window.removeEventListener('resize', syncBounds);
  }, [syncBounds]);

  const slideBy = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(260, Math.round(el.clientWidth * 0.78));
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const showRailUi = canPrev || canNext;

  return (
    <div className="card-rail-wrap">
      {showRailUi && (
        <div className="card-rail-controls">
          <div className="card-rail-track" aria-hidden="true">
            <span
              className="card-rail-thumb"
              style={{ transform: `scaleX(${0.28 + progress * 0.72})` }}
            />
          </div>

          <div className="card-rail-btns">
            <button
              type="button"
              className="rail-arrow-btn"
              onClick={() => slideBy(-1)}
              disabled={!canPrev}
              aria-label={UI_COPY.rail.prev[lang]}
            >
              <ChevronLeftIcon size={16} />
            </button>
            <button
              type="button"
              className="rail-arrow-btn"
              onClick={() => slideBy(1)}
              disabled={!canNext}
              aria-label={UI_COPY.rail.next[lang]}
            >
              <ChevronRightIcon size={16} />
            </button>
          </div>
        </div>
      )}

      <div
        ref={trackRef}
        role="region"
        aria-label={ariaLabel}
        onScroll={syncBounds}
        className={`card-rail card-rail--${variant}`}
      >
        {children}
      </div>
    </div>
  );
};
