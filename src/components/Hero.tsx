import React, { useEffect, useState } from 'react';
import { AGENCY_CONFIG, Lang, UI_COPY } from '../data/fertData';
import { BrandEmblem } from './BrandMark';
import { ArrowDownIcon, ArrowUpRightIcon } from './Icons';

interface HeroProps {
  lang: Lang;
  introReady?: boolean;
}

export const Hero: React.FC<HeroProps> = ({ lang, introReady = true }) => {
  const phrases = UI_COPY.hero.typedPhrases[lang];
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charCount, setCharCount] = useState(phrases[0].length);
  const [isDeleting, setIsDeleting] = useState(false);

  // Reset cleanly on language switch so the new language types smoothly from start
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setPhraseIdx(0);
    if (prefersReduced) {
      setCharCount(UI_COPY.hero.typedPhrases[lang][0].length);
      setIsDeleting(false);
    } else {
      setCharCount(1);
      setIsDeleting(false);
    }
  }, [lang]);

  useEffect(() => {
    if (!introReady) {
      return;
    }
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const current = Array.from(phrases[phraseIdx] ?? phrases[0]);
    let delay = isDeleting ? 28 : 56;

    if (!isDeleting && charCount >= current.length) {
      delay = 1750;
    } else if (isDeleting && charCount <= 0) {
      delay = 220;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && charCount < current.length) {
        setCharCount((c) => c + 1);
      } else if (!isDeleting && charCount >= current.length) {
        setIsDeleting(true);
      } else if (isDeleting && charCount > 0) {
        setCharCount((c) => c - 1);
      } else {
        setIsDeleting(false);
        setPhraseIdx((idx) => (idx + 1) % phrases.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charCount, introReady, isDeleting, phraseIdx, phrases]);

  const activeChars = Array.from(phrases[phraseIdx] ?? phrases[0]);
  const typedText = activeChars.slice(0, charCount).join('');

  return (
    <section id="top" className={`hero${introReady ? ' hero--ready' : ''}`}>
      {/* Top-right Deep Pine facet plane + hairline + 4-point brand star */}
      <svg
        className="hero-bg-corner hero-bg-corner--tr"
        viewBox="0 0 420 420"
        fill="none"
        aria-hidden="true"
      >
        <polygon className="bg-plane" points="90,0 420,0 420,380 215,240" fill="#0E2219" opacity="0.52" />
        <line className="bg-hairline" x1="90" y1="0" x2="215" y2="240" stroke="#6E9B84" strokeOpacity="0.3" strokeWidth="1" />
        <line className="bg-hairline" x1="215" y1="240" x2="420" y2="380" stroke="#6E9B84" strokeOpacity="0.24" strokeWidth="1" />
        <polygon
          className="bg-star bg-star-1"
          points="324,62 332,92 362,100 332,108 324,138 316,108 286,100 316,92"
          fill="#6E9B84"
          opacity="0.26"
        />
      </svg>

      {/* Bottom-left Deep Pine facet plane + hairline + counter-rotating 4-point star */}
      <svg
        className="hero-bg-corner hero-bg-corner--bl"
        viewBox="0 0 380 380"
        fill="none"
        aria-hidden="true"
      >
        <polygon className="bg-plane bg-plane-2" points="0,40 240,210 310,380 0,380" fill="#0E2219" opacity="0.48" />
        <line className="bg-hairline" x1="0" y1="40" x2="240" y2="210" stroke="#6E9B84" strokeOpacity="0.26" strokeWidth="1" />
        <line className="bg-hairline" x1="240" y1="210" x2="310" y2="380" stroke="#6E9B84" strokeOpacity="0.22" strokeWidth="1" />
        <polygon
          className="bg-star bg-star-2"
          points="86,246 92,268 114,274 92,280 86,302 80,280 58,274 80,268"
          fill="#6E9B84"
          opacity="0.22"
        />
      </svg>

      <div className="container hero-center">
        <div className="hero-tag-logo hero-enter hero-enter-1">
          <BrandEmblem variant="light" size={26} animated={introReady} />
          <span className="hero-tag-divider" aria-hidden="true" />
          <span className="hero-tag-text">{AGENCY_CONFIG.brandName}</span>
        </div>

        <h1 className="hero-title hero-enter hero-enter-2">
          <span className="hero-title-anchor">{UI_COPY.hero.headlineLead[lang]}</span>
          <span className="hero-typed-line" aria-live="polite">
            <span>{typedText}</span>
            <span className="hero-cursor" aria-hidden="true" />
          </span>
        </h1>

        <p className="hero-subtitle hero-enter hero-enter-3">{UI_COPY.hero.subheadline[lang]}</p>

        <div className="hero-ctas hero-enter hero-enter-4">
          <a href="#contact" className="btn btn-primary-on-dark hero-primary-cta">
            <span>{UI_COPY.hero.primaryCta[lang]}</span>
            <ArrowUpRightIcon size={16} />
          </a>
          <a href="#works" className="btn btn-secondary-on-dark hero-secondary-cta">
            {UI_COPY.hero.secondaryCta[lang]}
          </a>
        </div>
      </div>

      <a
        href="#works"
        className="hero-scroll-btn hero-enter hero-enter-4"
        aria-label={UI_COPY.hero.scrollCue[lang]}
      >
        <span className="hero-scroll-pill" aria-hidden="true">
          <span className="hero-scroll-dot" />
        </span>
        <span className="hero-scroll-label">{UI_COPY.hero.scrollCue[lang]}</span>
        <ArrowDownIcon size={14} />
      </a>
    </section>
  );
};
