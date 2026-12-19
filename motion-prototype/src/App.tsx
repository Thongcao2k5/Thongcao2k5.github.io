import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { ArrowDown, Check, Copy, Mail, Phone } from 'lucide-react';
import { AnimatedHeadline } from './components/AnimatedHeadline';
import { MagneticButton } from './components/MagneticButton';
import { ParticlePreviewScreen } from './components/ParticlePreviewScreen';
import { ParticleTextReveal } from './components/ParticleTextReveal';
import { ProjectShowcase } from './components/ProjectShowcase';
import { TechStackStage } from './components/TechStackStage';
import { ThemeToggle } from './components/ThemeToggle';
import {
  FEATURED_PROJECTS,
  OWNER_PROFILE,
  UI_COPY,
  type Locale,
} from './data/profileData';
import { useMotionEnvironment } from './hooks/useMotionEnvironment';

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

gsap.registerPlugin(ScrollTrigger);

function isLabRouteActive(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.location.hash === '#lab' ||
    new URLSearchParams(window.location.search).get('preview') === 'lab'
  );
}

export function App() {
  const env = useMotionEnvironment();
  const [locale, setLocale] = useState<Locale>('vi');
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = window.localStorage.getItem('cmt-theme');
    return saved === 'light' ? 'light' : 'dark';
  });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isLabMode, setIsLabMode] = useState<boolean>(() => isLabRouteActive());
  const pageRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('cmt-theme', theme);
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

  // Lenis Smooth Scroll on Desktop non-reduced-motion only
  useEffect(() => {
    if (!env.useLenis) {
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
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

  useEffect(() => {
    if (isDrawerOpen) {
      lenisRef.current?.stop();
    } else {
      lenisRef.current?.start();
    }
  }, [isDrawerOpen]);

  // GSAP ScrollTrigger Parallax & Section Reveal
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Scroll progress telemetry hairline
      const progressEl = pageRef.current?.querySelector('.scroll-progress-bar');
      if (progressEl) {
        if (env.effectiveReducedMotion) {
          gsap.set(progressEl, { scaleX: 1 });
        } else {
          gsap.to(progressEl, {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: pageRef.current,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.12,
            },
          });
        }
      }

      const heads = gsap.utils.toArray<HTMLElement>('.scroll-head');
      const panels = gsap.utils.toArray<HTMLElement>('.reveal-panel');
      const cards = gsap.utils.toArray<HTMLElement>('.reveal-card');
      const contactLinks = gsap.utils.toArray<HTMLElement>('.contact-links > a');
      const parallaxNodes = gsap.utils.toArray<HTMLElement>('[data-parallax]');

      if (env.effectiveReducedMotion) {
        gsap.set([...heads, ...panels, ...cards, ...contactLinks, ...parallaxNodes], {
          clearProps: 'all',
        });
        [...panels, ...cards].forEach((el) => el.classList.add('is-revealed'));
        return;
      }

      // Section heading & copy tech reveal
      heads.forEach((head) => {
        const kicker = head.querySelector('.scroll-kicker');
        const title = head.querySelector('.scroll-title');
        const note = head.querySelector('.scroll-note');

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: head,
            start: 'top 87%',
            once: true,
          },
        });

        if (kicker) {
          tl.fromTo(
            kicker,
            { x: -16, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.4, ease: 'power3.out' }
          );
        }
        if (title) {
          tl.fromTo(
            title,
            {
              y: env.isMobileViewport ? 16 : 26,
              opacity: 0,
              clipPath: 'inset(0% 0% 100% 0%)',
              filter: env.isMobileViewport ? 'none' : 'blur(6px)',
            },
            {
              y: 0,
              opacity: 1,
              clipPath: 'inset(0% 0% 0% 0%)',
              filter: 'blur(0px)',
              duration: env.isMobileViewport ? 0.5 : 0.68,
              ease: 'power4.out',
            },
            '-=0.22'
          );
        }
        if (note) {
          tl.fromTo(
            note,
            { y: 14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.48, ease: 'power3.out' },
            '-=0.42'
          );
        }
      });

      // Helper for tech cards + laser scanline + inner text stagger
      const animateTechCardGroup = (items: HTMLElement[], cols: number) => {
        items.forEach((item, idx) => {
          const innerItems = item.querySelectorAll('.tech-stagger');
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: item,
              start: 'top 87%',
              once: true,
              onEnter: () => item.classList.add('is-revealed'),
            },
          });

          tl.fromTo(
            item,
            {
              y: env.isMobileViewport ? 18 : 34,
              scale: env.isMobileViewport ? 0.98 : 0.96,
              opacity: 0,
              clipPath: env.isMobileViewport
                ? 'inset(0% 0% 0% 0%)'
                : 'inset(0% 0% 14% 0%)',
            },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: env.isMobileViewport ? 0.45 : 0.62,
              delay: env.isMobileViewport ? 0 : (idx % cols) * 0.1,
              ease: 'power3.out',
            }
          );

          if (innerItems.length > 0) {
            tl.fromTo(
              innerItems,
              { y: 12, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.4,
                stagger: 0.055,
                ease: 'power2.out',
              },
              '-=0.38'
            );
          }
        });
      };

      animateTechCardGroup(panels, 2);
      animateTechCardGroup(cards, 3);

      if (contactLinks.length > 0) {
        gsap.fromTo(
          contactLinks,
          { y: 16, opacity: 0, scale: 0.96 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.45,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '#contact',
              start: 'top 90%',
              once: true,
            },
          }
        );
      }

      parallaxNodes.forEach((el) => {
        const depth = Number(el.dataset.parallax || 20);
        const amount = env.isMobileViewport ? depth * 0.25 : depth;
        gsap.to(el, {
          y: -amount,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      });
    }, pageRef);

    return () => ctx.revert();
  }, [env.effectiveReducedMotion, env.isMobileViewport]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(OWNER_PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      window.location.href = `mailto:${OWNER_PROFILE.email}`;
    }
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: env.effectiveReducedMotion ? 'auto' : 'smooth',
    });
  };

  if (isLabMode) {
    return (
      <ParticlePreviewScreen
        isMobile={env.isMobileViewport}
        reducedMotion={env.effectiveReducedMotion}
        onExit={() => {
          window.history.replaceState(null, '', window.location.pathname);
          setIsLabMode(false);
        }}
      />
    );
  }

  return (
    <div ref={pageRef}>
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

      {/* Clean Sticky Header */}
      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="brand-mark">
            <span className="brand-dot" />
            <span>{OWNER_PROFILE.fullName}</span>
          </a>

          <nav className="header-nav" aria-label="Primary navigation">
            <button
              type="button"
              className="header-nav__link"
              onClick={() => scrollToSection('about')}
            >
              {UI_COPY.nav.about[locale]}
            </button>
            <button
              type="button"
              className="header-nav__link"
              onClick={() => scrollToSection('works')}
            >
              {UI_COPY.nav.works[locale]}
            </button>
            <button
              type="button"
              className="header-nav__link"
              onClick={() => scrollToSection('contact')}
            >
              {UI_COPY.nav.contact[locale]}
            </button>
          </nav>

          <div className="header-actions">
            <div className="header-meta">
              <span>{OWNER_PROFILE.location[locale]}</span>
            </div>

            <div className="lang-switcher" role="group" aria-label="Language switch">
              {(['vi', 'en'] as const).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  className={`lang-switcher__btn ${
                    locale === lang ? 'lang-switcher__btn--active' : ''
                  }`}
                  aria-pressed={locale === lang}
                  onClick={() => setLocale(lang)}
                >
                  {lang.toUpperCase()}
                </button>
              ))}
            </div>

            <ThemeToggle
              theme={theme}
              onToggle={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
              reducedMotion={env.effectiveReducedMotion}
              locale={locale}
            />
          </div>
        </div>
        <div className="scroll-progress-bar" aria-hidden="true" />
      </header>

      <main id="top" className="container">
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
                href={OWNER_PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                isTouch={env.isTouchDevice}
                reducedMotion={env.effectiveReducedMotion}
                className="cta-secondary"
              >
                <GithubMark size={15} />
                <span>GitHub</span>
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
          />
        </section>

        {/* 04. CONTACT */}
        <footer id="contact" className="contact-strip">
          <div className="scroll-head">
            <span className="section-kicker scroll-kicker">
              {UI_COPY.contact.kicker[locale]}
            </span>
            <h2 className="section-title scroll-title" style={{ fontSize: '1.65rem' }}>
              {OWNER_PROFILE.fullName} · {OWNER_PROFILE.role}
            </h2>
            <p
              className="scroll-note"
              style={{
                margin: '8px 0 0',
                fontSize: '14px',
                color: 'var(--text-secondary)',
              }}
            >
              {UI_COPY.contact.subtitle[locale]}
            </p>
          </div>

          <div className="contact-links">
            <a
              href={`mailto:${OWNER_PROFILE.email}`}
              className="cta-secondary"
            >
              <Mail size={15} />
              <span>{OWNER_PROFILE.email}</span>
            </a>
            <a href={`tel:${OWNER_PROFILE.phone}`} className="cta-secondary">
              <Phone size={15} />
              <span>{OWNER_PROFILE.phone}</span>
            </a>
            <a
              href={OWNER_PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="cta-secondary"
            >
              <GithubMark size={15} />
              <span>Thongcao2k5</span>
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default App;
