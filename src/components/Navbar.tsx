import React, { useState } from 'react';
import { Lang, UI_COPY } from '../data/fertData';
import { BrandLockup } from './BrandMark';
import { CloseIcon, MenuIcon } from './Icons';

interface NavbarProps {
  lang: Lang;
  onChangeLang: (next: Lang) => void;
  activeSection: string;
  scrollProgress: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onChangeLang,
  activeSection,
  scrollProgress,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { id: 'works', href: '#works', label: UI_COPY.nav.works[lang] },
    { id: 'viral', href: '#viral', label: UI_COPY.nav.viral[lang] },
    { id: 'growth', href: '#growth', label: UI_COPY.nav.growth[lang] },
    { id: 'trust', href: '#trust', label: UI_COPY.nav.trust[lang] },
    { id: 'packages', href: '#packages', label: UI_COPY.nav.packages[lang] },
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="container nav-inner">
        <a href="#top" className="nav-brand" aria-label="FERT CREATIVES">
          <BrandLockup variant="light" emblemSize={34} />
        </a>

        <nav aria-label="Primary">
          <ul className="nav-links">
            {links.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`nav-link ${activeSection === item.id ? 'is-active' : ''}`}
                  aria-current={activeSection === item.id ? 'true' : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          <div className="lang-toggle" role="group" aria-label="Language switch">
            <button
              type="button"
              className="lang-btn"
              aria-pressed={lang === 'am'}
              onClick={() => onChangeLang('am')}
            >
              አማ
            </button>
            <button
              type="button"
              className="lang-btn"
              aria-pressed={lang === 'en'}
              onClick={() => onChangeLang('en')}
            >
              EN
            </button>
          </div>

          <a href="#contact" className="btn btn-primary-on-dark nav-cta-desktop">
            {UI_COPY.nav.cta[lang]}
          </a>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? UI_COPY.nav.menuClose[lang] : UI_COPY.nav.menuOpen[lang]}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <CloseIcon size={18} /> : <MenuIcon size={18} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="mobile-drawer" aria-label="Mobile Navigation">
          <div className="container">
            <ul className="mobile-drawer-list">
              {links.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={`mobile-drawer-link ${activeSection === item.id ? 'is-active' : ''}`}
                    onClick={closeMenu}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li style={{ paddingTop: '0.75rem' }}>
                <a
                  href="#contact"
                  className="btn btn-primary-on-dark"
                  style={{ width: '100%' }}
                  onClick={closeMenu}
                >
                  {UI_COPY.nav.cta[lang]}
                </a>
              </li>
            </ul>
          </div>
        </nav>
      )}

      <div
        className="header-scroll-progress"
        aria-hidden="true"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />
    </header>
  );
};
