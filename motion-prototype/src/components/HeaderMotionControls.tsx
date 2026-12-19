import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, FileText, Globe, Sparkles } from 'lucide-react';
import type { Locale } from '../data/profileData';
import type { SectionId } from './ScrollProgressHub';

interface NavItem {
  id: Exclude<SectionId, 'top'>;
  index: string;
  label: string;
}

interface AnimatedHeaderNavProps {
  items: NavItem[];
  activeSection: SectionId;
  reducedMotion: boolean;
  onSelect: (id: Exclude<SectionId, 'top'>) => void;
}

export function AnimatedHeaderNav({
  items,
  activeSection,
  reducedMotion,
  onSelect,
}: AnimatedHeaderNavProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [pulseMap, setPulseMap] = useState<Record<string, number>>({});

  const handleClick = (id: Exclude<SectionId, 'top'>) => {
    setPulseMap((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
    onSelect(id);
  };

  return (
    <nav
      className="header-nav"
      aria-label="Primary navigation"
      onMouseLeave={() => setHoveredId(null)}
    >
      {items.map((item) => {
        const isActive = activeSection === item.id;
        const isHovered = hoveredId === item.id;
        const pulseCount = pulseMap[item.id] ?? 0;

        return (
          <button
            key={item.id}
            type="button"
            className={`header-nav__link${isActive ? ' is-active' : ''}`}
            onMouseEnter={() => setHoveredId(item.id)}
            onFocus={() => setHoveredId(item.id)}
            onBlur={() => setHoveredId(null)}
            onClick={() => handleClick(item.id)}
          >
            {/* Hover magnetic ghost pill */}
            {isHovered && !isActive && !reducedMotion && (
              <motion.span
                layoutId="header-nav-hover"
                className="header-nav__hover-pill"
                transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                aria-hidden="true"
              />
            )}

            {/* Active liquid glass capsule + glowing laser beacon */}
            {isActive && (
              <motion.span
                layoutId="header-nav-active-pill"
                className="header-nav__active-pill"
                transition={
                  reducedMotion
                    ? { duration: 0.01 }
                    : { type: 'spring', stiffness: 420, damping: 30, mass: 0.85 }
                }
                aria-hidden="true"
              >
                <motion.span
                  layoutId="header-nav-laser"
                  className="header-nav__laser"
                  transition={
                    reducedMotion
                      ? { duration: 0.01 }
                      : { type: 'spring', stiffness: 480, damping: 32 }
                  }
                />
              </motion.span>
            )}

            {/* Click sonar shockwave ring */}
            {pulseCount > 0 && !reducedMotion && (
              <motion.span
                key={`${item.id}-pulse-${pulseCount}`}
                className="header-nav__sonar"
                initial={{ scale: 0.55, opacity: 0.85 }}
                animate={{ scale: 1.55, opacity: 0 }}
                transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                aria-hidden="true"
              />
            )}

            <span className="header-nav__content">
              <span className="header-nav__idx" aria-hidden="true">
                {item.index}
              </span>
              <motion.span
                key={`${item.id}-${item.label}`}
                className="header-nav__label"
                initial={reducedMotion ? false : { y: 6, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={
                  reducedMotion
                    ? { duration: 0.01 }
                    : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }
                }
              >
                {item.label}
              </motion.span>
            </span>
          </button>
        );
      })}
    </nav>
  );
}

interface AnimatedLanguageSwitcherProps {
  locale: Locale;
  reducedMotion: boolean;
  onChangeLocale: (next: Locale) => void;
}

export function AnimatedLanguageSwitcher({
  locale,
  reducedMotion,
  onChangeLocale,
}: AnimatedLanguageSwitcherProps) {
  const [spinCount, setSpinCount] = useState(0);

  const handleSelect = (next: Locale) => {
    if (next === locale) return;
    setSpinCount((c) => c + 1);
    onChangeLocale(next);
  };

  return (
    <div
      className="lang-switcher"
      role="group"
      aria-label="Language switch"
    >
      <motion.span
        className="lang-switcher__globe"
        animate={reducedMotion ? undefined : { rotate: spinCount * 180 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        aria-hidden="true"
      >
        <Globe size={13} />
      </motion.span>

      <div className="lang-switcher__track">
        {(['vi', 'en'] as const).map((lang) => {
          const isActive = locale === lang;
          return (
            <button
              key={lang}
              type="button"
              className={`lang-switcher__btn${
                isActive ? ' lang-switcher__btn--active' : ''
              }`}
              aria-pressed={isActive}
              onClick={() => handleSelect(lang)}
            >
              {isActive && (
                <motion.span
                  layoutId="lang-active-capsule"
                  className="lang-switcher__pill"
                  transition={
                    reducedMotion
                      ? { duration: 0.01 }
                      : { type: 'spring', stiffness: 520, damping: 28, mass: 0.75 }
                  }
                  aria-hidden="true"
                />
              )}

              {isActive && spinCount > 0 && !reducedMotion && (
                <motion.span
                  key={`lang-burst-${spinCount}`}
                  className="lang-switcher__burst"
                  initial={{ scale: 0.65, opacity: 0.9 }}
                  animate={{ scale: 1.7, opacity: 0 }}
                  transition={{ duration: 0.46, ease: [0.22, 1, 0.36, 1] }}
                  aria-hidden="true"
                />
              )}

              <motion.span
                key={`${lang}-${isActive ? spinCount : 'idle'}`}
                className="lang-switcher__text"
                initial={
                  isActive && spinCount > 0 && !reducedMotion
                    ? { rotateX: -72, y: 5, opacity: 0.25 }
                    : false
                }
                animate={{ rotateX: 0, y: 0, opacity: 1 }}
                transition={{
                  type: 'spring',
                  stiffness: 440,
                  damping: 24,
                }}
              >
                {lang.toUpperCase()}
              </motion.span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

interface LanguageWarpOverlayProps {
  switchTick: number;
  locale: Locale;
  reducedMotion: boolean;
}

export function LanguageWarpOverlay({
  switchTick,
  locale,
  reducedMotion,
}: LanguageWarpOverlayProps) {
  const [visibleTick, setVisibleTick] = useState(0);

  useEffect(() => {
    if (switchTick === 0 || reducedMotion) return;
    setVisibleTick(switchTick);
    const timer = window.setTimeout(() => {
      setVisibleTick(0);
    }, 820);
    return () => window.clearTimeout(timer);
  }, [switchTick, reducedMotion]);

  if (typeof document === 'undefined' || reducedMotion) return null;

  const isEn = locale === 'en';
  const sweepFrom = isEn ? '-42vw' : '112vw';
  const sweepTo = isEn ? '112vw' : '-42vw';

  return createPortal(
    <AnimatePresence>
      {visibleTick > 0 && (
        <div
          key={`warp-${visibleTick}`}
          className="lang-warp-layer"
          aria-hidden="true"
        >
          {/* Holographic horizontal scan beam sweeping across viewport */}
          <motion.div
            className="lang-warp-beam"
            initial={{ x: sweepFrom, opacity: 0.95 }}
            animate={{ x: sweepTo, opacity: [0.2, 1, 1, 0] }}
            transition={{ duration: 0.56, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="lang-warp-beam__core" />
          </motion.div>

          {/* Compact kinetic HUD pill confirming the active language */}
          <motion.div
            className="lang-warp-hud"
            initial={{ opacity: 0, y: -14, scale: 0.88 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.94 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <Sparkles size={13} className="lang-warp-hud__icon" />
            <span className="lang-warp-hud__code">
              {isEn ? 'EN' : 'VI'}
            </span>
            <span className="lang-warp-hud__sep">·</span>
            <span className="lang-warp-hud__name">
              {isEn ? 'ENGLISH' : 'TIẾNG VIỆT'}
            </span>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}

interface MobileQuickNavItem {
  id: SectionId;
  index: string;
  label: string;
}

interface MobileQuickNavMenuProps {
  open: boolean;
  items: MobileQuickNavItem[];
  activeSection: SectionId;
  locale: Locale;
  cvLabel: string;
  reducedMotion: boolean;
  onClose: () => void;
  onSelectSection: (id: SectionId) => void;
  onOpenCv: () => void;
}

export function MobileQuickNavMenu({
  open,
  items,
  activeSection,
  locale,
  cvLabel,
  reducedMotion,
  onClose,
  onSelectSection,
  onOpenCv,
}: MobileQuickNavMenuProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="mobile-nav-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0.01 : 0.18 }}
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.nav
            className="mobile-nav-sheet"
            role="dialog"
            aria-label={locale === 'vi' ? 'Điều hướng nhanh' : 'Quick navigation'}
            initial={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -12, scale: 0.96 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -10, scale: 0.97 }
            }
            transition={{
              duration: reducedMotion ? 0.01 : 0.24,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <div className="mobile-nav-sheet__header">
              <span>
                {locale === 'vi' ? 'ĐIỀU HƯỚNG NHANH' : 'QUICK NAVIGATION'}
              </span>
              <span className="mobile-nav-sheet__hint">01 — 04</span>
            </div>

            <div className="mobile-nav-sheet__list">
              {items.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    className={`mobile-nav-item${isActive ? ' is-active' : ''}`}
                    initial={reducedMotion ? false : { opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: reducedMotion ? 0.01 : 0.2,
                      delay: reducedMotion ? 0 : idx * 0.035,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    onClick={() => {
                      onClose();
                      onSelectSection(item.id);
                    }}
                  >
                    <span className="mobile-nav-item__left">
                      <span className="mobile-nav-item__idx">{item.index}</span>
                      <span className="mobile-nav-item__label">{item.label}</span>
                    </span>
                    <span className="mobile-nav-item__right">
                      {isActive ? (
                        <span className="mobile-nav-item__dot" />
                      ) : (
                        <ArrowUpRight size={15} />
                      )}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            <div className="mobile-nav-sheet__footer">
              <button
                type="button"
                className="mobile-nav-cv-btn"
                onClick={() => {
                  onClose();
                  onOpenCv();
                }}
              >
                <FileText size={15} />
                <span>{cvLabel}</span>
              </button>
            </div>
          </motion.nav>
        </>
      )}
    </AnimatePresence>,
    document.body
  );
}
