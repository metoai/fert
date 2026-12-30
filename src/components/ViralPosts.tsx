import React from 'react';
import {
  ActiveVideoPreview,
  Lang,
  UI_COPY,
  VIRAL_POSTS_DATA,
  resolveR2Asset,
} from '../data/fertData';
import { CardRail } from './CardRail';
import { ArrowUpRightIcon } from './Icons';
import { PosterFrame } from './PosterFrame';
import { SectionBackdrop } from './SectionBackdrop';

interface ViralPostsProps {
  lang: Lang;
  onOpenPreview: (preview: ActiveVideoPreview) => void;
}

export const ViralPosts: React.FC<ViralPostsProps> = ({ lang, onOpenPreview }) => {
  return (
    <section id="viral" className="section surface-forest">
      <SectionBackdrop variant="viral" />
      <div className="container">
        <div className="section-header">
          <div>
            <p className="eyebrow">{UI_COPY.viral.eyebrow[lang]}</p>
            <h2 className="section-title">{UI_COPY.viral.title[lang]}</h2>
          </div>
          <p className="section-lead">{UI_COPY.viral.lead[lang]}</p>
        </div>

        <CardRail lang={lang} variant="four" ariaLabel={UI_COPY.viral.title[lang]}>
          {VIRAL_POSTS_DATA.map((post) => {
            const posterUrl = resolveR2Asset(post.posterKey, post.posterUrlOverride);
            const videoUrl = resolveR2Asset(post.videoKey, post.videoUrlOverride);

            return (
              <article key={post.id} className="viral-card">
                <button
                  type="button"
                  className="viral-thumb-btn"
                  onClick={() =>
                    onOpenPreview({
                      title: post.title[lang],
                      subtitle: `${post.platform} · ${post.viewsBadge}`,
                      videoUrl,
                      posterUrl,
                      deliverableNote: post.contextNote[lang],
                      expectedPath: post.videoKey,
                    })
                  }
                  aria-label={`${post.title[lang]} · ${UI_COPY.viral.tapPreview[lang]}`}
                >
                  <PosterFrame
                    posterUrl={posterUrl}
                    alt={post.title[lang]}
                    durationOrBadge={post.viewsBadge}
                  />
                </button>

                <div className="viral-body">
                  <h3 className="viral-title">{post.title[lang]}</h3>

                  <div className="viral-footer-row">
                    <span className="viral-stat-muted">{post.engagementBadge}</span>
                    <a
                      href={post.outboundUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="viral-link-minimal"
                    >
                      <span>{post.platform}</span>
                      <ArrowUpRightIcon size={14} />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </CardRail>
      </div>
    </section>
  );
};
