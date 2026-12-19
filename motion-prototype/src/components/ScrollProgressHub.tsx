import { useCallback, useEffect, useRef, useState } from 'react';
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

const SPARK_EMBERS = [
  { id: 'e1', tx: '-26px', ty: '24px', rot: '-42deg', delay: '0ms', color: '#38bdf8' },
  { id: 'e2', tx: '28px', ty: '22px', rot: '38deg', delay: '18ms', color: '#fde047' },
  { id: 'e3', tx: '-14px', ty: '36px', rot: '-68deg', delay: '32ms', color: '#ffffff' },
  { id: 'e4', tx: '16px', ty: '34px', rot: '64deg', delay: '12ms', color: '#34d399' },
  { id: 'e5', tx: '-34px', ty: '10px', rot: '-16deg', delay: '26ms', color: '#fbbf24' },
  { id: 'e6', tx: '35px', ty: '11px', rot: '18deg', delay: '8ms', color: '#22d3ee' },
  { id: 'e7', tx: '3px', ty: '40px', rot: '86deg', delay: '40ms', color: '#a78bfa' },
];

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
  const [hitIds, setHitIds] = useState<Record<SectionId, boolean>>({
    top: true,
    about: false,
    works: false,
    contact: false,
  });
  const [sparkTicks, setSparkTicks] = useState<Record<SectionId, number>>({
    top: 0,
    about: 0,
    works: 0,
    contact: 0,
  });

  const lastSectionRef = useRef<SectionId>('top');
  const lastShowRef = useRef(false);
  const hitIdsRef = useRef<Record<SectionId, boolean>>({
    top: true,
    about: false,
    works: false,
    contact: false,
  });
  const initializedRef = useRef(false);
  const milestonesRef = useRef<Milestone[]>(milestones);

  useEffect(() => {
    milestonesRef.current = milestones;
  }, [milestones]);

  const triggerSpark = useCallback((id: SectionId) => {
    setSparkTicks((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  }, []);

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
          ratio: Math.min(0.975, Math.max(0.08, top / maxScroll)),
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

      // 5. Determine active section (for header nav) & exact physical dot contact (for sparks)
      const currentMilestones = milestonesRef.current;
      let active: SectionId = 'top';
      const nextHit: Record<SectionId, boolean> = { ...hitIdsRef.current };
      let hitChanged = false;
      const newlyTriggered: SectionId[] = [];

      for (let i = 0; i < currentMilestones.length; i++) {
        const m = currentMilestones[i];
        if (progress + 0.04 >= m.ratio) {
          active = m.id;
        }
        if (i === 0) continue;

        const wasHit = hitIdsRef.current[m.id];
        // Exact visual touch with hysteresis to avoid micro-jitter retriggers
        if (!wasHit && progress >= m.ratio - 0.004) {
          nextHit[m.id] = true;
          hitChanged = true;
          if (initializedRef.current) {
            newlyTriggered.push(m.id);
          }
        } else if (wasHit && progress < m.ratio - 0.018) {
          nextHit[m.id] = false;
          hitChanged = true;
        }
      }

      if (progress >= 0.96) {
        active = 'contact';
      }

      if (!initializedRef.current) {
        initializedRef.current = true;
      }

      if (hitChanged) {
        hitIdsRef.current = nextHit;
        setHitIds(nextHit);
      }

      if (newlyTriggered.length > 0) {
        setSparkTicks((prev) => {
          const updated = { ...prev };
          newlyTriggered.forEach((id) => {
            updated[id] = (updated[id] ?? 0) + 1;
          });
          return updated;
        });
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
    hitIds,
    sparkTicks,
    triggerSpark,
  };
}

function ElectricSparkBurst({ sparkKey }: { sparkKey: number }) {
  return (
    <span
      key={sparkKey}
      className="rail-spark-burst"
      aria-hidden="true"
    >
      {/* Hot plasma flash core & mechanical EMP shockwave ring */}
      <span className="rail-spark-flash" />
      <span className="rail-spark-ring" />

      {/* High-voltage jagged SVG electric arcs */}
      <svg
        className="rail-spark-bolts"
        width="84"
        height="64"
        viewBox="0 0 84 64"
        fill="none"
      >
        <path
          className="rail-bolt rail-bolt--1"
          d="M42 14 L35 20 L38 24 L27 33 L30 37 L20 46"
        />
        <path
          className="rail-bolt rail-bolt--2"
          d="M42 14 L50 19 L46 25 L58 31 L54 37 L65 45"
        />
        <path
          className="rail-bolt rail-bolt--3"
          d="M42 14 L40 24 L45 29 L40 42 L44 52"
        />
        <path
          className="rail-bolt rail-bolt--4"
          d="M42 14 L30 11 L24 6 M42 14 L54 11 L61 6"
        />
      </svg>

      {/* Flying mechanical welding/contact sparks */}
      {SPARK_EMBERS.map((ember) => (
        <span
          key={ember.id}
          className="rail-spark-ember"
          style={
            {
              '--sx': ember.tx,
              '--sy': ember.ty,
              '--srot': ember.rot,
              '--sdelay': ember.delay,
              '--scolor': ember.color,
            } as React.CSSProperties
          }
        />
      ))}
    </span>
  );
}

export function HeaderProgressRail({
  fillRef,
  cometRef,
  trackRef,
  milestones,
  hitIds,
  sparkTicks,
  reducedMotion,
  locale,
  onJumpSection,
  onTriggerSpark,
}: {
  fillRef: React.RefObject<HTMLDivElement | null>;
  cometRef: React.RefObject<HTMLDivElement | null>;
  trackRef: React.RefObject<HTMLDivElement | null>;
  milestones: Milestone[];
  hitIds: Record<SectionId, boolean>;
  sparkTicks: Record<SectionId, number>;
  reducedMotion: boolean;
  locale: Locale;
  onJumpSection: (id: SectionId) => void;
  onTriggerSpark: (id: SectionId) => void;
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

      {milestones.slice(1).map((m) => {
        const isPassed = Boolean(hitIds[m.id]);
        const sparkKey = sparkTicks[m.id] ?? 0;
        return (
          <button
            key={m.id}
            type="button"
            className={`scroll-rail__tick${isPassed ? ' is-passed' : ''}`}
            style={{ left: `${m.ratio * 100}%` }}
            onClick={() => {
              if (!reducedMotion) onTriggerSpark(m.id);
              onJumpSection(m.id);
            }}
            title={labels[m.id]}
            aria-label={labels[m.id]}
          >
            {sparkKey > 0 && !reducedMotion && (
              <ElectricSparkBurst sparkKey={sparkKey} />
            )}
          </button>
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
