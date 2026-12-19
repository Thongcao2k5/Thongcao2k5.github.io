import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Award,
  Check,
  ChevronDown,
  Copy,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { AnimatedHeadline } from './components/AnimatedHeadline';
import { CvPreviewModal } from './components/CvPreviewModal';
import {
  AnimatedHeaderNav,
  AnimatedLanguageSwitcher,
  LanguageWarpOverlay,
  MobileQuickNavMenu,
} from './components/HeaderMotionControls';
import {
  ExternalLinkModal,
  type PendingExternalLink,
} from './components/ExternalLinkModal';
import { MagneticButton } from './components/MagneticButton';
import { ParticleTextReveal } from './components/ParticleTextReveal';
import { ProjectShowcase } from './components/ProjectShowcase';
import {
  BackToTopButton,
  HeaderProgressRail,
  useScrollProgressController,
  type SectionId,
} from './components/ScrollProgressHub';
import { TechStackStage } from './components/TechStackStage';
import { ThemeToggle } from './components/ThemeToggle';
import {
  FEATURED_PROJECTS,
  OWNER_PROFILE,
  UI_COPY,
  type Locale,
} from './data/profileData';
import { useMotionEnvironment } from './hooks/useMotionEnvironment';

const ParticlePreviewScreen = lazy(() =>
  import('./components/ParticlePreviewScreen').then((m) => ({
    default: m.ParticlePreviewScreen,
  }))
);

function GithubMark({ size = 15 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.97 10.97 0 0 1 5.76 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.42.36.79 1.06.79 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedInMark({ size = 15 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

function isLabRouteActive(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.location.hash === '#lab' ||
    new URLSearchParams(window.location.search).get('preview') === 'lab'
  );
}

export function App() {
  const env = useMotionEnvironment();
  const [locale, setLocale] = useState<Locale>('en');
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'light';
    const saved = window.localStorage.getItem('cmt-theme-v2');
    return saved === 'dark' ? 'dark' : 'light';
  });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isCvModalOpen, setIsCvModalOpen] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [linkedinNotice, setLinkedinNotice] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>('top');
  const [langSwitchTick, setLangSwitchTick] = useState(0);
  const [isLangShifting, setIsLangShifting] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [pendingExternal, setPendingExternal] =
    useState<PendingExternalLink | null>(null);
  const [isLabMode, setIsLabMode] = useState<boolean>(() => isLabRouteActive());
  const pageRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const navLockUntilRef = useRef<number>(0);

  const handleScrollSectionChange = useCallback((section: SectionId) => {
    if (Date.now() < navLockUntilRef.current) return;
    setActiveSection(section);
  }, []);

  const scrollHub = useScrollProgressController(
    handleScrollSectionChange,
    pageRef,
    env.isMobileViewport
  );

  const handleLocaleChange = useCallback(
    (next: Locale) => {
      if (next === locale) return;
      setLocale(next);
      if (env.effectiveReducedMotion) return;
      setLangSwitchTick((t) => t + 1);
      setIsLangShifting(true);
      window.setTimeout(() => setIsLangShifting(false), 320);
    },
    [locale, env.effectiveReducedMotion]
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('cmt-theme-v2', theme);
  }, [theme]);

  useEffect(() => {
    const syncRoute = () => setIsLabMode(isLabRouteActive());
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    if (!env.isMobileViewport && isMobileNavOpen) {
      setIsMobileNavOpen(false);
    }
  }, [env.isMobileViewport, isMobileNavOpen]);

  // Lenis Smooth Scroll on Desktop non-reduced-motion only, synced to GSAP ticker
  useEffect(() => {
    if (!env.useLenis) {
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.0,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [env.useLenis]);

  // Unified background scroll lock + Lenis pause when any modal/drawer is open
  useEffect(() => {
    const overlayActive = isDrawerOpen || isCvModalOpen || Boolean(pendingExternal);
    if (overlayActive) {
      lenisRef.current?.stop();
    } else {
      lenisRef.current?.start();
    }

    if (!overlayActive) return;

    const html = document.documentElement;
    const body = document.body;
    const shell = pageRef.current;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    const prevBodyPadding = body.style.paddingRight;
    const prevShellOverflowY = shell?.style.overflowY ?? '';
    const scrollbarW = window.innerWidth - html.clientWidth;

    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    if (shell && env.isMobileViewport) {
      shell.style.overflowY = 'hidden';
    }
    if (scrollbarW > 0 && !env.isMobileViewport) {
      body.style.paddingRight = `${scrollbarW}px`;
    }

    return () => {
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      body.style.paddingRight = prevBodyPadding;
      if (shell && env.isMobileViewport) {
        shell.style.overflowY = prevShellOverflowY;
      }
    };
  }, [isDrawerOpen, isCvModalOpen, pendingExternal, env.isMobileViewport]);

  // GSAP ScrollTrigger Parallax & Section Reveal (GPU-composited only, no blur filters)
  useEffect(() => {
    const ctx = gsap.context(() => {
      const heads = gsap.utils.toArray<HTMLElement>('.scroll-head');
      const eduCards = gsap.utils.toArray<HTMLElement>('.reveal-edu');
      const panels = gsap.utils.toArray<HTMLElement>('.reveal-panel');
      const cards = gsap.utils.toArray<HTMLElement>('.reveal-card');
      const contactLinks = gsap.utils.toArray<HTMLElement>('.contact-links > *');
      const parallaxNodes = gsap.utils.toArray<HTMLElement>('[data-parallax]');

      if (env.effectiveReducedMotion) {
        gsap.set(
          [...heads, ...eduCards, ...panels, ...cards, ...contactLinks, ...parallaxNodes],
          {
            clearProps: 'all',
          }
        );
        [...eduCards, ...panels, ...cards].forEach((el) =>
          el.classList.add('is-revealed')
        );
        return;
      }

      const triggerStart = env.isMobileViewport ? 'top 96%' : 'top 88%';
      const headStart = env.isMobileViewport ? 'top 95%' : 'top 87%';
      const scrollContainer =
        env.isMobileViewport && pageRef.current ? pageRef.current : undefined;

      heads.forEach((head) => {
        const kicker = head.querySelector('.scroll-kicker');
        const title = head.querySelector('.scroll-title');
        const note = head.querySelector('.scroll-note');

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: head,
            scroller: scrollContainer,
            start: headStart,
            once: true,
          },
        });

        if (kicker) {
          tl.fromTo(
            kicker,
            { x: -16, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.38, ease: 'power3.out' }
          );
        }
        if (title) {
          tl.fromTo(
            title,
            {
              y: env.isMobileViewport ? 14 : 24,
              opacity: 0,
              clipPath: 'inset(0% 0% 100% 0%)',
            },
            {
              y: 0,
              opacity: 1,
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: env.isMobileViewport ? 0.45 : 0.6,
              ease: 'power4.out',
            },
            '-=0.2'
          );
        }
        if (note) {
          tl.fromTo(
            note,
            { y: 12, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.44, ease: 'power3.out' },
            '-=0.38'
          );
        }
      });

      const animateTechCardGroup = (
        items: HTMLElement[],
        cols: number,
        sharedTrigger?: HTMLElement | null
      ) => {
        items.forEach((item, idx) => {
          const innerItems = item.querySelectorAll('.tech-stagger');
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: sharedTrigger ?? item,
              scroller: scrollContainer,
              start: triggerStart,
              once: true,
              onEnter: () => item.classList.add('is-revealed'),
            },
          });

          tl.fromTo(
            item,
            {
              y: env.isMobileViewport ? 14 : 28,
              scale: env.isMobileViewport ? 0.99 : 0.97,
              opacity: 0,
            },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: env.isMobileViewport ? 0.38 : 0.56,
              delay: env.isMobileViewport ? Math.min(idx * 0.05, 0.12) : (idx % cols) * 0.08,
              ease: 'power3.out',
            }
          );

          if (innerItems.length > 0) {
            tl.fromTo(
              innerItems,
              { y: 10, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.34,
                stagger: 0.04,
                ease: 'power2.out',
              },
              '-=0.3'
            );
          }
        });
      };

      const worksGridEl = pageRef.current?.querySelector<HTMLElement>('.works-grid');
      animateTechCardGroup(eduCards, 1);
      animateTechCardGroup(panels, 2);
      // On mobile horizontal carousel, reveal all 3 cards when .works-grid enters view
      animateTechCardGroup(cards, 3, env.isMobileViewport ? worksGridEl : null);

      if (contactLinks.length > 0) {
        gsap.fromTo(
          contactLinks,
          { y: 14, opacity: 0, scale: 0.97 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.4,
            stagger: 0.06,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '#contact',
              scroller: scrollContainer,
              start: env.isMobileViewport ? 'top 97%' : 'top 92%',
              once: true,
            },
          }
        );
      }

      if (!env.isMobileViewport) {
        parallaxNodes.forEach((el) => {
          const depth = Number(el.dataset.parallax || 20);
          gsap.to(el, {
            y: -depth,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          });
        });
      }
    }, pageRef);

    // Recalculate ScrollTrigger after web fonts & images settle so mobile never leaves blank gaps
    const refreshTriggers = () => ScrollTrigger.refresh();
    window.addEventListener('load', refreshTriggers);
    const fontReady = document.fonts?.ready?.then(refreshTriggers);
    const settleTimer = window.setTimeout(refreshTriggers, 700);
    void fontReady;

    return () => {
      window.removeEventListener('load', refreshTriggers);
      window.clearTimeout(settleTimer);
      ctx.revert();
    };
  }, [env.effectiveReducedMotion, env.isMobileViewport]);

  const requestExternalUrl = useCallback((url: string, label?: string) => {
    setPendingExternal({ url, label });
  }, []);

  const confirmExternalUrl = useCallback((url: string) => {
    setPendingExternal(null);
    window.open(url, '_blank', 'noopener,noreferrer');
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(OWNER_PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      window.location.href = `mailto:${OWNER_PROFILE.email}`;
    }
  };

  const handleOpenCv = () => {
    setIsCvModalOpen(true);
  };

  const handleLinkedInAction = () => {
    const url = OWNER_PROFILE.linkedinUrl.trim();
    if (!url) {
      setLinkedinNotice(true);
      window.setTimeout(() => setLinkedinNotice(false), 2400);
      return;
    }
    requestExternalUrl(url, `${OWNER_PROFILE.fullName} · LinkedIn`);
  };

  const scrollToSection = useCallback(
    (id: SectionId | string) => {
      if (id === 'top' || id === 'about' || id === 'works' || id === 'contact') {
        navLockUntilRef.current = Date.now() + 680;
        setActiveSection(id);
      }

      // Mobile App-Shell uses .page-shell as the dedicated scroll container (immune to Chrome iOS omnibox bugs)
      if (env.isMobileViewport && pageRef.current) {
        const scroller = pageRef.current;
        const behavior: ScrollBehavior = env.effectiveReducedMotion
          ? 'auto'
          : 'smooth';
        if (id === 'top') {
          scroller.scrollTo({ top: 0, behavior });
          return;
        }
        const target = document.getElementById(id);
        if (!target) return;
        const targetTop =
          target.getBoundingClientRect().top -
          scroller.getBoundingClientRect().top +
          scroller.scrollTop -
          12;
        scroller.scrollTo({ top: Math.max(0, targetTop), behavior });
        return;
      }

      if (id === 'top') {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(0, { immediate: env.effectiveReducedMotion });
        } else {
          window.scrollTo({
            top: 0,
            behavior: env.effectiveReducedMotion ? 'auto' : 'smooth',
          });
        }
        return;
      }
      const target = document.getElementById(id);
      if (!target) return;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, {
          offset: -72,
          immediate: env.effectiveReducedMotion,
        });
      } else {
        target.scrollIntoView({
          behavior: env.effectiveReducedMotion ? 'auto' : 'smooth',
        });
      }
    },
    [env.effectiveReducedMotion, env.isMobileViewport]
  );

  const handleScrollTop = useCallback(() => {
    scrollToSection('top');
  }, [scrollToSection]);

  if (isLabMode) {
    return (
      <Suspense fallback={null}>
        <ParticlePreviewScreen
          isMobile={env.isMobileViewport}
          reducedMotion={env.effectiveReducedMotion}
          onExit={() => {
            window.history.replaceState(null, '', window.location.pathname);
            setIsLabMode(false);
          }}
        />
      </Suspense>
    );
  }

  const mobileBrandLabel =
    !env.isMobileViewport || activeSection === 'top'
      ? OWNER_PROFILE.fullName
      : activeSection === 'about'
      ? UI_COPY.nav.about[locale]
      : activeSection === 'works'
      ? UI_COPY.nav.works[locale]
      : UI_COPY.nav.contact[locale];

  const isMobileSectionLabel = env.isMobileViewport && activeSection !== 'top';

  return (
    <>
      {/* Fixed Header rendered at top level outside pageRef so no ancestor transform/overflow can ever unpin it */}
      <header className="site-header">
        <div className="container header-inner">
          {env.isMobileViewport ? (
            <button
              type="button"
              className={`brand-mark brand-mark--mobile-trigger${
                isMobileSectionLabel ? ' brand-mark--section' : ''
              }${isMobileNavOpen ? ' is-open' : ''}`}
              aria-expanded={isMobileNavOpen}
              aria-haspopup="dialog"
              onClick={() => setIsMobileNavOpen((prev) => !prev)}
            >
              <span className="brand-dot" />
              <span className="brand-label-slot">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={mobileBrandLabel}
                    className="brand-label-text"
                    initial={env.effectiveReducedMotion ? false : { y: 12, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={env.effectiveReducedMotion ? undefined : { y: -12, opacity: 0 }}
                    transition={{
                      duration: env.effectiveReducedMotion ? 0.01 : 0.22,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {mobileBrandLabel}
                  </motion.span>
                </AnimatePresence>
              </span>
              <ChevronDown size={14} className="brand-chevron" aria-hidden="true" />
            </button>
          ) : (
            <a
              href="#top"
              className="brand-mark"
              onClick={(e) => {
                e.preventDefault();
                handleScrollTop();
              }}
            >
              <span className="brand-dot" />
              <span className="brand-label-slot">
                <span className="brand-label-text">{OWNER_PROFILE.fullName}</span>
              </span>
            </a>
          )}

          <AnimatedHeaderNav
            items={[
              { id: 'about', index: '02', label: UI_COPY.nav.about[locale] },
              { id: 'works', index: '03', label: UI_COPY.nav.works[locale] },
              { id: 'contact', index: '04', label: UI_COPY.nav.contact[locale] },
            ]}
            activeSection={activeSection}
            reducedMotion={env.effectiveReducedMotion}
            onSelect={(id) => scrollToSection(id)}
          />

          <div className="header-actions">
            <div className="header-meta">
              <span>{OWNER_PROFILE.location[locale]}</span>
            </div>

            <AnimatedLanguageSwitcher
              locale={locale}
              reducedMotion={env.effectiveReducedMotion}
              onChangeLocale={handleLocaleChange}
            />

            <ThemeToggle
              theme={theme}
              onToggle={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
              reducedMotion={env.effectiveReducedMotion}
              locale={locale}
            />
          </div>
        </div>
        <HeaderProgressRail
          fillRef={scrollHub.fillRef}
          cometRef={scrollHub.cometRef}
          trackRef={scrollHub.trackRef}
          milestones={scrollHub.milestones}
          hitIds={scrollHub.hitIds}
          sparkEvent={scrollHub.sparkEvent}
          theme={theme}
          reducedMotion={env.effectiveReducedMotion}
          locale={locale}
          onJumpSection={scrollToSection}
          onTriggerSpark={scrollHub.triggerSparkAtRatio}
        />
      </header>

      <div ref={pageRef} className="page-shell">
        {/* Multi-layered Architectural & Aurora Backdrop */}
        <div className="telemetry-backdrop" aria-hidden="true">
          <div className="telemetry-glow telemetry-glow--primary" data-parallax="48" />
          <div className="telemetry-glow telemetry-glow--secondary" />
          <div className="telemetry-glow telemetry-glow--tertiary" />
          <div className="telemetry-dotmatrix" />
          <div className="telemetry-horizon" />
          <div className="telemetry-backdrop__grid">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="telemetry-backdrop__col" />
            ))}
          </div>
          <div className="telemetry-grain" />
        </div>

      <main id="top" className={`container${isLangShifting ? ' is-lang-shifting' : ''}`}>
        {/* 01. HERO */}
        <section className="hero-section">
          <div>
            <div className="eyebrow-row">
              <span className="mono-chip mono-chip--accent">
                {UI_COPY.hero.badgeStatus[locale]}
              </span>
            </div>

            <AnimatedHeadline
              fullName={OWNER_PROFILE.fullName}
              role={OWNER_PROFILE.role}
              focus={OWNER_PROFILE.focus}
              avatarUrl={OWNER_PROFILE.avatarUrl}
              theme={theme}
              isMobile={env.isMobileViewport}
              reducedMotion={env.effectiveReducedMotion}
            />

            <p className="hero-tagline">{OWNER_PROFILE.tagline[locale]}</p>

            <div className="hero-actions">
              <MagneticButton
                onClick={() => scrollToSection('works')}
                isTouch={env.isTouchDevice}
                reducedMotion={env.effectiveReducedMotion}
                className="cta-primary"
              >
                <span>{UI_COPY.hero.viewWorks[locale]}</span>
                <ArrowDown size={15} />
              </MagneticButton>

              <MagneticButton
                onClick={handleOpenCv}
                isTouch={env.isTouchDevice}
                reducedMotion={env.effectiveReducedMotion}
                className="cta-secondary"
              >
                <FileText size={15} />
                <span>{UI_COPY.hero.viewCv[locale]}</span>
              </MagneticButton>

              <MagneticButton
                href={OWNER_PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                onExternalNavigate={(url) =>
                  requestExternalUrl(url, 'GitHub · Thongcao2k5')
                }
                isTouch={env.isTouchDevice}
                reducedMotion={env.effectiveReducedMotion}
                className="cta-secondary"
              >
                <GithubMark size={15} />
                <span>GitHub</span>
              </MagneticButton>

              <MagneticButton
                onClick={handleLinkedInAction}
                isTouch={env.isTouchDevice}
                reducedMotion={env.effectiveReducedMotion}
                className="cta-secondary"
              >
                <LinkedInMark size={15} />
                <span>
                  {linkedinNotice
                    ? UI_COPY.hero.linkedinPending[locale]
                    : UI_COPY.hero.linkedin}
                </span>
              </MagneticButton>

              <MagneticButton
                onClick={handleCopyEmail}
                isTouch={env.isTouchDevice}
                reducedMotion={env.effectiveReducedMotion}
                className="cta-secondary"
              >
                {copiedEmail ? <Check size={15} /> : <Copy size={15} />}
                <span>
                  {copiedEmail
                    ? UI_COPY.hero.copiedEmail[locale]
                    : UI_COPY.hero.copyEmail[locale]}
                </span>
              </MagneticButton>
            </div>
          </div>

          <div data-parallax="26">
            <TechStackStage
              locale={locale}
              theme={theme}
              reducedMotion={env.effectiveReducedMotion}
            />
          </div>
        </section>

        {/* 02. ABOUT */}
        <section id="about" className="section-block">
          <div className="section-head scroll-head">
            <div>
              <span className="section-kicker scroll-kicker">
                {UI_COPY.aboutSection.kicker[locale]}
              </span>
              <ParticleTextReveal
                text={UI_COPY.aboutSection.title[locale]}
                as="h2"
                className="section-title"
                particleColor={theme === 'light' ? '#0B1220' : '#F3F5F8'}
                glowColor={theme === 'light' ? '#0369A1' : '#22D3EE'}
                accentColor={theme === 'light' ? '#0369A1' : '#22D3EE'}
                theme={theme}
                triggerOnScroll
                density="medium"
                duration={1.8}
                isMobile={env.isMobileViewport}
                reducedMotion={env.effectiveReducedMotion}
              />
            </div>
            <p className="section-note scroll-note">
              {UI_COPY.aboutSection.note[locale]}
            </p>
          </div>

          <div className="education-card reveal-edu">
            <span className="tech-scanline" aria-hidden="true" />
            <div className="education-card__left">
              <div className="telemetry-panel__label tech-stagger">
                {UI_COPY.aboutSection.educationKicker[locale]}
              </div>
              <div className="education-card__school tech-stagger">
                <GraduationCap size={20} className="education-card__icon" />
                <a
                  href={OWNER_PROFILE.education.schoolUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="education-school-link"
                  onClick={(e) => {
                    e.preventDefault();
                    requestExternalUrl(
                      OWNER_PROFILE.education.schoolUrl,
                      OWNER_PROFILE.education.schoolName[locale]
                    );
                  }}
                >
                  <span>{OWNER_PROFILE.education.schoolName[locale]}</span>
                  <ArrowUpRight size={15} />
                </a>
              </div>
              <p className="education-card__major tech-stagger">
                {UI_COPY.aboutSection.majorLabel[locale]}:{' '}
                <strong>{OWNER_PROFILE.education.major[locale]}</strong>
              </p>
            </div>

            <div className="education-card__badges tech-stagger">
              <div className="education-gpa-pill">
                <Award size={15} />
                <span>
                  {UI_COPY.aboutSection.gpaLabel}:{' '}
                  <strong>{OWNER_PROFILE.education.gpa}</strong>
                </span>
              </div>
              <span className="mono-chip mono-chip--accent">
                {OWNER_PROFILE.education.readiness[locale]}
              </span>
            </div>
          </div>

          <div className="parallax-band">
            {UI_COPY.aboutSection.cards.map((card) => (
              <div key={card.title} className="telemetry-panel reveal-panel">
                <span className="tech-scanline" aria-hidden="true" />
                <div className="telemetry-panel__label tech-stagger">
                  {card.label[locale]}
                </div>
                <div className="telemetry-panel__value tech-stagger">
                  {card.title}
                </div>
                <p className="telemetry-panel__desc tech-stagger">
                  {card.desc[locale]}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 03. WORKS */}
        <section id="works" className="section-block">
          <div className="section-head scroll-head">
            <div>
              <span className="section-kicker scroll-kicker">
                {UI_COPY.worksSection.kicker[locale]}
              </span>
              <ParticleTextReveal
                text={UI_COPY.worksSection.title[locale]}
                as="h2"
                className="section-title"
                particleColor={theme === 'light' ? '#0B1220' : '#F3F5F8'}
                glowColor={theme === 'light' ? '#0369A1' : '#22D3EE'}
                accentColor={theme === 'light' ? '#0369A1' : '#22D3EE'}
                theme={theme}
                triggerOnScroll
                density="medium"
                duration={1.8}
                isMobile={env.isMobileViewport}
                reducedMotion={env.effectiveReducedMotion}
              />
            </div>
            <p className="section-note scroll-note">
              {UI_COPY.worksSection.note[locale]}
            </p>
          </div>

          <ProjectShowcase
            projects={FEATURED_PROJECTS}
            locale={locale}
            theme={theme}
            isMobile={env.isMobileViewport}
            isTouch={env.isTouchDevice}
            reducedMotion={env.effectiveReducedMotion}
            onDrawerOpenChange={setIsDrawerOpen}
            onOpenExternal={requestExternalUrl}
          />
        </section>

        {/* 04. CONTACT & FOOTER */}
        <footer id="contact" className="site-footer">
          <div className="footer-cta-card">
            <div className="footer-cta-card__accent" aria-hidden="true" />
            <div className="footer-cta-card__left scroll-head">
              <div className="footer-cta-card__kicker-row">
                <span className="section-kicker scroll-kicker">
                  {UI_COPY.contact.kicker[locale]}
                </span>
                <span className="mono-chip mono-chip--accent">
                  <span className="brand-dot" />
                  {UI_COPY.hero.badgeStatus[locale]}
                </span>
              </div>

              <h2 className="footer-cta-card__title scroll-title">
                {UI_COPY.contact.headline[locale]}
              </h2>
              <p className="footer-cta-card__subtitle scroll-note">
                {UI_COPY.contact.subtitle[locale]}
              </p>
            </div>

            <div className="contact-links footer-cta-card__actions">
              <a
                href={`mailto:${OWNER_PROFILE.email}`}
                className="cta-primary"
              >
                <Mail size={15} />
                <span>{UI_COPY.contact.sendEmail[locale]}</span>
              </a>
              <button
                type="button"
                className="cta-secondary"
                onClick={handleCopyEmail}
              >
                {copiedEmail ? <Check size={15} /> : <Copy size={15} />}
                <span>
                  {copiedEmail
                    ? UI_COPY.hero.copiedEmail[locale]
                    : UI_COPY.hero.copyEmail[locale]}
                </span>
              </button>
              <button
                type="button"
                className="cta-secondary"
                onClick={handleOpenCv}
              >
                <FileText size={15} />
                <span>{UI_COPY.hero.viewCv[locale]}</span>
              </button>
            </div>
          </div>

          <div className="footer-grid">
            <div className="footer-col footer-col--brand">
              <a
                href="#top"
                className="brand-mark"
                onClick={(e) => {
                  e.preventDefault();
                  handleScrollTop();
                }}
              >
                <span className="brand-dot" />
                <span>{OWNER_PROFILE.fullName}</span>
              </a>
              <p className="footer-brand-desc">
                {OWNER_PROFILE.role} · {OWNER_PROFILE.education.schoolName[locale]}
              </p>
              <div className="footer-meta-line">
                <MapPin size={13} />
                <span>{UI_COPY.contact.timezone[locale]}</span>
              </div>
            </div>

            <div className="footer-col">
              <div className="footer-col__heading">
                {UI_COPY.contact.navHeading[locale]}
              </div>
              <ul className="footer-list">
                <li>
                  <button
                    type="button"
                    className="footer-link"
                    onClick={handleScrollTop}
                  >
                    {UI_COPY.contact.homeLink[locale]}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    className="footer-link"
                    onClick={() => scrollToSection('about')}
                  >
                    {UI_COPY.nav.about[locale]}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    className="footer-link"
                    onClick={() => scrollToSection('works')}
                  >
                    {UI_COPY.nav.works[locale]}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    className="footer-link"
                    onClick={handleOpenCv}
                  >
                    {UI_COPY.hero.viewCv[locale]}
                  </button>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <div className="footer-col__heading">
                {UI_COPY.contact.connectHeading[locale]}
              </div>
              <ul className="footer-list">
                <li>
                  <a
                    href={`mailto:${OWNER_PROFILE.email}`}
                    className="footer-link"
                  >
                    <Mail size={14} />
                    <span>{OWNER_PROFILE.email}</span>
                  </a>
                </li>
                <li>
                  <a href={`tel:${OWNER_PROFILE.phone}`} className="footer-link">
                    <Phone size={14} />
                    <span>{OWNER_PROFILE.phone}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={OWNER_PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="footer-link"
                    onClick={(e) => {
                      e.preventDefault();
                      requestExternalUrl(
                        OWNER_PROFILE.githubUrl,
                        'GitHub · Thongcao2k5'
                      );
                    }}
                  >
                    <GithubMark size={14} />
                    <span>github.com/Thongcao2k5</span>
                    <ArrowUpRight size={13} />
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    className="footer-link"
                    onClick={handleLinkedInAction}
                  >
                    <LinkedInMark size={14} />
                    <span>
                      {linkedinNotice
                        ? UI_COPY.hero.linkedinPending[locale]
                        : UI_COPY.hero.linkedin}
                    </span>
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span className="footer-copyright">
              © {new Date().getFullYear()} {OWNER_PROFILE.fullName}.{' '}
              {UI_COPY.contact.rights[locale]}
            </span>
            <div className="footer-bottom__right">
              <span className="footer-built">
                {UI_COPY.contact.builtNote[locale]}
              </span>
              <button
                type="button"
                className="footer-top-link"
                onClick={handleScrollTop}
              >
                <span>{UI_COPY.contact.backToTop[locale]}</span>
                <ArrowUp size={13} />
              </button>
            </div>
          </div>
        </footer>
      </main>

      <MobileQuickNavMenu
        open={isMobileNavOpen}
        items={[
          { id: 'top', index: '01', label: UI_COPY.contact.homeLink[locale] },
          { id: 'about', index: '02', label: UI_COPY.nav.about[locale] },
          { id: 'works', index: '03', label: UI_COPY.nav.works[locale] },
          { id: 'contact', index: '04', label: UI_COPY.nav.contact[locale] },
        ]}
        activeSection={activeSection}
        locale={locale}
        cvLabel={UI_COPY.hero.viewCv[locale]}
        reducedMotion={env.effectiveReducedMotion}
        onClose={() => setIsMobileNavOpen(false)}
        onSelectSection={(id) => scrollToSection(id)}
        onOpenCv={handleOpenCv}
      />

      <BackToTopButton
        ringCircleRef={scrollHub.ringCircleRef}
        pctRef={scrollHub.pctRef}
        visible={scrollHub.showBackToTop}
        hidden={
          isDrawerOpen ||
          isCvModalOpen ||
          isMobileNavOpen ||
          Boolean(pendingExternal)
        }
        reducedMotion={env.effectiveReducedMotion}
        locale={locale}
        onScrollTop={handleScrollTop}
      />

      <CvPreviewModal
        open={isCvModalOpen}
        locale={locale}
        reducedMotion={env.effectiveReducedMotion}
        onClose={() => setIsCvModalOpen(false)}
        onOpenExternal={requestExternalUrl}
      />

      <LanguageWarpOverlay
        switchTick={langSwitchTick}
        locale={locale}
        reducedMotion={env.effectiveReducedMotion}
      />

      <ExternalLinkModal
        pending={pendingExternal}
        locale={locale}
        reducedMotion={env.effectiveReducedMotion}
        onCancel={() => setPendingExternal(null)}
        onConfirm={confirmExternalUrl}
      />
      </div>
    </>
  );
}

export default App;
