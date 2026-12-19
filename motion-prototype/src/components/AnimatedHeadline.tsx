import { useCallback, useEffect, useMemo, useState } from 'react';
import { Terminal } from 'lucide-react';
import { ParticleTextReveal } from './ParticleTextReveal';

interface AnimatedHeadlineProps {
  fullName: string;
  role: string;
  focus: string;
  theme: 'dark' | 'light';
  isMobile: boolean;
  reducedMotion: boolean;
}

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_#';

export function AnimatedHeadline({
  fullName,
  role,
  focus,
  theme,
  isMobile,
  reducedMotion,
}: AnimatedHeadlineProps) {
  const targetRoleText = `${role} · ${focus}`;
  const [displayRole, setDisplayRole] = useState(targetRoleText);

  const heroLines = useMemo(() => {
    const parts = fullName.split(' ');
    const first = parts.slice(0, 2).join(' ');
    const second = parts.slice(2).join(' ');
    return second ? [first, second] : [first];
  }, [fullName]);

  const runScramble = useCallback(() => {
    if (reducedMotion) {
      setDisplayRole(targetRoleText);
      return;
    }

    let step = 0;
    const totalSteps = targetRoleText.length;
    const interval = window.setInterval(() => {
      step += isMobile ? 2 : 1;
      const scrambled = targetRoleText
        .split('')
        .map((char, idx) => {
          if (char === ' ' || char === '·' || char === '&') return char;
          if (idx < step) return targetRoleText[idx];
          return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        })
        .join('');
      setDisplayRole(scrambled);

      if (step >= totalSteps) {
        window.clearInterval(interval);
        setDisplayRole(targetRoleText);
      }
    }, 22);

    return () => window.clearInterval(interval);
  }, [isMobile, reducedMotion, targetRoleText]);

  useEffect(() => {
    const stopScramble = runScramble();
    return () => stopScramble?.();
  }, [runScramble]);

  return (
    <div>
      <ParticleTextReveal
        text={fullName}
        as="h1"
        className="hero-title"
        forcedLines={heroLines}
        accentLineIndex={heroLines.length > 1 ? 1 : undefined}
        particleColor={theme === 'light' ? '#0B1220' : '#F3F5F8'}
        glowColor={theme === 'light' ? '#0369A1' : '#22D3EE'}
        accentColor={theme === 'light' ? '#0369A1' : '#22D3EE'}
        theme={theme}
        density="medium"
        duration={2.0}
        interactive
        isMobile={isMobile}
        reducedMotion={reducedMotion}
      />

      <div className="hero-role-row">
        <button
          type="button"
          className="role-scramble"
          onMouseEnter={!isMobile ? runScramble : undefined}
          onClick={runScramble}
        >
          <Terminal size={15} />
          <span>{displayRole}</span>
        </button>
      </div>
    </div>
  );
}
