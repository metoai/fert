import React from 'react';
import { BrandEmblem } from './BrandMark';
import { PlayIcon } from './Icons';

interface PosterFrameProps {
  posterUrl: string;
  alt?: string;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  durationOrBadge?: string;
  tapLabel?: string;
  eager?: boolean;
}

/**
 * Minimal vertical video frame: renders R2 poster when configured or
 * a flat brand slate otherwise. Never preloads <video> until tapped.
 */
export const PosterFrame: React.FC<PosterFrameProps> = ({
  posterUrl,
  alt,
  eyebrow,
  title,
  subtitle,
  durationOrBadge,
  tapLabel,
  eager = false,
}) => {
  const showTopMeta = Boolean(eyebrow || durationOrBadge);
  const showBottomInfo = Boolean(title || subtitle);

  return (
    <div className="poster-media">
      {posterUrl ? (
        <img
          src={posterUrl}
          alt={alt || title || ''}
          width={540}
          height={960}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          className="poster-img"
        />
      ) : (
        <div className="poster-slate" aria-hidden="true">
          <div className="poster-emblem-watermark">
            <BrandEmblem variant="light" size={200} decorative />
          </div>
        </div>
      )}

      <div className="poster-overlay">
        {showTopMeta ? (
          <div className="poster-top-meta">
            <span>{eyebrow || ''}</span>
            {durationOrBadge && <span className="poster-duration">{durationOrBadge}</span>}
          </div>
        ) : (
          <span />
        )}

        <span className="poster-center-play">
          <span className="play-circle">
            <PlayIcon size={20} />
          </span>
          {tapLabel && <span className="play-label">{tapLabel}</span>}
        </span>

        {showBottomInfo ? (
          <div className="poster-bottom-info">
            {title && <p className="poster-bottom-title">{title}</p>}
            {subtitle && <p className="poster-bottom-sub">{subtitle}</p>}
          </div>
        ) : (
          <span />
        )}
      </div>
    </div>
  );
};
