import { useRef, useState, type ReactNode } from 'react';
import { motion } from 'motion/react';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  onExternalNavigate?: (url: string) => void;
  isTouch: boolean;
  reducedMotion: boolean;
  target?: string;
  rel?: string;
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  className = 'cta-primary',
  href,
  onClick,
  onExternalNavigate,
  isTouch,
  reducedMotion,
  target,
  rel,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const enableMagnetic = !isTouch && !reducedMotion;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!enableMagnetic || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: dx * 0.16, y: dy * 0.2 });
  };

  const resetOffset = () => {
    if (offset.x !== 0 || offset.y !== 0) {
      setOffset({ x: 0, y: 0 });
    }
  };

  const motionProps = {
    animate: enableMagnetic ? { x: offset.x, y: offset.y } : { x: 0, y: 0 },
    whileTap: reducedMotion ? undefined : { scale: 0.96 },
    transition: { type: 'spring' as const, stiffness: 320, damping: 22 },
  };

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetOffset}
      style={{ display: 'inline-block' }}
    >
      {href ? (
        <motion.a
          href={href}
          target={target}
          rel={rel}
          aria-label={ariaLabel}
          className={className}
          onClick={(e) => {
            if (onExternalNavigate) {
              e.preventDefault();
              onExternalNavigate(href);
            } else {
              onClick?.();
            }
          }}
          {...motionProps}
        >
          {children}
        </motion.a>
      ) : (
        <motion.button
          type="button"
          onClick={onClick}
          aria-label={ariaLabel}
          className={className}
          {...motionProps}
        >
          {children}
        </motion.button>
      )}
    </div>
  );
}
