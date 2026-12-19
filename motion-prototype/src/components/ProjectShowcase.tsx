import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Layers,
  Maximize2,
  PlayCircle,
  X,
} from 'lucide-react';
import { UI_COPY, type Locale, type ProjectItem } from '../data/profileData';

interface ProjectShowcaseProps {
  projects: ProjectItem[];
  locale: Locale;
  theme: 'dark' | 'light';
  isMobile: boolean;
  isTouch: boolean;
  reducedMotion: boolean;
  onDrawerOpenChange?: (open: boolean) => void;
  onOpenExternal?: (url: string, label?: string) => void;
}

const LIGHT_ACCENT_MAP: Record<string, string> = {
  '#22D3EE': '#0369A1',
  '#34D399': '#047857',
  '#A78BFA': '#6D28D9',
};

function resolveAccent(hex: string, theme: 'dark' | 'light'): string {
  return theme === 'light' ? LIGHT_ACCENT_MAP[hex] ?? '#0284C7' : hex;
}

interface TiltState {
  rx: number;
  ry: number;
  mx: number;
  my: number;
}

function ProjectCard({
  project,
  locale,
  theme,
  isTouch,
  reducedMotion,
  onSelect,
}: {
  project: ProjectItem;
  locale: Locale;
  theme: 'dark' | 'light';
  isTouch: boolean;
  reducedMotion: boolean;
  onSelect: (project: ProjectItem) => void;
}) {
  const [tilt, setTilt] = useState<TiltState>({ rx: 0, ry: 0, mx: 50, my: 50 });
  const enableTilt = !isTouch && !reducedMotion;
  const accent = resolveAccent(project.accent, theme);

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!enableTilt) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 9,
      ry: (px - 0.5) * 9,
      mx: px * 100,
      my: py * 100,
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0, mx: 50, my: 50 });

  return (
    <div className="project-card-slot reveal-card">
      <motion.button
        type="button"
        className="project-card"
        onClick={() => onSelect(project)}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetTilt}
        animate={
          enableTilt
            ? { rotateX: tilt.rx, rotateY: tilt.ry }
            : { rotateX: 0, rotateY: 0 }
        }
        whileTap={reducedMotion ? undefined : { scale: 0.985 }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      >
        <span className="tech-scanline" aria-hidden="true" />
        <div
          className="project-card__spotlight"
          style={{
            background: `radial-gradient(280px circle at ${tilt.mx}% ${tilt.my}%, ${accent}22, transparent 70%)`,
          }}
        />

        <div className="project-card__top tech-stagger">
          <span>
            [{project.index}] // {project.year}
          </span>
          <span className="project-card__badge">{project.role[locale]}</span>
        </div>

        <div className="project-card__media tech-stagger">
          <img
            src={project.previewImage}
            alt={`${project.title} preview`}
            loading="lazy"
            decoding="async"
            className="project-card__img"
          />
        </div>

        <div className="project-card__body">
          <h3 className="project-card__title tech-stagger">{project.title}</h3>
          <p
            className="project-card__subtitle tech-stagger"
            style={{ color: accent }}
          >
            {project.subtitle[locale]}
          </p>
          <p className="project-card__summary tech-stagger">
            {project.summary[locale]}
          </p>
        </div>

        <div className="project-card__footer tech-stagger">
          <div className="stack-list">
            {project.stack.slice(0, 4).map((tech) => (
              <span key={tech} className="stack-pill">
                {tech}
              </span>
            ))}
          </div>
          <div className="card-cta-row">
            <span>{UI_COPY.worksSection.inspectCta[locale]}</span>
            <ArrowUpRight size={15} />
          </div>
        </div>
      </motion.button>
    </div>
  );
}

export function ProjectShowcase({
  projects,
  locale,
  theme,
  isMobile,
  isTouch,
  reducedMotion,
  onDrawerOpenChange,
  onOpenExternal,
}: ProjectShowcaseProps) {
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeSlide, setActiveSlide] = useState(1);
  const trackRef = useRef<HTMLDivElement>(null);

  const galleryImages = useMemo(() => {
    if (!selected) return [];
    const imgs = [
      { src: selected.previewImage, alt: `${selected.title} interface` },
    ];
    selected.extraImages?.forEach((src, i) => {
      imgs.push({
        src,
        alt: `${selected.title} view ${i + 2}`,
      });
    });
    return imgs;
  }, [selected]);

  useEffect(() => {
    setLightboxIndex(null);
  }, [selected]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxIndex !== null) {
          setLightboxIndex(null);
        } else {
          setSelected(null);
        }
        return;
      }
      if (lightboxIndex !== null && galleryImages.length > 1) {
        if (e.key === 'ArrowRight') {
          setLightboxIndex((i) =>
            i === null ? 0 : (i + 1) % galleryImages.length
          );
        } else if (e.key === 'ArrowLeft') {
          setLightboxIndex((i) =>
            i === null
              ? 0
              : (i - 1 + galleryImages.length) % galleryImages.length
          );
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, galleryImages.length]);

  // Notify parent when Drawer opens/closes (parent manages global scroll lock)
  useEffect(() => {
    onDrawerOpenChange?.(Boolean(selected));
  }, [selected, onDrawerOpenChange]);

  const handleTrackScroll = () => {
    const el = trackRef.current;
    if (!el || !isMobile) return;
    const cardWidth = el.clientWidth * 0.84;
    const index = Math.min(
      projects.length,
      Math.max(1, Math.round(el.scrollLeft / cardWidth) + 1)
    );
    setActiveSlide(index);
  };

  return (
    <>
      <div className="mobile-swipe-hint">
        <span>
          {activeSlide} / {projects.length} &nbsp; {UI_COPY.worksSection.swipeLabel[locale]}
        </span>
        <span>{UI_COPY.worksSection.swipeHint[locale]}</span>
      </div>

      <div ref={trackRef} onScroll={handleTrackScroll} className="works-grid">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            locale={locale}
            theme={theme}
            isTouch={isTouch}
            reducedMotion={reducedMotion}
            onSelect={setSelected}
          />
        ))}
      </div>

      {/* Effect 04: Section / Case Study Drawer Transition rendered via Portal */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selected && (
              <motion.div
                className="drawer-backdrop"
                data-lenis-prevent
                role="dialog"
                aria-modal="true"
                aria-label={`${selected.title} case study preview`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reducedMotion ? 0.01 : 0.2 }}
                onClick={() => setSelected(null)}
              >
                <motion.div
                  className="drawer-panel"
                  data-lenis-prevent
                  onClick={(e) => e.stopPropagation()}
                  initial={
                    reducedMotion
                      ? { opacity: 1 }
                      : isMobile
                      ? { y: '100%' }
                      : { clipPath: 'inset(0 0 0 100%)', x: 32 }
                  }
                  animate={
                    reducedMotion
                      ? { opacity: 1 }
                      : isMobile
                      ? { y: 0 }
                      : { clipPath: 'inset(0 0 0 0%)', x: 0 }
                  }
                  exit={
                    reducedMotion
                      ? { opacity: 0 }
                      : isMobile
                      ? { y: '100%' }
                      : { clipPath: 'inset(0 0 0 100%)', x: 24 }
                  }
                  transition={{
                    duration: reducedMotion ? 0.01 : isMobile ? 0.24 : 0.36,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <div className="drawer-header">
                    <div className="drawer-header__top">
                      <span className="mono-chip mono-chip--accent">
                        <Layers size={13} />
                        {UI_COPY.worksSection.drawerCaseLabel[locale]} [{selected.index}]
                      </span>
                      <button
                        type="button"
                        className="drawer-close"
                        onClick={() => setSelected(null)}
                        aria-label={UI_COPY.worksSection.drawerCloseAria[locale]}
                      >
                        <X size={18} />
                      </button>
                    </div>

                    <div className="drawer-header__title-wrap">
                      <h3 className="drawer-title">
                        {selected.title}
                      </h3>
                      <p
                        className="drawer-subtitle"
                        style={{ color: resolveAccent(selected.accent, theme) }}
                      >
                        {selected.role[locale]} · {selected.year}
                      </p>
                    </div>
                  </div>

                  <div className="drawer-body" data-lenis-prevent>
                    <div className="drawer-media-grid">
                    {galleryImages.map((img, idx) => (
                      <button
                        key={img.src}
                        type="button"
                        className="drawer-media-btn"
                        onClick={() => setLightboxIndex(idx)}
                        aria-label={
                          locale === 'vi'
                            ? `Phóng to ảnh ${img.alt}`
                            : `Zoom image ${img.alt}`
                        }
                      >
                        <img
                          src={img.src}
                          alt={img.alt}
                          loading="lazy"
                          decoding="async"
                          className="drawer-media-img"
                        />
                        <span className="drawer-media-zoom" aria-hidden="true">
                          <Maximize2 size={14} />
                        </span>
                      </button>
                    ))}
                  </div>

                  <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '15px' }}>
                    {selected.summary[locale]}
                  </p>

                  <div className="drawer-case-steps">
                    <div className="drawer-case-step">
                      <div className="drawer-case-step__label">
                        {UI_COPY.worksSection.drawerRoleHeading[locale]}
                      </div>
                      <p className="drawer-case-step__text">
                        {selected.teamRole[locale]}
                      </p>
                    </div>

                    <div className="drawer-case-step">
                      <div className="drawer-case-step__label">
                        {UI_COPY.worksSection.drawerProblemHeading[locale]}
                      </div>
                      <p className="drawer-case-step__text">
                        {selected.problemSolved[locale]}
                      </p>
                    </div>

                    <div className="drawer-case-step">
                      <div className="drawer-case-step__label">
                        {UI_COPY.worksSection.drawerOutcomeHeading[locale]}
                      </div>
                      <p className="drawer-case-step__text">
                        {selected.outcome[locale]}
                      </p>
                    </div>
                  </div>

                  <div className="drawer-metrics">
                    {selected.metrics.map((m) => (
                      <div key={m.label.en} className="drawer-metric-box">
                        <div
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '11px',
                            color: 'var(--text-muted)',
                          }}
                        >
                          {m.label[locale]}
                        </div>
                        <div
                          style={{
                            fontFamily: 'var(--font-display)',
                            fontWeight: 600,
                            fontSize: '16px',
                            marginTop: '4px',
                          }}
                        >
                          {m.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div>
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '11px',
                        color: 'var(--text-muted)',
                        marginBottom: '8px',
                      }}
                    >
                      {UI_COPY.worksSection.drawerTechHeading[locale]}
                    </div>
                    <div className="stack-list">
                      {selected.stack.map((tech) => (
                        <span key={tech} className="stack-pill">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: 'auto' }}>
                    <a
                      href={selected.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="cta-primary"
                      onClick={(e) => {
                        if (onOpenExternal) {
                          e.preventDefault();
                          onOpenExternal(selected.repoUrl, `${selected.title} · GitHub`);
                        }
                      }}
                    >
                      <span>{UI_COPY.worksSection.drawerRepoBtn[locale]}</span>
                      <ExternalLink size={15} />
                    </a>
                    {selected.demoUrl ? (
                      <a
                        href={selected.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="cta-secondary"
                        onClick={(e) => {
                          if (onOpenExternal && selected.demoUrl) {
                            e.preventDefault();
                            onOpenExternal(selected.demoUrl, `${selected.title} · Live Demo`);
                          }
                        }}
                      >
                        <span>{UI_COPY.worksSection.drawerDemoBtn[locale]}</span>
                        <ArrowUpRight size={15} />
                      </a>
                    ) : (
                      <span className="cta-soon">
                        <ArrowUpRight size={14} />
                        <span>{UI_COPY.worksSection.drawerDemoSoon[locale]}</span>
                      </span>
                    )}
                    {selected.videoUrl ? (
                      <a
                        href={selected.videoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="cta-secondary"
                        onClick={(e) => {
                          if (onOpenExternal && selected.videoUrl) {
                            e.preventDefault();
                            onOpenExternal(selected.videoUrl, `${selected.title} · Video Demo`);
                          }
                        }}
                      >
                        <PlayCircle size={15} />
                        <span>{UI_COPY.worksSection.drawerVideoBtn[locale]}</span>
                      </a>
                    ) : (
                      <span className="cta-soon">
                        <PlayCircle size={14} />
                        <span>{UI_COPY.worksSection.drawerVideoSoon[locale]}</span>
                      </span>
                    )}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}

      {/* Lightbox Image Viewer rendered via Portal above Drawer */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selected && lightboxIndex !== null && galleryImages[lightboxIndex] && (
              <motion.div
                className="lightbox-backdrop"
                data-lenis-prevent
                role="dialog"
                aria-modal="true"
                aria-label={galleryImages[lightboxIndex].alt}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reducedMotion ? 0.01 : 0.2 }}
                onClick={() => setLightboxIndex(null)}
              >
                <div
                  className="lightbox-toolbar"
                  onClick={(e) => e.stopPropagation()}
                >
                  <span className="mono-chip" style={{ color: '#f3f5f8', borderColor: 'rgba(255,255,255,0.2)', background: 'rgba(8,11,24,0.75)' }}>
                    {selected.title} · {lightboxIndex + 1} / {galleryImages.length}
                  </span>
                  <button
                    type="button"
                    className="lightbox-close"
                    onClick={() => setLightboxIndex(null)}
                    aria-label={locale === 'vi' ? 'Đóng ảnh phóng to' : 'Close zoomed image'}
                  >
                    <X size={20} />
                  </button>
                </div>

                <motion.div
                  className="lightbox-stage"
                  onClick={(e) => e.stopPropagation()}
                  initial={reducedMotion ? { opacity: 1 } : { scale: 0.94, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={reducedMotion ? { opacity: 0 } : { scale: 0.95, opacity: 0 }}
                  transition={{ duration: reducedMotion ? 0.01 : 0.22, ease: [0.22, 1, 0.36, 1] }}
                >
                  {galleryImages.length > 1 && (
                    <button
                      type="button"
                      className="lightbox-nav lightbox-nav--prev"
                      onClick={() =>
                        setLightboxIndex(
                          (lightboxIndex - 1 + galleryImages.length) %
                            galleryImages.length
                        )
                      }
                      aria-label={locale === 'vi' ? 'Ảnh trước' : 'Previous image'}
                    >
                      <ChevronLeft size={22} />
                    </button>
                  )}

                  <img
                    src={galleryImages[lightboxIndex].src}
                    alt={galleryImages[lightboxIndex].alt}
                    className="lightbox-img"
                  />

                  {galleryImages.length > 1 && (
                    <button
                      type="button"
                      className="lightbox-nav lightbox-nav--next"
                      onClick={() =>
                        setLightboxIndex((lightboxIndex + 1) % galleryImages.length)
                      }
                      aria-label={locale === 'vi' ? 'Ảnh tiếp theo' : 'Next image'}
                    >
                      <ChevronRight size={22} />
                    </button>
                  )}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
