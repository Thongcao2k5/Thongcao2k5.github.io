import { useRef, useState } from 'react';
import {
  ArrowLeft,
  Pause,
  Play,
  RotateCcw,
  Rewind,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  ParticleTextReveal,
  type ParticleDensity,
  type ParticleTextRevealHandle,
} from './ParticleTextReveal';

interface ParticlePreviewScreenProps {
  isMobile: boolean;
  reducedMotion: boolean;
  onExit: () => void;
}

const COLOR_PRESETS = [
  {
    name: 'Golden Glory',
    particle: '#FDE68A',
    glow: '#F59E0B',
    accent: '#FBBF24',
  },
  {
    name: 'Obsidian Cyan',
    particle: '#F3F5F8',
    glow: '#22D3EE',
    accent: '#22D3EE',
  },
  {
    name: 'Emerald Signal',
    particle: '#ECFDF5',
    glow: '#34D399',
    accent: '#34D399',
  },
];

const FONT_OPTIONS = [
  { label: 'Space Grotesk', value: "'Space Grotesk', sans-serif" },
  { label: 'Plus Jakarta Sans', value: "'Plus Jakarta Sans', sans-serif" },
  { label: 'JetBrains Mono', value: "'JetBrains Mono', monospace" },
];

export function ParticlePreviewScreen({
  isMobile,
  reducedMotion,
  onExit,
}: ParticlePreviewScreenProps) {
  const revealRef = useRef<ParticleTextRevealHandle>(null);

  const [text, setText] = useState('Cao Minh Thông');
  const [fontFamily, setFontFamily] = useState(FONT_OPTIONS[0].value);
  const [fontSize, setFontSize] = useState(64);
  const [presetIndex, setPresetIndex] = useState(0); // Golden Glory default in Lab
  const [density, setDensity] = useState<ParticleDensity>('medium');
  const [duration, setDuration] = useState(2.0);
  const [maskSrc, setMaskSrc] = useState<string | undefined>(undefined);
  const [stats, setStats] = useState({ particleCount: 0, step: 0 });
  const [destroyed, setDestroyed] = useState(false);

  const activePreset = COLOR_PRESETS[presetIndex];

  const handleMaskUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setMaskSrc(url);
    setDestroyed(false);
  };

  return (
    <div className="container lab-screen">
      <div className="lab-screen__top">
        <button type="button" className="cta-secondary" onClick={onExit}>
          <ArrowLeft size={15} />
          <span>Quay lại Portfolio</span>
        </button>

        <div className="mono-chip mono-chip--accent">
          PARTICLE TEXT LAB · {stats.particleCount} PARTICLES (STEP {stats.step})
        </div>
      </div>

      {/* Stage Preview */}
      <div className="lab-stage">
        {!destroyed ? (
          <ParticleTextReveal
            ref={revealRef}
            text={text || 'Particle Text'}
            as="h1"
            className="lab-stage__heading"
            fontFamily={fontFamily}
            fontSize={isMobile ? Math.min(fontSize, 42) : fontSize}
            particleColor={activePreset.particle}
            glowColor={activePreset.glow}
            accentColor={activePreset.accent}
            density={density}
            duration={duration}
            maskSrc={maskSrc}
            interactive
            isMobile={isMobile}
            reducedMotion={reducedMotion}
            onStatsChange={setStats}
          />
        ) : (
          <div className="mono-chip">Instance destroyed — click Replay to remount</div>
        )}
      </div>

      {/* Timeline Methods */}
      <div className="lab-actions-row">
        <button
          type="button"
          className="cta-primary"
          onClick={() => {
            setDestroyed(false);
            revealRef.current?.play();
          }}
        >
          <Play size={14} />
          <span>play()</span>
        </button>
        <button
          type="button"
          className="cta-secondary"
          onClick={() => {
            if (destroyed) {
              setDestroyed(false);
            } else {
              revealRef.current?.replay();
            }
          }}
        >
          <RotateCcw size={14} />
          <span>replay()</span>
        </button>
        <button
          type="button"
          className="cta-secondary"
          onClick={() => revealRef.current?.reverse()}
        >
          <Rewind size={14} />
          <span>reverse()</span>
        </button>
        <button
          type="button"
          className="cta-secondary"
          onClick={() => revealRef.current?.stop()}
        >
          <Pause size={14} />
          <span>stop()</span>
        </button>
        <button
          type="button"
          className="cta-secondary"
          onClick={() => {
            revealRef.current?.destroy();
            setDestroyed(true);
          }}
        >
          <Trash2 size={14} />
          <span>destroy()</span>
        </button>
      </div>

      {/* Parameter Controls */}
      <div className="lab-controls-grid">
        <label className="lab-field">
          <span>Custom Text</span>
          <input
            type="text"
            value={text}
            onChange={(e) => {
              setDestroyed(false);
              setText(e.target.value);
            }}
          />
        </label>

        <label className="lab-field">
          <span>Font Family</span>
          <select
            value={fontFamily}
            onChange={(e) => setFontFamily(e.target.value)}
          >
            {FONT_OPTIONS.map((f) => (
              <option key={f.label} value={f.value}>
                {f.label}
              </option>
            ))}
          </select>
        </label>

        <label className="lab-field">
          <span>Font Size ({fontSize}px)</span>
          <input
            type="range"
            min={28}
            max={96}
            value={fontSize}
            onChange={(e) => setFontSize(Number(e.target.value))}
          />
        </label>

        <label className="lab-field">
          <span>Duration ({duration.toFixed(1)}s)</span>
          <input
            type="range"
            min={0.8}
            max={4.0}
            step={0.2}
            value={duration}
            onChange={(e) => setDuration(Number(e.target.value))}
          />
        </label>

        <div className="lab-field">
          <span>Particle Color Theme</span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {COLOR_PRESETS.map((preset, idx) => (
              <button
                key={preset.name}
                type="button"
                className={`lab-chip-btn ${
                  presetIndex === idx ? 'lab-chip-btn--active' : ''
                }`}
                onClick={() => setPresetIndex(idx)}
              >
                {preset.name}
              </button>
            ))}
          </div>
        </div>

        <div className="lab-field">
          <span>Density</span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {(['low', 'medium', 'high'] as const).map((d) => (
              <button
                key={d}
                type="button"
                className={`lab-chip-btn ${
                  density === d ? 'lab-chip-btn--active' : ''
                }`}
                onClick={() => setDensity(d)}
              >
                {d.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="lab-field">
          <span>PNG Alpha Mask (Optional)</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <label className="lab-chip-btn" style={{ cursor: 'pointer' }}>
              <Upload size={13} />
              <span>Upload PNG</span>
              <input
                type="file"
                accept="image/png"
                onChange={handleMaskUpload}
                style={{ display: 'none' }}
              />
            </label>
            {maskSrc && (
              <button
                type="button"
                className="lab-chip-btn"
                onClick={() => setMaskSrc(undefined)}
              >
                Clear Mask
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
