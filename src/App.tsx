import React, { useEffect, useState } from 'react';
import { AccountsGrowth } from './components/AccountsGrowth';
import { ContactFooter } from './components/ContactFooter';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Packages } from './components/Packages';
import { Testimonials } from './components/Testimonials';
import { VideoModal } from './components/VideoModal';
import { ViralPosts } from './components/ViralPosts';
import { WorksShowcase } from './components/WorksShowcase';
import { ActiveVideoPreview, Lang, PACKAGES_DATA } from './data/fertData';

export const App: React.FC = () => {
  const [lang, setLang] = useState<Lang>('am');
  const [introReady, setIntroReady] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [activePreview, setActivePreview] = useState<ActiveVideoPreview | null>(null);
  const [selectedPackageId, setSelectedPackageId] = useState<string>(PACKAGES_DATA[1].id);
  const [activeSection, setActiveSection] = useState<string>('top');
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  useEffect(() => {
    let cancelled = false;
    const introEl = document.getElementById('fert-intro');

    if (introReady || !introEl) {
      if (introEl) introEl.remove();
      setIntroReady(true);
      return;
    }

    const elapsed = typeof performance !== 'undefined' ? performance.now() : 0;
    const minDelay = Math.max(120, 740 - elapsed);
    const maxCap = Math.max(minDelay, 980 - elapsed);

    const dismissIntro = () => {
      if (cancelled) return;
      introEl.classList.add('is-leaving');
      setIntroReady(true);
      window.setTimeout(() => {
        introEl.remove();
      }, 360);
    };

    const fontWait =
      document.fonts && document.fonts.ready
        ? document.fonts.ready.catch(() => undefined)
        : Promise.resolve();
    const minTimerPromise = new Promise<void>((resolve) => window.setTimeout(resolve, minDelay));
    const capTimer = window.setTimeout(dismissIntro, maxCap);

    Promise.all([minTimerPromise, fontWait]).then(() => {
      window.clearTimeout(capTimer);
      dismissIntro();
    });

    return () => {
      cancelled = true;
      window.clearTimeout(capTimer);
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === 'am'
        ? 'FERT CREATIVES | ሙሉ የሶሻል ሚዲያ ቪዲዮ፣ ግራፊክስ እና አስተዳደር'
        : 'FERT CREATIVES | End-to-End Social Video, Graphics & Management';
  }, [lang]);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('main > section'));
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>(
        'main > section:not(#top) .section-header, main > section:not(#top) .card-rail-wrap, main > section:not(#top) .contact-grid'
      )
    );

    const vh = window.innerHeight || 800;
    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top > vh + 40) {
        el.classList.add('scroll-pending');
      }
    });

    const revealElement = (el: HTMLElement) => {
      if (el.classList.contains('scroll-pending')) {
        el.classList.remove('scroll-pending');
        el.classList.add('is-revealed');
      }
    };

    const revealVisibleInViewport = () => {
      const currentVh = window.innerHeight || 800;
      targets.forEach((el) => {
        if (el.getBoundingClientRect().top <= currentVh + 80) {
          revealElement(el);
        }
      });
    };

    let revealObserver: IntersectionObserver | null = null;
    let navObserver: IntersectionObserver | null = null;

    if ('IntersectionObserver' in window) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              revealElement(entry.target as HTMLElement);
              revealObserver?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0, rootMargin: '80px 0px 80px 0px' }
      );

      targets.forEach((el) => {
        if (el.classList.contains('scroll-pending')) {
          revealObserver?.observe(el);
        }
      });

      navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && entry.target.id) {
              setActiveSection(entry.target.id);
            }
          });
        },
        { threshold: 0, rootMargin: '-30% 0px -55% 0px' }
      );

      sections.forEach((sec) => navObserver?.observe(sec));
    } else {
      targets.forEach(revealElement);
    }

    let rafId = 0;
    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          rafId = 0;
          revealVisibleInViewport();
          const doc = document.documentElement;
          const scrollable = doc.scrollHeight - window.innerHeight;
          const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
          setScrollProgress(ratio);
        });
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      revealObserver?.disconnect();
      navObserver?.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      targets.forEach((el) => el.classList.remove('scroll-pending'));
    };
  }, []);

  const handleSelectPackage = (packageId: string) => {
    setSelectedPackageId(packageId);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <Navbar
        lang={lang}
        onChangeLang={setLang}
        activeSection={activeSection}
        scrollProgress={scrollProgress}
      />

      <main>
        <Hero lang={lang} introReady={introReady} />
        <WorksShowcase lang={lang} onOpenPreview={setActivePreview} />
        <ViralPosts lang={lang} onOpenPreview={setActivePreview} />
        <AccountsGrowth lang={lang} />
        <Testimonials lang={lang} />
        <Packages
          lang={lang}
          selectedPackageId={selectedPackageId}
          onSelectPackage={handleSelectPackage}
        />
        <ContactFooter
          lang={lang}
          selectedPackageId={selectedPackageId}
          onChangePackageId={setSelectedPackageId}
        />
      </main>

      <VideoModal lang={lang} preview={activePreview} onClose={() => setActivePreview(null)} />
    </>
  );
};

export default App;
