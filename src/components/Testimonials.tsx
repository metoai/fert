import React from 'react';
import { Lang, TESTIMONIALS_DATA, UI_COPY } from '../data/fertData';
import { CardRail } from './CardRail';
import { SectionBackdrop } from './SectionBackdrop';

interface TestimonialsProps {
  lang: Lang;
}

export const Testimonials: React.FC<TestimonialsProps> = ({ lang }) => {
  return (
    <section id="trust" className="section surface-forest">
      <SectionBackdrop variant="trust" />
      <div className="container">
        <div className="section-header">
          <div>
            <p className="eyebrow">{UI_COPY.testimonials.eyebrow[lang]}</p>
            <h2 className="section-title">{UI_COPY.testimonials.title[lang]}</h2>
          </div>
          <p className="section-lead">{UI_COPY.testimonials.lead[lang]}</p>
        </div>

        <CardRail lang={lang} variant="three" ariaLabel={UI_COPY.testimonials.title[lang]}>
          {TESTIMONIALS_DATA.map((item) => (
            <article key={item.id} className="testimonial-card">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                <span className="quote-outcome">{item.outcomeBadge[lang]}</span>
                <blockquote className="quote-text">{item.quote[lang]}</blockquote>
              </div>

              <div className="quote-author-row">
                <p className="quote-author-name">{item.ownerName[lang]}</p>
                <p className="quote-author-role">
                  {item.role[lang]} · {item.businessName[lang]}
                </p>
              </div>
            </article>
          ))}
        </CardRail>
      </div>
    </section>
  );
};
