import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ExternalLink, ShieldCheck, X } from 'lucide-react';
import type { Locale } from '../data/profileData';

export interface PendingExternalLink {
  url: string;
  label?: string;
}

interface ExternalLinkModalProps {
  pending: PendingExternalLink | null;
  locale: Locale;
  reducedMotion: boolean;
  onCancel: () => void;
  onConfirm: (url: string) => void;
}

function getDisplayHost(rawUrl: string): string {
  try {
    return new URL(rawUrl).hostname.replace(/^www\./, '');
  } catch {
    return rawUrl;
  }
}

export function ExternalLinkModal({
  pending,
  locale,
  reducedMotion,
  onCancel,
  onConfirm,
}: ExternalLinkModalProps) {
  useEffect(() => {
    if (!pending) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onCancel();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [pending, onCancel]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {pending && (
        <motion.div
          className="confirm-backdrop"
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-labelledby="external-link-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0.01 : 0.18 }}
          onClick={onCancel}
        >
          <motion.div
            className="confirm-modal"
            data-lenis-prevent
            onClick={(e) => e.stopPropagation()}
            initial={
              reducedMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.94, y: 12 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96, y: 8 }
            }
            transition={{
              duration: reducedMotion ? 0.01 : 0.22,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="confirm-modal__head">
              <span className="mono-chip mono-chip--accent">
                <ShieldCheck size={14} />
                {locale === 'vi' ? 'LIÊN KẾT NGOÀI' : 'EXTERNAL LINK'}
              </span>
              <button
                type="button"
                className="confirm-modal__close"
                onClick={onCancel}
                aria-label={locale === 'vi' ? 'Đóng hộp thoại' : 'Close dialog'}
              >
                <X size={18} />
              </button>
            </div>

            <div>
              <h3 id="external-link-title" className="confirm-modal__title">
                {locale === 'vi'
                  ? 'Xác nhận mở trang bên ngoài'
                  : 'Confirm External Navigation'}
              </h3>
              <p className="confirm-modal__desc">
                {locale === 'vi'
                  ? 'Bạn đang rời khỏi portfolio để mở liên kết sau trong tab mới:'
                  : 'You are about to leave this portfolio and open the following link in a new tab:'}
              </p>
            </div>

            <div className="confirm-modal__url-box">
              <div className="confirm-modal__host">
                {pending.label
                  ? `${pending.label} · ${getDisplayHost(pending.url)}`
                  : getDisplayHost(pending.url)}
              </div>
              <div className="confirm-modal__url">{pending.url}</div>
            </div>

            <div className="confirm-modal__actions">
              <button
                type="button"
                className="cta-secondary"
                onClick={onCancel}
              >
                {locale === 'vi' ? 'Ở lại trang' : 'Stay here'}
              </button>
              <button
                type="button"
                className="cta-primary"
                autoFocus
                onClick={() => onConfirm(pending.url)}
              >
                <span>
                  {locale === 'vi' ? 'Tiếp tục mở trang' : 'Open link'}
                </span>
                <ExternalLink size={15} />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
