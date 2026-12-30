import React from 'react';
import { ACCOUNTS_GROWTH_DATA, Lang, UI_COPY } from '../data/fertData';
import { CardRail } from './CardRail';
import { ArrowUpRightIcon } from './Icons';
import { SectionBackdrop } from './SectionBackdrop';

interface AccountsGrowthProps {
  lang: Lang;
}

export const AccountsGrowth: React.FC<AccountsGrowthProps> = ({ lang }) => {
  return (
    <section id="growth" className="section surface-forest">
      <SectionBackdrop variant="growth" />
      <div className="container">
        <div className="section-header">
          <div>
            <p className="eyebrow">{UI_COPY.growth.eyebrow[lang]}</p>
            <h2 className="section-title">{UI_COPY.growth.title[lang]}</h2>
          </div>
          <p className="section-lead">{UI_COPY.growth.lead[lang]}</p>
        </div>

        <CardRail lang={lang} variant="four" ariaLabel={UI_COPY.growth.title[lang]}>
          {ACCOUNTS_GROWTH_DATA.map((acc) => (
            <article key={acc.id} className="account-card">
              <div>
                <h3 className="account-brand">{acc.brandName[lang]}</h3>
                <p className="account-handle">{acc.handle}</p>
              </div>

              <div className="account-stats">
                <div>
                  <span className="stat-value">{acc.growthMetric}</span>
                  <span className="stat-label">{acc.growthLabel[lang]}</span>
                </div>
                <div>
                  <span className="stat-value">{acc.cadenceMetric}</span>
                  <span className="stat-label">{acc.cadenceLabel[lang]}</span>
                </div>
              </div>

              <a
                href={acc.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="account-profile-link"
              >
                <span>{acc.primaryPlatform}</span>
                <ArrowUpRightIcon size={15} />
              </a>
            </article>
          ))}
        </CardRail>
      </div>
    </section>
  );
};
