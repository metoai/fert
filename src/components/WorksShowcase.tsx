import React from 'react';
import {
  ActiveVideoPreview,
  Lang,
  UI_COPY,
  WORKS_DATA,
  resolveR2Asset,
} from '../data/fertData';
import { CardRail } from './CardRail';
import { PosterFrame } from './PosterFrame';
import { SectionBackdrop } from './SectionBackdrop';

interface WorksShowcaseProps {
  lang: Lang;
  onOpenPreview: (preview: ActiveVideoPreview) => void;
}

export const WorksShowcase: React.FC<WorksShowcaseProps> = ({ lang, onOpenPreview }) => {
  return (
    <section id="works" className="section surface-forest">
      <SectionBackdrop variant="works" />
      <div className="container">
        <div className="section-header">
          <div>
            <p className="eyebrow">{UI_COPY.works.eyebrow[lang]}</p>
            <h2 className="section-title">{UI_COPY.works.title[lang]}</h2>
          </div>
          <p className="section-lead">{UI_COPY.works.lead[lang]}</p>
        </div>

        <CardRail lang={lang} variant="video" ariaLabel={UI_COPY.works.title[lang]}>
          {WORKS_DATA.map((item) => {
            const posterUrl = resolveR2Asset(item.posterKey, item.posterUrlOverride);
            const videoUrl = resolveR2Asset(item.videoKey, item.videoUrlOverride);

            return (
              <article key={item.id} className="work-card">
                <button
                  type="button"
                  className="work-card-trigger"
                  onClick={() =>
                    onOpenPreview({
                      title: item.title[lang],
                      subtitle: item.client[lang],
                      videoUrl,
                      posterUrl,
                      deliverableNote: item.deliverableNote[lang],
                      expectedPath: item.videoKey,
                    })
                  }
                  aria-label={`${item.title[lang]} · ${UI_COPY.works.tapToPlay[lang]}`}
                >
                  <PosterFrame
                    posterUrl={posterUrl}
                    title={item.title[lang]}
                    subtitle={item.client[lang]}
                    durationOrBadge={item.duration}
                  />
                </button>
              </article>
            );
          })}
        </CardRail>
      </div>
    </section>
  );
};
