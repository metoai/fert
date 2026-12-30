import React, { useEffect } from 'react';
import { ActiveVideoPreview, Lang, UI_COPY } from '../data/fertData';
import { BrandEmblem } from './BrandMark';
import { CloseIcon } from './Icons';

interface VideoModalProps {
  lang: Lang;
  preview: ActiveVideoPreview | null;
  onClose: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({ lang, preview, onClose }) => {
  useEffect(() => {
    if (!preview) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [preview, onClose]);

  if (!preview) {
    return null;
  }

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={preview.title}
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3 className="modal-title">{preview.title}</h3>
            <p
              style={{
                margin: '0.15rem 0 0',
                fontSize: '0.78rem',
                color: 'rgba(255, 255, 255, 0.78)',
              }}
            >
              {preview.subtitle}
            </p>
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label={UI_COPY.modal.close[lang]}
          >
            <CloseIcon size={16} />
          </button>
        </div>

        <div className="modal-video-stage">
          {preview.videoUrl ? (
            <video
              key={preview.videoUrl}
              src={preview.videoUrl}
              poster={preview.posterUrl || undefined}
              controls
              autoPlay
              playsInline
              preload="metadata"
              className="modal-video"
            />
          ) : (
            <div className="modal-placeholder">
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <BrandEmblem variant="light" size={36} decorative />
              </div>

              <div>
                <p style={{ margin: '0 0 0.5rem', fontWeight: 700, fontSize: '1.05rem' }}>
                  {UI_COPY.modal.slotPendingTitle[lang]}
                </p>
                <p
                  style={{
                    margin: '0 0 1rem',
                    fontSize: '0.88rem',
                    lineHeight: 1.55,
                    color: 'rgba(255, 255, 255, 0.86)',
                  }}
                >
                  {UI_COPY.modal.slotPendingDesc[lang]}
                </p>
                <span className="modal-slot-code">{preview.expectedPath}</span>
              </div>

              <p
                style={{
                  margin: 0,
                  paddingTop: '0.75rem',
                  borderTop: '1px solid rgba(255, 255, 255, 0.16)',
                  fontSize: '0.82rem',
                  color: '#DCE8E1',
                }}
              >
                {preview.deliverableNote}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
