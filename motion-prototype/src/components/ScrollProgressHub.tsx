import { useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import type { Locale } from '../data/profileData';

export type SectionId = 'top' | 'about' | 'works' | 'contact';

interface Milestone {
  id: SectionId;
  ratio: number;
}

interface ScrollProgressHubProps {
  locale: Locale;
  hidden: boolean;
  reducedMotion: boolean;
  onActiveSectionChange?: (section: SectionId) => void;
  onJumpSection: (id: SectionId) => void;
  onScrollTop: () => void;
}

const RING_SIZE = 50;
const RING_STROKE = 2.5;
const RING_RADIUS = (RING_SIZE - RING_STROKE) / 2;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export function useScrollProgressController(
  onActiveSectionChange?: (section: SectionId) => void
) {
  const fillRef = useRef<HTMLDivElement>(null);
  const cometRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const ringCircleRef = useRef<SVGCircleElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);

  const [showBackToTop, setShowBackToTop] = useState(false);
  const [milestones, setMilestones] = useState<Milestone[]>([
    { id: 'top', ratio: 0 },
    { id: 'about', ratio: 0.3 },
    { id: 'works', ratio: 0.62 },
    { id: 'contact', ratio: 0.96 },
  ]);
  const [passedCount, setPassedCount] = useState(1);

  const lastSectionRef = useRef<SectionId>('top');
  const lastShowRef = useRef(false);
  const lastPassedRef = useRef(1);
  const milestonesRef = useRef<Milestone[]>(milestones);

  useEffect(() => {
    milestonesRef.current = milestones;
  }, [milestones]);

  useEffect(() => {
    let rafId = 0;

    const computeMilestones = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const ids: SectionId[] = ['top', 'about', 'works', 'contact'];
      const next: Milestone[] = ids.map((id, idx) => {
        if (idx === 0) return { id, ratio: 0 };
        const el = document.getElementById(id);
        if (!el) return { id, ratio: idx / (ids.length - 1) };
        const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 96);
        return {
          id,
          ratio: Math.min(0.985, Math.max(0.05, top / maxScroll)),
        };
      });
      milestonesRef.current = next;
      setMilestones(next);
    };

    const syncFrame = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = Math.min(1, Math.max(0, scrollY / maxScroll));

      // 1. Update Header Rail Fill (GPU scaleX)
      if (fillRef.current) {
        fillRef.current.style.transform = `scaleX(${progress})`;
      }

      // 2. Update Comet Spark Head (GPU translate3d)
      if (cometRef.current && trackRef.current) {
        const width = trackRef.current.clientWidth;
        const x = progress * width;
        cometRef.current.style.transform = `translate3d(${x}px, -50%, 0)`;
        cometRef.current.style.opacity = progress > 0.008 ? '1' : '0';
      }

      // 3. Update Circular Ring Progress on Back-to-Top button
      if (ringCircleRef.current) {
        const offset = RING_CIRCUMFERENCE * (1 - progress);
        ringCircleRef.current.style.strokeDashoffset = `${offset}`;
      }
      if (pctRef.current) {
        pctRef.current.textContent = `${Math.round(progress * 100)}%`;
      }

      // 4. Toggle Back-to-Top visibility (only re-render on threshold cross)
      const shouldShow = scrollY > 240;
      if (shouldShow !== lastShowRef.current) {
        lastShowRef.current = shouldShow;
        setShowBackToTop(shouldShow);
      }

      // 5. Determine active section & passed milestones
      const currentMilestones = milestonesRef.current;
      let passed = 1;
      let active: SectionId = 'top';
      for (let i = 0; i < currentMilestones.length; i++) {
        if (progress + 0.04 >= currentMilestones[i].ratio) {
          passed = i + 1;
          active = currentMilestones[i].id;
        }
      }
      if (progress >= 0.96) {
        active = 'contact';
        passed = currentMilestones.length;
      }

      if (passed !== lastPassedRef.current) {
        lastPassedRef.current = passed;
        setPassedCount(passed);
      }
      if (active !== lastSectionRef.current) {
        lastSectionRef.current = active;
        onActiveSectionChange?.(active);
      }
    };

    const scheduleSync = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(syncFrame);
      }
    };

    const handleResize = () => {
      computeMilestones();
      scheduleSync();
    };

    computeMilestones();
    scheduleSync();
    const lateTimer = window.setTimeout(() => {
      computeMilestones();
      scheduleSync();
    }, 600);

    window.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      window.clearTimeout(lateTimer);
      window.removeEventListener('scroll', scheduleSync);
      window.removeEventListener('resize', handleResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [onActiveSectionChange]);

  return {
    fillRef,
    cometRef,
    trackRef,
    ringCircleRef,
    pctRef,
    showBackToTop,
    milestones,
    passedCount,
  };
}

export function HeaderProgressRail({
  fillRef,
  cometRef,
  trackRef,
  milestones,
  passedCount,
  reducedMotion,
  locale,
  onJumpSection,
}: {
  fillRef: React.RefObject<HTMLDivElement | null>;
  cometRef: React.RefObject<HTMLDivElement | null>;
  trackRef: React.RefObject<HTMLDivElement | null>;
  milestones: Milestone[];
  passedCount: number;
  reducedMotion: boolean;
  locale: Locale;
  onJumpSection: (id: SectionId) => void;
}) {
  const labels: Record<SectionId, string> = {
    top: locale === 'vi' ? 'Đầu trang' : 'Top',
    about: locale === 'vi' ? 'Giới thiệu' : 'About',
    works: locale === 'vi' ? 'Dự án' : 'Works',
    contact: locale === 'vi' ? 'Liên hệ' : 'Contact',
  };

  return (
    <div
      ref={trackRef}
      className={`scroll-rail${reducedMotion ? ' is-reduced' : ''}`}
      aria-hidden="false"
    >
      <div className="scroll-rail__base" />
      <div ref={fillRef} className="scroll-rail__fill" />
      <div ref={cometRef} className="scroll-rail__comet" aria-hidden="true" />

      {milestones.slice(1).map((m, i) => {
        const isPassed = passedCount >= i + 2;
        return (
          <button
            key={m.id}
            type="button"
            className={`scroll-rail__tick${isPassed ? ' is-passed' : ''}`}
            style={{ left: `${m.ratio * 100}%` }}
            onClick={() => onJumpSection(m.id)}
            title={labels[m.id]}
            aria-label={labels[m.id]}
          />
        );
      })}
    </div>
  );
}

export function BackToTopButton({
  ringCircleRef,
  pctRef,
  visible,
  hidden,
  reducedMotion,
  locale,
  onScrollTop,
}: Pick<ScrollProgressHubProps, 'locale' | 'hidden' | 'reducedMotion' | 'onScrollTop'> & {
  ringCircleRef: React.RefObject<SVGCircleElement | null>;
  pctRef: React.RefObject<HTMLSpanElement | null>;
  visible: boolean;
}) {
  const isShown = visible && !hidden;

  return (
    <button
      type="button"
      className={`back-to-top${isShown ? ' is-visible' : ''}${
        reducedMotion ? ' is-reduced' : ''
      }`}
      onClick={onScrollTop}
      aria-label={locale === 'vi' ? 'Lên đầu trang' : 'Back to top'}
      title={locale === 'vi' ? 'Lên đầu trang' : 'Back to top'}
      tabIndex={isShown ? 0 : -1}
    >
      <svg
        className="back-to-top__ring"
        width={RING_SIZE}
        height={RING_SIZE}
        viewBox={`0 0 ${RING_SIZE} ${RING_SIZE}`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="backToTopGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--accent-cyan)" />
            <stop offset="55%" stopColor="var(--accent-emerald)" />
            <stop offset="100%" stopColor="var(--accent-violet)" />
          </linearGradient>
        </defs>
        <circle
          className="back-to-top__track"
          cx={RING_SIZE / 2}
          cy={RING_SIZE / 2}
          r={RING_RADIUS}
          strokeWidth={RING_STROKE}
        />
        <circle
          ref={ringCircleRef}
          className="back-to-top__progress"
          cx={RING_SIZE / 2}
          cy={RING_SIZE / 2}
          r={RING_RADIUS}
          strokeWidth={RING_STROKE}
          stroke="url(#backToTopGrad)"
          strokeDasharray={RING_CIRCUMFERENCE}
          strokeDashoffset={RING_CIRCUMFERENCE}
        />
      </svg>

      <span className="back-to-top__icon" aria-hidden="true">
        <ArrowUp size={18} strokeWidth={2.25} />
      </span>
      <span ref={pctRef} className="back-to-top__pct" aria-hidden="true">
        0%
      </span>
    </button>
  );
}
