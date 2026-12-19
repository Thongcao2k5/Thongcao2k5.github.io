import { useEffect, useMemo, useState } from 'react';

export interface MotionEnvironment {
  isMobileViewport: boolean;
  isTouchDevice: boolean;
  effectiveReducedMotion: boolean;
  useWebGL: boolean;
  useLenis: boolean;
  particleBudget: number;
}

function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

export function useMotionEnvironment(): MotionEnvironment {
  const [isMobileViewport, setIsMobileViewport] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 768 : false
  );
  const [isTouchDevice, setIsTouchDevice] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(pointer: coarse)').matches
      : false
  );
  const [effectiveReducedMotion, setEffectiveReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  const webglSupported = useMemo(() => detectWebGLSupport(), []);

  useEffect(() => {
    const mobileMq = window.matchMedia('(max-width: 768px)');
    const touchMq = window.matchMedia('(pointer: coarse)');
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');

    const sync = () => {
      setIsMobileViewport(mobileMq.matches);
      setIsTouchDevice(touchMq.matches);
      setEffectiveReducedMotion(motionMq.matches);
    };

    sync();
    mobileMq.addEventListener('change', sync);
    touchMq.addEventListener('change', sync);
    motionMq.addEventListener('change', sync);

    return () => {
      mobileMq.removeEventListener('change', sync);
      touchMq.removeEventListener('change', sync);
      motionMq.removeEventListener('change', sync);
    };
  }, []);

  const useWebGL = webglSupported && !effectiveReducedMotion;
  const useLenis = !isMobileViewport && !isTouchDevice && !effectiveReducedMotion;
  const particleBudget = !useWebGL ? 0 : isMobileViewport ? 40 : 120;

  return {
    isMobileViewport,
    isTouchDevice,
    effectiveReducedMotion,
    useWebGL,
    useLenis,
    particleBudget,
  };
}
