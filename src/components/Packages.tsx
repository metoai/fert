import React from 'react';
import { Lang, PACKAGES_DATA, UI_COPY } from '../data/fertData';
import { CardRail } from './CardRail';
import { PackageGemIcon } from './Icons';

interface PackagesProps {
  lang: Lang;
  selectedPackageId: string;
  onSelectPackage: (packageId: string) => void;
}

const TOTAL_METER_TICKS = 12;

export const Packages: React.FC<PackagesProps> = ({
  lang,
  selectedPackageId,
  onSelectPackage,
}) => {
  return (
    <section id="packages" className="section surface-forest">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="eyebrow">{UI_COPY.packages.eyebrow[lang]}</p>
            <h2 className="section-title">{UI_COPY.packages.title[lang]}</h2>
          </div>
          <p className="section-lead">{UI_COPY.packages.lead[lang]}</p>
        </div>

        <CardRail lang={lang} variant="three" ariaLabel={UI_COPY.packages.title[lang]}>
          {PACKAGES_DATA.map((tier) => {
            const isSelected = selectedPackageId === tier.id;
            const isFeatured = Boolean(tier.featured);

            return (
              <article
                key={tier.id}
                className={`package-card ${isFeatured ? 'package-card--featured' : ''} ${
                  isSelected ? 'is-selected' : ''
                }`}
              >
                <svg
                  className="package-bg-facet"
                  viewBox="0 0 180 180"
                  fill="none"
                  aria-hidden="true"
                >
                  <polygon points="40,0 180,0 180,145 95,90" fill="#193C2D" opacity="0.55" />
                  <line x1="40" y1="0" x2="95" y2="90" stroke="#6E9B84" strokeOpacity="0.28" strokeWidth="1" />
                  <line x1="95" y1="90" x2="180" y2="145" stroke="#6E9B84" strokeOpacity="0.22" strokeWidth="1" />
                </svg>

                <div style={{ position: 'relative', zIndex: 1 }}>
                  <div className="package-head">
                    <span className="package-gem-wrap">
                      <PackageGemIcon kind={tier.id} size={36} />
                    </span>
                    <h3 className="package-name">{tier.name[lang]}</h3>
                  </div>

                  <p className="package-price">{tier.priceEtb[lang]}</p>

                  {/* Visual monthly output meter (4 / 8 / 12 videos) */}
                  <div className="package-meter" aria-hidden="true">
                    {Array.from({ length: TOTAL_METER_TICKS }, (_, idx) => (
                      <span
                        key={idx}
                        className={`package-tick ${idx < tier.videoCount ? 'is-lit' : ''}`}
                      />
                    ))}
                  </div>

                  <ul className="package-list">
                    {tier.items.map((item) => (
                      <li key={item.en} className="package-list-item">
                        <span className="package-list-dot" aria-hidden="true" />
                        <span>{item[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPackage(tier.id)}
                  className={`btn ${isFeatured || isSelected ? 'btn-primary-on-dark' : 'btn-secondary-on-dark'}`}
                  style={{ width: '100%', position: 'relative', zIndex: 1 }}
                >
                  {isSelected ? UI_COPY.packages.selectedCta[lang] : UI_COPY.packages.selectCta[lang]}
                </button>
              </article>
            );
          })}
        </CardRail>
      </div>
    </section>
  );
};
