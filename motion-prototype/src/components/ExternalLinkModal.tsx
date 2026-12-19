import { useCallback, useEffect, useState } from 'react';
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

type ExitMode = 'cancel' | 'launch';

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
  const [exitMode, setExitMode] = useState<ExitMode>('cancel');

  useEffect(() => {
    if (pending) {
      setExitMode('cancel');
    }
  }, [pending]);

  const handleCancel = useCallback(() => {
    setExitMode('cancel');
    onCancel();
  }, [onCancel]);

  const handleConfirm = useCallback(
    (url: string) => {
      setExitMode('launch');
      onConfirm(url);
    },
    [onConfirm]
  );

  useEffect(() => {
    if (!pending) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        handleCancel();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [pending, handleCancel]);

  if (typeof document === 'undefined') return null;

  const modalVariants = {
    initial: reducedMotion
      ? { opacity: 0 }
      : {
          opacity: 0.2,
          clipPath: 'inset(48% 5% 48% 5% round 22px)',
          scaleX: 1.05,
          scaleY: 0.78,
          rotateX: 11,
        },
    animate: reducedMotion
      ? { opacity: 1 }
      : {
          opacity: 1,
          clipPath: 'inset(0% 0% 0% 0% round 22px)',
          scaleX: 1,
          scaleY: 1,
          rotateX: 0,
          transition: {
            duration: 0.36,
            ease: [0.16, 1, 0.3, 1] as const,
          },
        },
    exit: (mode: ExitMode) => {
      if (reducedMotion) {
        return { opacity: 0, transition: { duration: 0.08 } };
      }
      if (mode === 'launch') {
        // Hyper-Warp portal punch-through when confirming navigation
        return {
          opacity: 0,
          scale: 1.1,
          y: -14,
          clipPath: 'inset(0% 0% 0% 0% round 22px)',
          transition: {
            duration: 0.26,
            ease: [0.4, 0, 0.2, 1] as const,
          },
        };
      }
      // CRT / Holographic Optical Shutoff (collapses to razor-thin laser slit then vanishes)
      return {
        opacity: [1, 1, 0],
        clipPath: [
          'inset(0% 0% 0% 0% round 22px)',
          'inset(48.5% 0% 48.5% 0% round 99px)',
          'inset(49.2% 38% 49.2% 38% round 99px)',
        ],
        scaleX: [1, 1.06, 0.16],
        scaleY: [1, 0.9, 0.4],
        transition: {
          duration: 0.32,
          times: [0, 0.56, 1],
          ease: [0.4, 0, 0.2, 1] as const,
        },
      };
    },
  };

  return createPortal(
    <AnimatePresence custom={exitMode}>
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
          transition={{ duration: reducedMotion ? 0.01 : 0.24 }}
          onClick={handleCancel}
        >
          {/* Subtle targeting radar glow behind modal */}
          {!reducedMotion && (
            <motion.div
              className="confirm-portal-aura"
              aria-hidden="true"
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: exitMode === 'launch' ? 1.4 : 0.4, opacity: 0 }}
              transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
            />
          )}

          <div
            className="confirm-modal-stage"
            onClick={(e) => e.stopPropagation()}
          >
            {/* 4 Mechanical HUD Corner Reticles that snap-lock onto the modal */}
            {!reducedMotion && (
              <>
                <motion.span
                  className="confirm-corner confirm-corner--tl"
                  aria-hidden="true"
                  initial={{ x: -18, y: -18, opacity: 0 }}
                  animate={{ x: 0, y: 0, opacity: 1 }}
                  exit={{
                    x: exitMode === 'launch' ? -28 : -12,
                    y: exitMode === 'launch' ? -28 : 10,
                    opacity: 0,
                  }}
                  transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                />
                <motion.span
                  className="confirm-corner confirm-corner--tr"
                  aria-hidden="true"
                  initial={{ x: 18, y: -18, opacity: 0 }}
                  animate={{ x: 0, y: 0, opacity: 1 }}
                  exit={{
                    x: exitMode === 'launch' ? 28 : 12,
                    y: exitMode === 'launch' ? -28 : 10,
                    opacity: 0,
                  }}
                  transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                />
                <motion.span
                  className="confirm-corner confirm-corner--bl"
                  aria-hidden="true"
                  initial={{ x: -18, y: 18, opacity: 0 }}
                  animate={{ x: 0, y: 0, opacity: 1 }}
                  exit={{
                    x: exitMode === 'launch' ? -28 : -12,
                    y: exitMode === 'launch' ? 28 : -10,
                    opacity: 0,
                  }}
                  transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                />
                <motion.span
                  className="confirm-corner confirm-corner--br"
                  aria-hidden="true"
                  initial={{ x: 18, y: 18, opacity: 0 }}
                  animate={{ x: 0, y: 0, opacity: 1 }}
                  exit={{
                    x: exitMode === 'launch' ? 28 : 12,
                    y: exitMode === 'launch' ? 28 : -10,
                    opacity: 0,
                  }}
                  transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                />

                {/* Center laser shutoff flash line visible during CRT optical close */}
                <motion.span
                  className="confirm-shutoff-line"
                  aria-hidden="true"
                  initial={{ scaleX: 1, opacity: 0.9 }}
                  animate={{ scaleX: 1.05, opacity: 0 }}
                  exit={
                    exitMode === 'cancel'
                      ? {
                          scaleX: [1.08, 0.85, 0],
                          opacity: [0, 1, 0],
                          transition: { duration: 0.3, times: [0, 0.45, 1] },
                        }
                      : { opacity: 0, transition: { duration: 0.1 } }
                  }
                  transition={{ duration: 0.28, ease: 'easeOut' }}
                />
              </>
            )}

            <motion.div
              className="confirm-modal"
              data-lenis-prevent
              custom={exitMode}
              variants={modalVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              {/* Holographic laser scan sweep on open */}
              {!reducedMotion && (
                <motion.div
                  className="confirm-scan-beam"
                  aria-hidden="true"
                  initial={{ y: '-20%', opacity: 0.95 }}
                  animate={{ y: '560%', opacity: [0, 1, 0.85, 0] }}
                  transition={{ duration: 0.54, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                />
              )}

              <motion.div
                className="confirm-modal__head"
                initial={reducedMotion ? false : { opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24, delay: 0.1 }}
              >
                <span className="mono-chip mono-chip--accent">
                  <motion.span
                    className="confirm-shield-icon"
                    initial={reducedMotion ? false : { rotate: -65, scale: 0.5 }}
                    animate={{ rotate: 0, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 22, delay: 0.14 }}
                  >
                    <ShieldCheck size={14} />
                  </motion.span>
                  {locale === 'vi' ? 'LIÊN KẾT NGOÀI' : 'EXTERNAL LINK'}
                </span>
                <button
                  type="button"
                  className="confirm-modal__close"
                  onClick={handleCancel}
                  aria-label={locale === 'vi' ? 'Đóng hộp thoại' : 'Close dialog'}
                >
                  <X size={18} />
                </button>
              </motion.div>

              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.26, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              >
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
              </motion.div>

              <motion.div
                className="confirm-modal__url-box"
                initial={reducedMotion ? false : { opacity: 0, x: -10, scale: 0.98 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ duration: 0.28, delay: 0.19, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="confirm-modal__host">
                  <span className="confirm-host-dot" aria-hidden="true" />
                  <span>
                    {pending.label
                      ? `${pending.label} · ${getDisplayHost(pending.url)}`
                      : getDisplayHost(pending.url)}
                  </span>
                </div>
                <div className="confirm-modal__url">{pending.url}</div>
              </motion.div>

              <motion.div
                className="confirm-modal__actions"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.26, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              >
                <button
                  type="button"
                  className="cta-secondary"
                  onClick={handleCancel}
                >
                  {locale === 'vi' ? 'Ở lại trang' : 'Stay here'}
                </button>
                <button
                  type="button"
                  className="cta-primary"
                  autoFocus
                  onClick={() => handleConfirm(pending.url)}
                >
                  <span>
                    {locale === 'vi' ? 'Tiếp tục mở trang' : 'Open link'}
                  </span>
                  <ExternalLink size={15} />
                </button>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
