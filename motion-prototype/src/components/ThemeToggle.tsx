import { motion } from 'motion/react';

interface ThemeToggleProps {
  theme: 'dark' | 'light';
  onToggle: () => void;
  reducedMotion: boolean;
  locale: 'vi' | 'en';
}

const STARS = [
  { id: 's1', cx: 14, cy: 10, r: 1.35, delay: 0.44, twinkleClass: 'celestial-star--1' },
  { id: 's2', cx: 22, cy: 24, r: 1.05, delay: 0.54, twinkleClass: 'celestial-star--2' },
  { id: 's3', cx: 48, cy: 9, r: 1.45, delay: 0.62, twinkleClass: 'celestial-star--3' },
  { id: 's4', cx: 53, cy: 22, r: 1.1, delay: 0.72, twinkleClass: 'celestial-star--4' },
];

export function ThemeToggle({
  theme,
  onToggle,
  reducedMotion,
  locale,
}: ThemeToggleProps) {
  const isDark = theme === 'dark';

  const label = isDark
    ? locale === 'vi'
      ? 'Chuyển sang chế độ sáng'
      : 'Switch to light mode'
    : locale === 'vi'
    ? 'Chuyển sang chế độ tối'
    : 'Switch to dark mode';

  const instant = { duration: 0.01 };

  return (
    <button
      type="button"
      className={`theme-toggle ${isDark ? 'theme-toggle--dark' : 'theme-toggle--light'}`}
      onClick={onToggle}
      aria-label={label}
      aria-pressed={isDark}
      title={label}
    >
      <svg
        width="64"
        height="36"
        viewBox="0 0 64 36"
        fill="none"
        aria-hidden="true"
        className="theme-toggle__svg"
      >
        <defs>
          <radialGradient id="moonAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.45" />
            <stop offset="65%" stopColor="#60A5FA" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#080B18" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="sunAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.6" />
            <stop offset="70%" stopColor="#F59E0B" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* === LIGHT MODE LAYER: Sun + Rays + Soft Cloud === */}
        <motion.g
          initial={false}
          animate={
            isDark
              ? { opacity: 0, scale: 0.3, rotate: -48 }
              : { opacity: 1, scale: 1, rotate: 0 }
          }
          transition={
            reducedMotion
              ? instant
              : isDark
              ? { duration: 0.24, ease: [0.4, 0, 1, 1] }
              : { duration: 0.46, delay: 0.34, ease: [0.22, 1, 0.36, 1] }
          }
          style={{ transformOrigin: '32px 18px' }}
        >
          <circle cx="32" cy="18" r="16" fill="url(#sunAura)" />
          <g className={reducedMotion || isDark ? '' : 'celestial-sun-spin'}>
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <line
                key={deg}
                x1="32"
                y1="6.5"
                x2="32"
                y2="9.2"
                stroke="#F59E0B"
                strokeWidth="1.7"
                strokeLinecap="round"
                transform={`rotate(${deg} 32 18)`}
              />
            ))}
          </g>
          <circle cx="32" cy="18" r="6.2" fill="#FBBF24" stroke="#F59E0B" strokeWidth="1" />
        </motion.g>

        {/* Subtle drifting cloud in Light Mode */}
        <motion.g
          initial={false}
          animate={isDark ? { opacity: 0, x: -6 } : { opacity: 0.92, x: 0 }}
          transition={
            reducedMotion
              ? instant
              : isDark
              ? { duration: 0.2 }
              : { duration: 0.42, delay: 0.42 }
          }
        >
          <path
            className={reducedMotion || isDark ? '' : 'celestial-cloud-drift'}
            d="M42.5 26.5H51.5C53.2 26.5 54.5 25.3 54.5 23.8C54.5 22.4 53.4 21.3 52 21.1C51.6 19.3 50 18 48 18C45.8 18 44 19.6 43.8 21.7C42.2 21.9 41 23.1 41 24.5C41 25.6 41.7 26.5 42.5 26.5Z"
            fill="#FFFFFF"
            stroke="#CBD5E1"
            strokeWidth="0.9"
          />
        </motion.g>

        {/* === DARK MODE LAYER: Moon Glow + Rising Crescent Moon + Sequential Twinkling Stars === */}
        <motion.g
          initial={false}
          animate={
            isDark
              ? { opacity: 1, y: 0, scale: 1, rotate: 0 }
              : { opacity: 0, y: 18, scale: 0.62, rotate: 24 }
          }
          transition={
            reducedMotion
              ? instant
              : isDark
              ? { duration: 0.46, delay: 0.22, ease: [0.22, 1, 0.36, 1] }
              : { duration: 0.34, delay: 0.08, ease: [0.4, 0, 1, 1] }
          }
          style={{ transformOrigin: '32px 18px' }}
        >
          <circle cx="32" cy="18" r="15" fill="url(#moonAura)" />
          <path
            d="M35.8 11.4C34.9 11.1 33.9 11 32.9 11.1C28.7 11.5 25.6 15.2 26 19.4C26.4 23.6 30.1 26.7 34.3 26.3C36.4 26.1 38.2 25 39.4 23.4C36.6 23.9 33.8 22.1 33.1 19.2C32.4 16.3 33.6 13.3 35.8 11.4Z"
            fill="#F1F5F9"
            stroke="#BAE6FD"
            strokeWidth="0.9"
            strokeLinejoin="round"
          />
        </motion.g>

        {/* Stars appear sequentially after Moon rises, fade out first when switching to Light */}
        {STARS.map((star) => (
          <motion.g
            key={star.id}
            initial={false}
            animate={isDark ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.3 }}
            transition={
              reducedMotion
                ? instant
                : isDark
                ? { duration: 0.26, delay: star.delay, ease: 'easeOut' }
                : { duration: 0.18, delay: 0, ease: 'easeIn' }
            }
            style={{ transformOrigin: `${star.cx}px ${star.cy}px` }}
          >
            <circle
              cx={star.cx}
              cy={star.cy}
              r={star.r}
              fill="#E0F2FE"
              className={reducedMotion || !isDark ? '' : `celestial-star ${star.twinkleClass}`}
              style={{ transformOrigin: `${star.cx}px ${star.cy}px` }}
            />
          </motion.g>
        ))}
      </svg>
    </button>
  );
}
