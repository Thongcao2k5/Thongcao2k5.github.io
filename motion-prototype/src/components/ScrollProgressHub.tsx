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

const CANVAS_RAIL_Y = 48;
const CANVAS_HEIGHT = 164;

interface Point {
  x: number;
  y: number;
}

interface ArcBolt {
  points: Point[];
  branches: Point[][];
  age: number;
  life: number;
  width: number;
  hue: 'electric' | 'hot' | 'amber';
  originX: number;
  originY: number;
  angle: number;
  length: number;
  restruck: boolean;
}

interface BallisticSpark {
  x: number;
  y: number;
  px: number;
  py: number;
  vx: number;
  vy: number;
  gravity: number;
  drag: number;
  age: number;
  life: number;
  size: number;
  palette: 'gold' | 'cyan';
  flickerPhase: number;
}

interface CoreFlash {
  x: number;
  y: number;
  age: number;
  life: number;
  maxRadius: number;
}

function buildUnevenJaggedPath(
  ox: number,
  oy: number,
  baseAngle: number,
  totalLen: number
): { main: Point[]; branches: Point[][] } {
  const main: Point[] = [{ x: ox, y: oy }];
  const branches: Point[][] = [];

  let dist = 0;
  let cx = ox;
  let cy = oy;
  let heading = baseAngle;

  while (dist < totalLen) {
    // Deliberately uneven segment steps (short sharp kinks mixed with longer jagged jabs)
    const remaining = totalLen - dist;
    const step =
      remaining < 6
        ? remaining
        : Math.min(remaining, 3.2 + Math.random() * Math.random() * 14);
    dist += step;

    // Erratic angular deviation for realistic electrical breakdown
    const kink = (Math.random() - 0.5) * 1.18;
    heading = baseAngle + kink;

    cx += Math.cos(heading) * step;
    cy += Math.sin(heading) * step;
    main.push({ x: cx, y: cy });

    // Occasional irregular secondary offshoot fork
    if (
      branches.length < 2 &&
      dist > totalLen * 0.25 &&
      dist < totalLen * 0.78 &&
      Math.random() < 0.42
    ) {
      const bPoints: Point[] = [{ x: cx, y: cy }];
      const side = Math.random() < 0.5 ? -1 : 1;
      const bAngle = heading + side * (0.42 + Math.random() * 0.55);
      const bSegments = 2 + Math.floor(Math.random() * 2);
      let bx = cx;
      let by = cy;
      for (let s = 0; s < bSegments; s++) {
        const bStep = 3 + Math.random() * 8.5;
        const a = bAngle + (Math.random() - 0.5) * 0.85;
        bx += Math.cos(a) * bStep;
        by += Math.sin(a) * bStep;
        bPoints.push({ x: bx, y: by });
      }
      branches.push(bPoints);
    }
  }

  return { main, branches };
}

export function useScrollProgressController(
  onActiveSectionChange?: (section: SectionId) => void,
  scrollerRef?: React.RefObject<HTMLElement | null>,
  useInternalScroll = false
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
  const [sparkEvent, setSparkEvent] = useState<{ ratios: number[]; nonce: number } | null>(
    null
  );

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
  const nonceRef = useRef(0);

  useEffect(() => {
    milestonesRef.current = milestones;
  }, [milestones]);

  const triggerSparkAtRatio = useCallback((ratio: number) => {
    nonceRef.current += 1;
    setSparkEvent({ ratios: [ratio], nonce: nonceRef.current });
  }, []);

  useEffect(() => {
    let rafId = 0;
    const scroller = useInternalScroll ? scrollerRef?.current ?? null : null;

    const getMetrics = () => {
      if (scroller) {
        return {
          scrollY: scroller.scrollTop,
          maxScroll: Math.max(1, scroller.scrollHeight - scroller.clientHeight),
          containerTop: scroller.getBoundingClientRect().top,
        };
      }
      return {
        scrollY: window.scrollY,
        maxScroll: Math.max(
          1,
          document.documentElement.scrollHeight - window.innerHeight
        ),
        containerTop: 0,
      };
    };

    const computeMilestones = () => {
      const { scrollY, maxScroll, containerTop } = getMetrics();
      const ids: SectionId[] = ['top', 'about', 'works', 'contact'];
      const next: Milestone[] = ids.map((id, idx) => {
        if (idx === 0) return { id, ratio: 0 };
        const el = document.getElementById(id);
        if (!el) return { id, ratio: idx / (ids.length - 1) };
        const offset = scroller ? 24 : 96;
        const top = Math.max(
          0,
          el.getBoundingClientRect().top - containerTop + scrollY - offset
        );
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
      const { scrollY, maxScroll } = getMetrics();
      const progress = Math.min(1, Math.max(0, scrollY / maxScroll));

      // 1. Update Header Rail Fill (GPU scaleX)
      if (fillRef.current) {
        fillRef.current.style.transform = `scaleX(${progress})`;
      }

      // 2. Update Comet Spark Head (GPU translate3d, clamped inside rail bounds to prevent horizontal overflow)
      if (cometRef.current && trackRef.current) {
        const width = trackRef.current.clientWidth;
        const x = Math.min(Math.max(6, progress * width), Math.max(6, width - 6));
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
      const triggeredRatios: number[] = [];

      for (let i = 0; i < currentMilestones.length; i++) {
        const m = currentMilestones[i];
        if (progress + 0.04 >= m.ratio) {
          active = m.id;
        }
        if (i === 0) continue;

        const wasHit = hitIdsRef.current[m.id];
        if (!wasHit && progress >= m.ratio - 0.004) {
          nextHit[m.id] = true;
          hitChanged = true;
          if (initializedRef.current) {
            triggeredRatios.push(m.ratio);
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

      if (triggeredRatios.length > 0) {
        nonceRef.current += 1;
        setSparkEvent({ ratios: triggeredRatios, nonce: nonceRef.current });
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

    const scrollTarget: EventTarget = scroller ?? window;
    scrollTarget.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      window.clearTimeout(lateTimer);
      scrollTarget.removeEventListener('scroll', scheduleSync);
      window.removeEventListener('resize', handleResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [onActiveSectionChange, scrollerRef, useInternalScroll]);

  return {
    fillRef,
    cometRef,
    trackRef,
    ringCircleRef,
    pctRef,
    showBackToTop,
    milestones,
    hitIds,
    sparkEvent,
    triggerSparkAtRatio,
  };
}

function RailElectricCanvas({
  trackRef,
  sparkEvent,
  theme,
  reducedMotion,
}: {
  trackRef: React.RefObject<HTMLDivElement | null>;
  sparkEvent: { ratios: number[]; nonce: number } | null;
  theme: 'dark' | 'light';
  reducedMotion: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const arcsRef = useRef<ArcBolt[]>([]);
  const sparksRef = useRef<BallisticSpark[]>([]);
  const flashesRef = useRef<CoreFlash[]>([]);
  const rafRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const syncSize = () => {
      const canvas = canvasRef.current;
      const track = trackRef.current;
      if (!canvas || !track) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, track.clientWidth);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(CANVAS_HEIGHT * dpr);
    };

    syncSize();
    window.addEventListener('resize', syncSize, { passive: true });
    return () => {
      window.removeEventListener('resize', syncSize);
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
    };
  }, [trackRef]);

  useEffect(() => {
    if (!sparkEvent || reducedMotion) return;
    const canvas = canvasRef.current;
    const track = trackRef.current;
    if (!canvas || !track) return;

    const width = Math.max(1, track.clientWidth);
    const oy = CANVAS_RAIL_Y;
    const hues: ArcBolt['hue'][] = ['electric', 'hot', 'amber', 'electric', 'hot'];

    for (const ratio of sparkEvent.ratios) {
      const ox = ratio * width;

      // 1. Core Plasma Flash
      flashesRef.current.push({
        x: ox,
        y: oy,
        age: 0,
        life: 0.16,
        maxRadius: 15,
      });

      // 2. Irregular, uneven branched electric arcs radiating asymmetrically
      const arcCount = 4 + Math.floor(Math.random() * 2);
      for (let i = 0; i < arcCount; i++) {
        const sectorAngles = [-2.55, -0.58, 0.45, 2.65, 1.55];
        const angle =
          sectorAngles[i % sectorAngles.length] + (Math.random() - 0.5) * 0.55;
        const length = 16 + Math.random() * 26;
        const { main, branches } = buildUnevenJaggedPath(ox, oy, angle, length);

        arcsRef.current.push({
          points: main,
          branches,
          age: 0,
          life: 0.16 + Math.random() * 0.12,
          width: 1.15 + Math.random() * 0.85,
          hue: hues[i % hues.length],
          originX: ox,
          originY: oy,
          angle,
          length,
          restruck: false,
        });
      }

      // 3. Real Ballistic Sparks: shoot UP to both left & right, arc over, fall under gravity & fade
      const sparkCount = 22;
      for (let i = 0; i < sparkCount; i++) {
        const side = i % 2 === 0 ? -1 : 1;
        const vx = side * (32 + Math.random() * 145);
        const vy = -(48 + Math.random() * 138);
        const life = 0.36 + Math.random() * 0.42;

        sparksRef.current.push({
          x: ox + (Math.random() - 0.5) * 4,
          y: oy + (Math.random() - 0.5) * 2,
          px: ox,
          py: oy,
          vx,
          vy,
          gravity: 440 + Math.random() * 180,
          drag: 0.962 + Math.random() * 0.022,
          age: 0,
          life,
          size: 1.1 + Math.random() * 1.4,
          palette: Math.random() < 0.62 ? 'gold' : 'cyan',
          flickerPhase: Math.random() * Math.PI * 2,
        });
      }
    }

    const drawPolyline = (
      ctx: CanvasRenderingContext2D,
      pts: Point[],
      strokeStyle: string,
      lineWidth: number,
      glowColor: string,
      glowBlur: number
    ) => {
      if (pts.length < 2) return;
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let j = 1; j < pts.length; j++) {
        ctx.lineTo(pts[j].x, pts[j].y);
      }
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = lineWidth;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'miter';
      ctx.shadowColor = glowColor;
      ctx.shadowBlur = glowBlur;
      ctx.stroke();
    };

    const tick = (now: number) => {
      const dt = Math.min(0.034, Math.max(0.008, (now - lastTimeRef.current) / 1000));
      lastTimeRef.current = now;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        rafRef.current = 0;
        return;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, canvas.width / dpr, CANVAS_HEIGHT);

      const isLight = themeRef.current === 'light';

      // --- Draw Core Plasma Flashes ---
      for (let i = flashesRef.current.length - 1; i >= 0; i--) {
        const f = flashesRef.current[i];
        f.age += dt;
        if (f.age >= f.life) {
          flashesRef.current.splice(i, 1);
          continue;
        }
        const t = f.age / f.life;
        // Rapid mechanical double-flicker flash
        const flicker = t < 0.35 ? 1 : t < 0.52 ? 0.35 : 1 - (t - 0.52) / 0.48;
        const r = f.maxRadius * (0.45 + Math.sin(t * Math.PI) * 0.75);

        const grad = ctx.createRadialGradient(f.x, f.y, 0.5, f.x, f.y, r);
        grad.addColorStop(0, `rgba(255, 255, 255, ${0.98 * flicker})`);
        grad.addColorStop(
          0.38,
          isLight
            ? `rgba(2, 132, 199, ${0.85 * flicker})`
            : `rgba(56, 189, 248, ${0.9 * flicker})`
        );
        grad.addColorStop(
          0.7,
          `rgba(251, 191, 36, ${0.42 * flicker})`
        );
        grad.addColorStop(1, 'rgba(34, 211, 238, 0)');

        ctx.save();
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(f.x, f.y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // --- Draw Uneven Branched Electric Arcs ---
      for (let i = arcsRef.current.length - 1; i >= 0; i--) {
        const arc = arcsRef.current[i];
        arc.age += dt;
        if (arc.age >= arc.life) {
          arcsRef.current.splice(i, 1);
          continue;
        }
        const t = arc.age / arc.life;

        // Mid-flight irregular electrical restrike (re-jags the bolt once!)
        if (!arc.restruck && t > 0.42) {
          arc.restruck = true;
          const rebuilt = buildUnevenJaggedPath(
            arc.originX,
            arc.originY,
            arc.angle + (Math.random() - 0.5) * 0.28,
            arc.length * (0.75 + Math.random() * 0.35)
          );
          arc.points = rebuilt.main;
          arc.branches = rebuilt.branches;
        }

        // High-frequency arc crackle alpha
        const strobe = Math.random() < 0.18 ? 0.35 : 1;
        const alpha = Math.max(0, (1 - t * t) * strobe);

        const outerColor =
          arc.hue === 'amber'
            ? isLight
              ? `rgba(217, 119, 6, ${alpha})`
              : `rgba(253, 224, 71, ${alpha})`
            : arc.hue === 'hot'
            ? isLight
              ? `rgba(37, 99, 235, ${alpha})`
              : `rgba(125, 211, 252, ${alpha})`
            : isLight
            ? `rgba(2, 132, 199, ${alpha})`
            : `rgba(34, 211, 238, ${alpha})`;

        const coreColor = isLight
          ? `rgba(255, 255, 255, ${alpha * 0.9})`
          : `rgba(255, 255, 255, ${alpha})`;

        ctx.save();
        // Outer electric aura stroke
        drawPolyline(ctx, arc.points, outerColor, arc.width + 0.9, outerColor, 8);
        // Razor-thin hot white core
        drawPolyline(
          ctx,
          arc.points,
          coreColor,
          Math.max(0.65, arc.width * 0.48),
          outerColor,
          2
        );
        // Thinner irregular branches
        for (const branch of arc.branches) {
          drawPolyline(
            ctx,
            branch,
            outerColor,
            Math.max(0.65, arc.width * 0.58),
            outerColor,
            5
          );
        }
        ctx.restore();
      }

      // --- Update & Draw Parabolic Gravity Sparks ---
      ctx.save();
      for (let i = sparksRef.current.length - 1; i >= 0; i--) {
        const s = sparksRef.current[i];
        s.age += dt;
        if (s.age >= s.life) {
          sparksRef.current.splice(i, 1);
          continue;
        }

        s.px = s.x;
        s.py = s.y;

        // Air resistance + downward gravitational acceleration
        const dragStep = Math.pow(s.drag, dt * 60);
        s.vx *= dragStep;
        s.vy = s.vy * dragStep + s.gravity * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;

        const t = s.age / s.life;
        // Fade out smoothly as the spark falls & cools
        const flicker = 0.78 + 0.22 * Math.sin(s.age * 52 + s.flickerPhase);
        const alpha = Math.max(0, Math.pow(1 - t, 1.45) * flicker);

        // Temperature color cooling curve (white-hot -> bright amber/cyan -> deep ember)
        let color: string;
        let glow: string;
        if (s.palette === 'gold') {
          if (t < 0.22) {
            color = isLight
              ? `rgba(245, 158, 11, ${alpha})`
              : `rgba(255, 253, 235, ${alpha})`;
            glow = 'rgba(251, 191, 36, 0.9)';
          } else if (t < 0.6) {
            color = isLight
              ? `rgba(234, 88, 12, ${alpha})`
              : `rgba(253, 224, 71, ${alpha})`;
            glow = 'rgba(245, 158, 11, 0.85)';
          } else {
            color = `rgba(234, 88, 12, ${alpha})`;
            glow = 'rgba(234, 88, 12, 0.5)';
          }
        } else {
          if (t < 0.25) {
            color = isLight
              ? `rgba(2, 132, 199, ${alpha})`
              : `rgba(240, 249, 255, ${alpha})`;
            glow = 'rgba(56, 189, 248, 0.9)';
          } else {
            color = isLight
              ? `rgba(3, 105, 161, ${alpha})`
              : `rgba(34, 211, 238, ${alpha})`;
            glow = 'rgba(34, 211, 238, 0.75)';
          }
        }

        // Extend velocity trail slightly for natural motion-blur streak
        const tailX = s.x - s.vx * 0.026;
        const tailY = s.y - s.vy * 0.026;

        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(s.x, s.y);
        ctx.strokeStyle = color;
        ctx.lineWidth = Math.max(0.7, s.size * (1 - t * 0.55));
        ctx.lineCap = 'round';
        ctx.shadowColor = glow;
        ctx.shadowBlur = isLight ? 4 : 7;
        ctx.stroke();

        // Tiny glowing hot tip dot while spark is still young
        if (t < 0.55) {
          ctx.beginPath();
          ctx.arc(s.x, s.y, Math.max(0.6, s.size * 0.52 * (1 - t)), 0, Math.PI * 2);
          ctx.fillStyle = isLight ? color : `rgba(255, 255, 255, ${alpha})`;
          ctx.fill();
        }
      }
      ctx.restore();

      if (
        flashesRef.current.length > 0 ||
        arcsRef.current.length > 0 ||
        sparksRef.current.length > 0
      ) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width / dpr, CANVAS_HEIGHT);
        rafRef.current = 0;
      }
    };

    if (!rafRef.current) {
      lastTimeRef.current = performance.now();
      rafRef.current = window.requestAnimationFrame(tick);
    }
  }, [sparkEvent, reducedMotion, trackRef]);

  if (reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      className="rail-electric-canvas"
      aria-hidden="true"
    />
  );
}

export function HeaderProgressRail({
  fillRef,
  cometRef,
  trackRef,
  milestones,
  hitIds,
  sparkEvent,
  theme,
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
  sparkEvent: { ratios: number[]; nonce: number } | null;
  theme: 'dark' | 'light';
  reducedMotion: boolean;
  locale: Locale;
  onJumpSection: (id: SectionId) => void;
  onTriggerSpark: (ratio: number) => void;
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

      <RailElectricCanvas
        trackRef={trackRef}
        sparkEvent={sparkEvent}
        theme={theme}
        reducedMotion={reducedMotion}
      />

      {milestones.slice(1).map((m) => {
        const isPassed = Boolean(hitIds[m.id]);
        return (
          <button
            key={m.id}
            type="button"
            className={`scroll-rail__tick${isPassed ? ' is-passed' : ''}`}
            style={{ left: `${m.ratio * 100}%` }}
            onClick={() => {
              if (!reducedMotion) onTriggerSpark(m.ratio);
              onJumpSection(m.id);
            }}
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
