import { useEffect, useRef, useState } from 'react';

interface OrbitalCoreVisualProps {
  useWebGL: boolean;
  isMobile: boolean;
  isTouch: boolean;
  reducedMotion: boolean;
  particleBudget: number;
  theme: 'dark' | 'light';
}

function SvgOrbitalFallback({
  reducedMotion,
  theme,
}: {
  reducedMotion: boolean;
  theme: 'dark' | 'light';
}) {
  const isLight = theme === 'light';
  const cyan = isLight ? '#0284C7' : '#22D3EE';
  const emerald = isLight ? '#059669' : '#34D399';
  const centerDot = isLight ? '#0F172A' : '#F3F5F8';
  const ringOpacity = isLight ? '0.45' : '0.35';

  return (
    <svg
      viewBox="0 0 360 360"
      role="img"
      aria-label="Abstract orbital system visual fallback"
      style={{ width: '78%', height: '78%' }}
    >
      <defs>
        <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={cyan} stopOpacity="0.32" />
          <stop offset="60%" stopColor={emerald} stopOpacity="0.1" />
          <stop offset="100%" stopColor={cyan} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="180" cy="180" r="145" fill="url(#coreGlow)" />
      <g
        stroke={cyan}
        strokeOpacity={ringOpacity}
        strokeWidth="1.2"
        fill="none"
        strokeDasharray="6 6"
      >
        <circle cx="180" cy="180" r="128">
          {!reducedMotion && (
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="0 180 180"
              to="360 180 180"
              dur="28s"
              repeatCount="indefinite"
            />
          )}
        </circle>
        <ellipse cx="180" cy="180" rx="105" ry="44" transform="rotate(-24 180 180)" />
        <ellipse
          cx="180"
          cy="180"
          rx="105"
          ry="44"
          stroke={emerald}
          transform="rotate(34 180 180)"
        />
      </g>
      <polygon
        points="180,92 256,136 256,224 180,268 104,224 104,136"
        fill={isLight ? 'rgba(2, 132, 199, 0.08)' : 'rgba(34, 211, 238, 0.08)'}
        stroke={cyan}
        strokeWidth="1.6"
      />
      <polygon
        points="180,122 230,180 180,238 130,180"
        fill={isLight ? 'rgba(5, 150, 105, 0.12)' : 'rgba(52, 211, 153, 0.14)'}
        stroke={emerald}
        strokeWidth="1.4"
      />
      <circle cx="180" cy="180" r="7" fill={centerDot} />
    </svg>
  );
}

export function OrbitalCoreVisual({
  useWebGL,
  isMobile,
  isTouch,
  reducedMotion,
  particleBudget,
  theme,
}: OrbitalCoreVisualProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        setInView(entries[0]?.isIntersecting ?? true);
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const container = stageRef.current;
    if (!container || !useWebGL || webglFailed) return;

    let cancelled = false;
    let cleanupFn: (() => void) | undefined;

    import('three')
      .then((THREE) => {
        if (cancelled || !container) return;

        let renderer: InstanceType<typeof THREE.WebGLRenderer> | null = null;
        let rafId = 0;

        try {
          const width = container.clientWidth || 380;
          const height = container.clientHeight || 380;

          const scene = new THREE.Scene();
          const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
          camera.position.z = 5.1;

          renderer = new THREE.WebGLRenderer({
            antialias: !isMobile,
            alpha: true,
            powerPreference: isMobile ? 'low-power' : 'high-performance',
          });
          renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1 : 1.5));
          renderer.setSize(width, height);
          container.appendChild(renderer.domElement);

          const group = new THREE.Group();
          scene.add(group);

          const isLight = theme === 'light';
          const outerGeo = new THREE.IcosahedronGeometry(1.38, 1);
          const outerMat = new THREE.MeshBasicMaterial({
            color: isLight ? 0x0369a1 : 0x22d3ee,
            wireframe: true,
            transparent: true,
            opacity: isLight ? 0.72 : 0.42,
          });
          const outerMesh = new THREE.Mesh(outerGeo, outerMat);
          group.add(outerMesh);

          const innerGeo = new THREE.OctahedronGeometry(0.68, 0);
          const innerMat = new THREE.MeshBasicMaterial({
            color: isLight ? 0x047857 : 0x34d399,
            wireframe: true,
            transparent: true,
            opacity: isLight ? 0.85 : 0.72,
          });
          const innerMesh = new THREE.Mesh(innerGeo, innerMat);
          group.add(innerMesh);

          const ringGeo = new THREE.TorusGeometry(1.86, 0.012, 8, 72);
          const ringMat = new THREE.MeshBasicMaterial({
            color: isLight ? 0x6d28d9 : 0xa78bfa,
            transparent: true,
            opacity: isLight ? 0.62 : 0.45,
          });
          const ringMesh = new THREE.Mesh(ringGeo, ringMat);
          ringMesh.rotation.x = Math.PI * 0.36;
          ringMesh.rotation.y = Math.PI * 0.12;
          group.add(ringMesh);

          const count = Math.max(12, particleBudget);
          const positions = new Float32Array(count * 3);
          for (let i = 0; i < count; i++) {
            const angle = (i / count) * Math.PI * 2;
            const radius = 1.9 + ((i * 7) % 10) * 0.08;
            positions[i * 3] = Math.cos(angle) * radius;
            positions[i * 3 + 1] = Math.sin(angle * 2) * 0.45;
            positions[i * 3 + 2] = Math.sin(angle) * radius;
          }
          const particlesGeo = new THREE.BufferGeometry();
          particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
          const particlesMat = new THREE.PointsMaterial({
            color: isLight ? 0x0b1220 : 0xf3f5f8,
            size: isMobile ? 0.048 : 0.04,
            transparent: true,
            opacity: isLight ? 0.85 : 0.75,
          });
          const particles = new THREE.Points(particlesGeo, particlesMat);
          group.add(particles);

          let targetX = 0;
          let targetY = 0;

          const handlePointerMove = (e: PointerEvent) => {
            if (isTouch || e.pointerType !== 'mouse') return;
            const rect = container.getBoundingClientRect();
            const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
            const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
            targetX = nx * 0.45;
            targetY = -ny * 0.35;
          };

          if (!isTouch) {
            window.addEventListener('pointermove', handlePointerMove, { passive: true });
          }

          const handleResize = () => {
            if (!container || !renderer) return;
            const w = container.clientWidth || 380;
            const h = container.clientHeight || 380;
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
            renderer.setSize(w, h);
          };
          window.addEventListener('resize', handleResize);

          let lastTick = performance.now();
          const renderLoop = (now: number) => {
            rafId = window.requestAnimationFrame(renderLoop);
            if (!inView) return;

            const dt = Math.min(0.05, (now - lastTick) / 1000);
            lastTick = now;

            const baseSpeed = isMobile ? 0.25 : 0.36;
            outerMesh.rotation.y += dt * baseSpeed;
            outerMesh.rotation.x += dt * (baseSpeed * 0.5);
            innerMesh.rotation.y -= dt * (baseSpeed * 1.4);
            ringMesh.rotation.z += dt * 0.22;
            particles.rotation.y += dt * 0.14;

            group.rotation.y += (targetX - group.rotation.y) * 0.06;
            group.rotation.x += (targetY - group.rotation.x) * 0.06;

            renderer?.render(scene, camera);
          };

          rafId = window.requestAnimationFrame(renderLoop);

          cleanupFn = () => {
            window.cancelAnimationFrame(rafId);
            window.removeEventListener('pointermove', handlePointerMove);
            window.removeEventListener('resize', handleResize);
            outerGeo.dispose();
            outerMat.dispose();
            innerGeo.dispose();
            innerMat.dispose();
            ringGeo.dispose();
            ringMat.dispose();
            particlesGeo.dispose();
            particlesMat.dispose();
            renderer?.dispose();
            if (renderer?.domElement.parentNode === container) {
              container.removeChild(renderer.domElement);
            }
          };
        } catch {
          setWebglFailed(true);
          renderer?.dispose();
        }
      })
      .catch(() => {
        if (!cancelled) setWebglFailed(true);
      });

    return () => {
      cancelled = true;
      cleanupFn?.();
    };
  }, [useWebGL, webglFailed, isMobile, isTouch, particleBudget, inView, theme]);

  const showFallback = !useWebGL || webglFailed;

  return (
    <div className="visual-stage" ref={stageRef}>
      {showFallback && (
        <SvgOrbitalFallback reducedMotion={reducedMotion} theme={theme} />
      )}
    </div>
  );
}
