import React from 'react';
import { Lang, PACKAGES_DATA, PackageGemId, UI_COPY } from '../data/fertData';
import { CardRail } from './CardRail';
import { PackageGemIcon } from './Icons';
import { SectionBackdrop } from './SectionBackdrop';

const PACKAGE_CARD_FACETS: Record<
  PackageGemId,
  { outer: string; inner: string; lines: Array<[number, number, number, number]> }
> = {
  opal: {
    outer: '55,0 180,0 180,145 120,120 75,65',
    inner: '95,0 180,0 180,90 128,60',
    lines: [
      [55, 0, 75, 65],
      [75, 65, 120, 120],
      [120, 120, 180, 145],
      [95, 0, 128, 60],
    ],
  },
  ruby: {
    outer: '38,0 180,0 180,152 104,152 38,86',
    inner: '72,0 180,0 180,114 114,114 72,72',
    lines: [
      [38, 0, 38, 86],
      [38, 86, 104, 152],
      [72, 72, 114, 114],
      [114, 114, 180, 114],
    ],
  },
  diamond: {
    outer: '30,0 180,0 180,155 112,82',
    inner: '90,0 180,0 180,96 132,48',
    lines: [
      [30, 0, 112, 82],
      [112, 82, 180, 155],
      [90, 0, 112, 82],
      [132, 48, 180, 96],
    ],
  },
};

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
      <SectionBackdrop variant="packages" />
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
            const facet = PACKAGE_CARD_FACETS[tier.id];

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
                  <polygon points={facet.outer} fill="#193C2D" opacity="0.52" />
                  <polygon points={facet.inner} fill="#193C2D" opacity="0.45" />
                  {facet.lines.map(([x1, y1, x2, y2], idx) => (
                    <line
                      key={idx}
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke="#6E9B84"
                      strokeOpacity="0.28"
                      strokeWidth="1"
                    />
                  ))}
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
