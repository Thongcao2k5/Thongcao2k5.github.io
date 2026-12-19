import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import gsap from 'gsap';

export type ParticleDensity = 'low' | 'medium' | 'high' | number;

export interface ParticleTextRevealHandle {
  play: () => void;
  replay: () => void;
  reverse: () => void;
  stop: () => void;
  destroy: () => void;
}

export interface ParticleTextRevealProps {
  text: string;
  as?: 'h1' | 'h2' | 'div';
  className?: string;
  fontFamily?: string;
  fontSize?: number;
  particleColor?: string;
  glowColor?: string;
  accentColor?: string;
  accentLineIndex?: number;
  forcedLines?: string[];
  density?: ParticleDensity;
  /** Total timeline duration in seconds (default 2.0s mapped to 0-2000ms phases) */
  duration?: number;
  /** Optional custom PNG alpha mask URL */
  maskSrc?: string;
  theme?: 'dark' | 'light';
  autoPlay?: boolean;
  triggerOnScroll?: boolean;
  interactive?: boolean;
  isMobile?: boolean;
  reducedMotion?: boolean;
  onStatsChange?: (stats: { particleCount: number; step: number }) => void;
}

interface PooledParticle {
  active: boolean;
  tx: number;
  ty: number;
  sx: number;
  sy: number;
  cx: number;
  cy: number;
  delayNorm: number;
  turbFreq: number;
  turbAmp: number;
  turbPhase: number;
  size: number;
  variant: 0 | 1 | 2;
}

interface RenderedLine {
  text: string;
  x: number;
  top: number;
  height: number;
  isAccent: boolean;
}

function collectTextNodeLines(
  textNode: Node,
  fullText: string,
  headingRect: DOMRect,
  fixedAccent?: boolean,
  accentLineIndex?: number
): RenderedLine[] {
  const lines: RenderedLine[] = [];
  const wordRegex = /\S+/g;
  let match: RegExpExecArray | null;
  let currentLineTop = -9999;
  let currentHeight = 0;
  let currentWords: string[] = [];
  let currentX = 0;

  while ((match = wordRegex.exec(fullText)) !== null) {
    const range = document.createRange();
    range.setStart(textNode, match.index);
    range.setEnd(textNode, match.index + match[0].length);
    const rect = range.getBoundingClientRect();
    const relTop = rect.top - headingRect.top;
    const relLeft = rect.left - headingRect.left;

    if (currentWords.length === 0) {
      currentLineTop = relTop;
      currentHeight = rect.height;
      currentX = relLeft;
      currentWords.push(match[0]);
    } else if (Math.abs(relTop - currentLineTop) <= 8) {
      currentHeight = Math.max(currentHeight, rect.height);
      currentWords.push(match[0]);
    } else {
      lines.push({
        text: currentWords.join(' '),
        x: currentX,
        top: currentLineTop,
        height: currentHeight,
        isAccent: fixedAccent ?? lines.length === accentLineIndex,
      });
      currentLineTop = relTop;
      currentHeight = rect.height;
      currentX = relLeft;
      currentWords = [match[0]];
    }
  }

  if (currentWords.length > 0) {
    lines.push({
      text: currentWords.join(' '),
      x: currentX,
      top: currentLineTop,
      height: currentHeight,
      isAccent: fixedAccent ?? lines.length === accentLineIndex,
    });
  }

  return lines;
}

function getRenderedDomLines(
  heading: HTMLElement,
  forcedLinesKey: string,
  accentLineIndex?: number
): RenderedLine[] {
  const headingRect = heading.getBoundingClientRect();

  if (forcedLinesKey.length > 0) {
    const children = Array.from(heading.children) as HTMLElement[];
    if (children.length > 0) {
      const result: RenderedLine[] = [];
      children.forEach((child, idx) => {
        const textNode = child.firstChild;
        const txt = child.textContent || '';
        if (textNode && textNode.nodeType === Node.TEXT_NODE && txt.trim()) {
          result.push(
            ...collectTextNodeLines(
              textNode,
              txt,
              headingRect,
              idx === accentLineIndex
            )
          );
        } else {
          const r = child.getBoundingClientRect();
          result.push({
            text: txt,
            x: r.left - headingRect.left,
            top: r.top - headingRect.top,
            height: r.height,
            isAccent: idx === accentLineIndex,
          });
        }
      });
      if (result.length > 0) return result;
    }
  }

  const textNode = heading.firstChild;
  const fullText = heading.textContent || '';
  if (!textNode || textNode.nodeType !== Node.TEXT_NODE || !fullText.trim()) {
    return [
      {
        text: fullText,
        x: 0,
        top: 0,
        height: headingRect.height,
        isAccent: accentLineIndex === 0,
      },
    ];
  }

  const lines = collectTextNodeLines(
    textNode,
    fullText,
    headingRect,
    undefined,
    accentLineIndex
  );
  return lines.length > 0
    ? lines
    : [
        {
          text: fullText,
          x: 0,
          top: 0,
          height: headingRect.height,
          isAccent: accentLineIndex === 0,
        },
      ];
}

function createGlowSprite(
  color: string,
  radius: number,
  isLight: boolean
): HTMLCanvasElement {
  const size = Math.ceil(radius * 4);
  const sprite = document.createElement('canvas');
  sprite.width = size;
  sprite.height = size;
  const sctx = sprite.getContext('2d');
  if (!sctx) return sprite;

  const half = size / 2;
  const grad = sctx.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0, isLight ? color : '#FFFFFF');
  grad.addColorStop(0.32, color);
  grad.addColorStop(0.68, `${color}55`);
  grad.addColorStop(1, 'transparent');

  sctx.fillStyle = grad;
  sctx.beginPath();
  sctx.arc(half, half, half, 0, Math.PI * 2);
  sctx.fill();
  return sprite;
}

function resolveStep(
  density: ParticleDensity,
  fontSize: number,
  isMobile: boolean
): number {
  if (typeof density === 'number') {
    return Math.max(2, Math.min(8, Math.round(density)));
  }
  const cores =
    typeof navigator !== 'undefined' ? navigator.hardwareConcurrency || 4 : 4;
  const lowPerfDevice = isMobile || cores <= 4;

  if (density === 'low') return lowPerfDevice ? 4 : 3;
  if (density === 'high') return 2;
  return lowPerfDevice ? 3 : fontSize > 56 ? 3 : 2;
}

export const ParticleTextReveal = forwardRef<
  ParticleTextRevealHandle,
  ParticleTextRevealProps
>(function ParticleTextReveal(
  {
    text,
    as = 'h2',
    className = '',
    fontFamily,
    fontSize,
    particleColor = '#F3F5F8',
    glowColor = '#22D3EE',
    accentColor = '#22D3EE',
    accentLineIndex,
    forcedLines,
    density = 'medium',
    duration = 2.0,
    maskSrc,
    theme = 'dark',
    autoPlay = true,
    triggerOnScroll = false,
    interactive = false,
    isMobile = false,
    reducedMotion = false,
    onStatsChange,
  },
  ref
) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const domRef = useRef<HTMLHeadingElement>(null);
  const sweepRef = useRef<HTMLSpanElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const poolRef = useRef<PooledParticle[]>([]);
  const spritesRef = useRef<HTMLCanvasElement[]>([]);
  const stateRef = useRef({
    appear: 0,
    converge: 0,
    domOpacity: reducedMotion ? 1 : 0,
    glow: 0,
    sweep: -0.35,
  });
  const hoverRafRef = useRef<number>(0);
  const destroyedRef = useRef(false);

  const [hasEntered, setHasEntered] = useState(!triggerOnScroll);
  const [resizeTick, setResizeTick] = useState(0);

  const forcedLinesKey = forcedLines?.join('\n') ?? '';

  const applyVisualStyles = useCallback(
    (domOp: number, glowVal: number, sweepVal: number) => {
      if (domRef.current) {
        domRef.current.style.opacity = String(domOp);
        domRef.current.style.textShadow =
          glowVal > 0.05
            ? `0 0 ${Math.round(glowVal * 22)}px ${glowColor}88`
            : 'none';
      }
      if (sweepRef.current) {
        const visible = !reducedMotion && sweepVal > -0.3 && sweepVal < 1.3 && glowVal > 0.1;
        sweepRef.current.style.opacity = visible ? '0.65' : '0';
        sweepRef.current.style.transform = `translateX(${sweepVal * 100}%) skewX(-18deg)`;
      }
    },
    [glowColor, reducedMotion]
  );

  const teardown = useCallback(() => {
    tlRef.current?.kill();
    tlRef.current = null;
    if (hoverRafRef.current) {
      window.cancelAnimationFrame(hoverRafRef.current);
      hoverRafRef.current = 0;
    }
    for (const p of poolRef.current) p.active = false;
    spritesRef.current = [];
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
    }
  }, []);

  useImperativeHandle(
    ref,
    () => ({
      play: () => {
        if (reducedMotion || destroyedRef.current) return;
        tlRef.current?.play();
      },
      replay: () => {
        if (reducedMotion || destroyedRef.current) return;
        tlRef.current?.restart();
      },
      reverse: () => {
        if (reducedMotion || destroyedRef.current) return;
        tlRef.current?.reverse();
      },
      stop: () => {
        tlRef.current?.pause();
      },
      destroy: () => {
        destroyedRef.current = true;
        teardown();
        applyVisualStyles(1, 0, -0.35);
      },
    }),
    [reducedMotion, teardown, applyVisualStyles]
  );

  // Scroll trigger observer
  useEffect(() => {
    if (!triggerOnScroll || reducedMotion) {
      setHasEntered(true);
      return;
    }
    const el = wrapRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -12% 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [triggerOnScroll, reducedMotion]);

  // Responsive ResizeObserver
  useEffect(() => {
    const el = wrapRef.current;
    if (!el || reducedMotion) return;
    let timer = 0;
    let prevW = el.clientWidth;

    const ro = new ResizeObserver(() => {
      if (Math.abs(el.clientWidth - prevW) < 10) return;
      prevW = el.clientWidth;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setResizeTick((t) => t + 1), 160);
    });
    ro.observe(el);
    return () => {
      window.clearTimeout(timer);
      ro.disconnect();
    };
  }, [reducedMotion]);

  useEffect(() => {
    destroyedRef.current = false;

    if (reducedMotion) {
      teardown();
      applyVisualStyles(1, 0, -0.35);
      onStatsChange?.({ particleCount: 0, step: 0 });
      return;
    }

    if (!hasEntered) {
      applyVisualStyles(0, 0, -0.35);
      return;
    }

    const wrap = wrapRef.current;
    const heading = domRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !heading || !canvas) return;

    let cancelled = false;
    let pointerActive = false;
    let pointerX = -9999;
    let pointerY = -9999;
    let canvasW = 0;
    let canvasH = 0;
    let dpr = 1;

    const renderFrame = (ctx: CanvasRenderingContext2D) => {
      if (cancelled || destroyedRef.current) return;
      const { appear, converge } = stateRef.current;
      const pool = poolRef.current;
      const sprites = spritesRef.current;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, canvasW, canvasH);

      const canvasAlpha = appear * (1 - stateRef.current.domOpacity);
      if (canvasAlpha <= 0.01 && !pointerActive) return;

      ctx.save();
      ctx.globalCompositeOperation =
        theme === 'light' ? 'source-over' : 'lighter';

      for (let i = 0; i < pool.length; i++) {
        const p = pool[i];
        if (!p.active) continue;

        const span = 1 - p.delayNorm;
        const localT =
          span > 0.01
            ? Math.max(0, Math.min(1, (converge - p.delayNorm) / span))
            : converge;

        // Single clean easeOutCubic (no double easing against GSAP)
        const ease = 1 - Math.pow(1 - localT, 3);

        const inv = 1 - ease;
        let px =
          inv * inv * p.sx + 2 * inv * ease * p.cx + ease * ease * p.tx;
        let py =
          inv * inv * p.sy + 2 * inv * ease * p.cy + ease * ease * p.ty;

        if (ease > 0.01 && ease < 0.99) {
          const turbDecay = Math.sin(ease * Math.PI) * p.turbAmp;
          px += Math.sin(ease * p.turbFreq + p.turbPhase) * turbDecay;
          py += Math.cos(ease * p.turbFreq * 0.8 + p.turbPhase) * turbDecay * 0.7;
        }

        if (pointerActive) {
          const dx = px - pointerX;
          const dy = py - pointerY;
          const distSq = dx * dx + dy * dy;
          const repelR = 68;
          if (distSq < repelR * repelR && distSq > 0.5) {
            const dist = Math.sqrt(distSq);
            const push = ((repelR - dist) / repelR) * 18;
            px += (dx / dist) * push;
            py += (dy / dist) * push;
          }
        }

        const sprite = sprites[p.variant];
        if (!sprite) continue;
        const drawSize = p.size * (0.55 + appear * 0.45);
        ctx.globalAlpha = pointerActive ? 0.95 : canvasAlpha;
        ctx.drawImage(
          sprite,
          px - drawSize * 2,
          py - drawSize * 2,
          drawSize * 4,
          drawSize * 4
        );
      }

      ctx.restore();
    };

    const buildAndAnimate = async () => {
      if (document.fonts?.ready) {
        await document.fonts.ready;
      }
      if (cancelled || destroyedRef.current) return;

      const width = Math.ceil(heading.offsetWidth);
      const height = Math.ceil(heading.offsetHeight);
      if (width < 12 || height < 12) {
        applyVisualStyles(1, 0, -0.35);
        return;
      }

      const pad = isMobile ? 36 : 64;
      const offPad = 28;
      canvasW = width + pad * 2;
      canvasH = height + pad * 2;

      dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
      canvas.width = Math.floor(canvasW * dpr);
      canvas.height = Math.floor(canvasH * dpr);
      canvas.style.width = `${canvasW}px`;
      canvas.style.height = `${canvasH}px`;
      canvas.style.left = `${heading.offsetLeft - pad}px`;
      canvas.style.top = `${heading.offsetTop - pad}px`;

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        applyVisualStyles(1, 0, -0.35);
        return;
      }

      // Offscreen mask canvas padded on all 4 sides to preserve negative half-leading & overhangs
      const offW = width + offPad * 2;
      const offH = height + offPad * 2;
      const offscreen = document.createElement('canvas');
      offscreen.width = offW;
      offscreen.height = offH;
      const offCtx = offscreen.getContext('2d');
      if (!offCtx) {
        applyVisualStyles(1, 0, -0.35);
        return;
      }

      const computed = window.getComputedStyle(heading);
      const resolvedFontSize = fontSize ?? (parseFloat(computed.fontSize) || 40);
      const resolvedFontFamily = fontFamily ?? computed.fontFamily;

      if (maskSrc) {
        try {
          const img = await new Promise<HTMLImageElement>((resolve, reject) => {
            const image = new Image();
            image.crossOrigin = 'anonymous';
            image.onload = () => resolve(image);
            image.onerror = reject;
            image.src = maskSrc;
          });
          if (cancelled) return;
          const scale = Math.min(width / img.width, height / img.height);
          const dw = img.width * scale;
          const dh = img.height * scale;
          offCtx.drawImage(
            img,
            offPad + (width - dw) / 2,
            offPad + (height - dh) / 2,
            dw,
            dh
          );
        } catch {
          offCtx.font = `${computed.fontWeight} ${resolvedFontSize}px ${resolvedFontFamily}`;
          offCtx.textBaseline = 'top';
          offCtx.fillStyle = '#FFFFFF';
          offCtx.fillText(text, offPad, offPad, width);
        }
      } else {
        offCtx.font = `${computed.fontWeight} ${resolvedFontSize}px ${resolvedFontFamily}`;
        offCtx.textBaseline = 'alphabetic';
        offCtx.textAlign = 'left';

        if ('letterSpacing' in offCtx && computed.letterSpacing !== 'normal') {
          (offCtx as unknown as { letterSpacing: string }).letterSpacing =
            computed.letterSpacing;
        }

        const renderedLines = getRenderedDomLines(
          heading,
          forcedLinesKey,
          accentLineIndex
        );

        renderedLines.forEach((line) => {
          offCtx.fillStyle = line.isAccent ? accentColor : particleColor;
          const metrics = offCtx.measureText(line.text);
          const ascent = metrics.fontBoundingBoxAscent ?? resolvedFontSize * 0.8;
          const descent =
            metrics.fontBoundingBoxDescent ?? resolvedFontSize * 0.2;
          const metricsHeight = ascent + descent;
          const baselineY =
            line.top + (line.height - metricsHeight) / 2 + ascent;

          const availableW = Math.max(20, width - line.x);
          if (metrics.width > availableW) {
            offCtx.fillText(
              line.text,
              offPad + line.x,
              offPad + baselineY,
              availableW
            );
          } else {
            offCtx.fillText(line.text, offPad + line.x, offPad + baselineY);
          }
        });
      }

      const imgData = offCtx.getImageData(0, 0, offW, offH).data;
      const step = resolveStep(density, resolvedFontSize, isMobile);

      const isLight = theme === 'light';
      spritesRef.current = [
        createGlowSprite(particleColor, isMobile ? 2.6 : 3.0, isLight),
        createGlowSprite(glowColor, isMobile ? 2.8 : 3.2, isLight),
        createGlowSprite(accentColor, isMobile ? 2.8 : 3.2, isLight),
      ];

      const pool = poolRef.current;
      let count = 0;
      const spread = isMobile ? 54 : 96;

      for (let y = 0; y < offH; y += step) {
        for (let x = 0; x < offW; x += step) {
          const i = (y * offW + x) * 4;
          if (imgData[i + 3] > 64) {
            const tx = x - offPad + pad;
            const ty = y - offPad + pad;
            const angle = Math.random() * Math.PI * 2;
            const dist = (0.3 + Math.random() * 0.95) * spread;
            const sx = tx + Math.cos(angle) * dist;
            const sy = ty + Math.sin(angle) * dist * 0.65;

            const midX = (sx + tx) * 0.5;
            const midY = (sy + ty) * 0.5;
            const curveSign = Math.random() > 0.5 ? 1 : -1;
            const curveAmp = (16 + Math.random() * 38) * curveSign;

            const isAccent = isLight
              ? imgData[i + 2] > 170 && imgData[i] < 60
              : imgData[i + 2] > 200 && imgData[i] < 110;

            const target = pool[count] ?? ({} as PooledParticle);
            target.active = true;
            target.tx = tx;
            target.ty = ty;
            target.sx = sx;
            target.sy = sy;
            target.cx = midX - (ty - sy) * 0.28 + curveAmp;
            target.cy = midY + (tx - sx) * 0.28 + curveAmp * 0.5;
            target.delayNorm = Math.random() * 0.34;
            target.turbFreq = 5 + Math.random() * 6;
            target.turbAmp = isMobile ? 4 : 7;
            target.turbPhase = Math.random() * Math.PI * 2;
            target.size = isMobile
              ? 1.55
              : resolvedFontSize > 48
              ? 1.75
              : 1.4;
            target.variant = isAccent ? 2 : Math.random() > 0.65 ? 1 : 0;

            pool[count] = target;
            count += 1;
          }
        }
      }

      for (let k = count; k < pool.length; k++) {
        pool[k].active = false;
      }

      onStatsChange?.({ particleCount: count, step });

      tlRef.current?.kill();
      const s = stateRef.current;
      s.appear = 0;
      s.converge = 0;
      s.domOpacity = 0;
      s.glow = 0;
      s.sweep = -0.35;
      applyVisualStyles(0, 0, -0.35);

      const scale = Math.max(0.4, duration / 2.0);

      const tl = gsap.timeline({
        paused: !autoPlay,
        onUpdate: () => {
          renderFrame(ctx);
          applyVisualStyles(s.domOpacity, s.glow, s.sweep);
        },
      });

      tl.to(s, {
        appear: 1,
        duration: 0.2 * scale,
        ease: 'power2.out',
      })
        .to(
          s,
          {
            converge: 1,
            duration: 1.2 * scale,
            ease: 'none',
          },
          0.2 * scale
        )
        .to(
          s,
          {
            domOpacity: 1,
            duration: 0.35 * scale,
            ease: 'power2.inOut',
          },
          1.3 * scale
        )
        .to(
          s,
          {
            glow: 1,
            sweep: 1.35,
            duration: 0.3 * scale,
            ease: 'power2.out',
          },
          1.65 * scale
        )
        .to(
          s,
          {
            glow: 0.25,
            duration: 0.25 * scale,
            ease: 'power2.out',
          },
          1.95 * scale
        );

      tlRef.current = tl;

      const onPointerMove = (e: PointerEvent) => {
        if (!interactive || isMobile || e.pointerType !== 'mouse') return;
        const rect = canvas.getBoundingClientRect();
        pointerX = e.clientX - rect.left;
        pointerY = e.clientY - rect.top;
        pointerActive = true;
        applyVisualStyles(0.18, s.glow, s.sweep);
        if (!hoverRafRef.current) {
          const tick = () => {
            renderFrame(ctx);
            if (pointerActive && !cancelled) {
              hoverRafRef.current = window.requestAnimationFrame(tick);
            } else {
              hoverRafRef.current = 0;
            }
          };
          hoverRafRef.current = window.requestAnimationFrame(tick);
        }
      };

      const onPointerLeave = () => {
        pointerActive = false;
        pointerX = -9999;
        pointerY = -9999;
        if (hoverRafRef.current) {
          window.cancelAnimationFrame(hoverRafRef.current);
          hoverRafRef.current = 0;
        }
        renderFrame(ctx);
        applyVisualStyles(s.domOpacity, s.glow, s.sweep);
      };

      if (interactive) {
        wrap.addEventListener('pointermove', onPointerMove, { passive: true });
        wrap.addEventListener('pointerleave', onPointerLeave);
      }

      return () => {
        wrap.removeEventListener('pointermove', onPointerMove);
        wrap.removeEventListener('pointerleave', onPointerLeave);
      };
    };

    let detachPointer: (() => void) | undefined;
    buildAndAnimate().then((cleanup) => {
      detachPointer = cleanup;
    });

    return () => {
      cancelled = true;
      detachPointer?.();
      teardown();
    };
  }, [
    text,
    fontFamily,
    fontSize,
    particleColor,
    glowColor,
    accentColor,
    accentLineIndex,
    forcedLinesKey,
    density,
    duration,
    maskSrc,
    theme,
    autoPlay,
    hasEntered,
    interactive,
    isMobile,
    reducedMotion,
    resizeTick,
    onStatsChange,
    teardown,
    applyVisualStyles,
  ]);

  const Tag = as;
  const customStyle: React.CSSProperties = {
    ...(fontFamily ? { fontFamily } : {}),
    ...(fontSize ? { fontSize: `${fontSize}px` } : {}),
  };

  return (
    <div ref={wrapRef} className="particle-text-wrap">
      <Tag
        ref={domRef}
        className={`${className} particle-reveal-dom ${
          reducedMotion ? 'particle-reveal-dom--static' : ''
        }`}
        style={customStyle}
        aria-label={text}
      >
        {forcedLines && forcedLines.length > 0 ? (
          forcedLines.map((line, idx) => (
            <span
              key={`${line}-${idx}`}
              style={{
                display: 'block',
                color: idx === accentLineIndex ? accentColor : undefined,
              }}
            >
              {line}
            </span>
          ))
        ) : (
          text
        )}
      </Tag>

      {/* Clipped sweep overlay so light sweep stays bounded to text area */}
      {!reducedMotion && (
        <span className="particle-sweep-clip" aria-hidden="true">
          <span
            ref={sweepRef}
            className="particle-light-sweep"
            style={{ opacity: 0, transform: 'translateX(-35%) skewX(-18deg)' }}
          />
        </span>
      )}

      {!reducedMotion && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="particle-text-canvas"
        />
      )}
    </div>
  );
});
