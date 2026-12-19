import { useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import {
  siDotnet,
  siFigma,
  siFlutter,
  siGithub,
  siJira,
  siNodedotjs,
  siPostgresql,
  siPrisma,
  siReact,
  siTypescript,
  siVite,
  type SimpleIcon,
} from 'simple-icons';
import type { Locale } from '../data/profileData';

interface TechStackStageProps {
  locale: Locale;
  theme: 'dark' | 'light';
  reducedMotion: boolean;
}

interface TechNode {
  id: string;
  name: string;
  category: { vi: string; en: string };
  darkColor: string;
  lightColor: string;
  ring: 'inner' | 'outer';
  angleDeg: number;
  renderIcon: (color: string, size: number) => ReactNode;
}

function BrandSvg({
  icon,
  color,
  size,
}: {
  icon: SimpleIcon;
  color: string;
  size: number;
}) {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill={color}
      aria-hidden="true"
    >
      <path d={icon.path} />
    </svg>
  );
}

const TECH_NODES: TechNode[] = [
  // Inner Ring — 4 Core Pillars (45° diagonal symmetry)
  {
    id: 'flutter',
    name: 'Flutter',
    category: { vi: 'Ứng dụng di động đa nền tảng', en: 'Cross-Platform Mobile App' },
    darkColor: '#38BDF8',
    lightColor: '#02569B',
    ring: 'inner',
    angleDeg: -135,
    renderIcon: (c, s) => <BrandSvg icon={siFlutter} color={c} size={s} />,
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: { vi: 'Express REST API & Realtime', en: 'Express REST API & Realtime' },
    darkColor: '#5FA04E',
    lightColor: '#3C873A',
    ring: 'inner',
    angleDeg: -45,
    renderIcon: (c, s) => <BrandSvg icon={siNodedotjs} color={c} size={s} />,
  },
  {
    id: 'dotnet',
    name: 'ASP.NET Core',
    category: { vi: 'Hệ thống MVC & EF Core 9', en: '.NET 9 MVC & EF Core' },
    darkColor: '#A78BFA',
    lightColor: '#512BD4',
    ring: 'inner',
    angleDeg: 45,
    renderIcon: (c, s) => <BrandSvg icon={siDotnet} color={c} size={s} />,
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: { vi: 'Cơ sở dữ liệu & Migration', en: 'Relational DB & Migrations' },
    darkColor: '#60A5FA',
    lightColor: '#336791',
    ring: 'inner',
    angleDeg: 135,
    renderIcon: (c, s) => <BrandSvg icon={siPostgresql} color={c} size={s} />,
  },

  // Outer Ring — 8 Ecosystem & Workflow Icons (staggered 22.5° from inner ring)
  {
    id: 'react',
    name: 'React',
    category: { vi: 'Giao diện Web tương tác', en: 'Interactive Web UI' },
    darkColor: '#61DAFB',
    lightColor: '#0284C7',
    ring: 'outer',
    angleDeg: -112.5,
    renderIcon: (c, s) => <BrandSvg icon={siReact} color={c} size={s} />,
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: { vi: 'Mã nguồn an toàn kiểu', en: 'Type-Safe Application Code' },
    darkColor: '#3B82F6',
    lightColor: '#3178C6',
    ring: 'outer',
    angleDeg: -67.5,
    renderIcon: (c, s) => <BrandSvg icon={siTypescript} color={c} size={s} />,
  },
  {
    id: 'prisma',
    name: 'Prisma ORM',
    category: { vi: 'Schema & Truy vấn dữ liệu', en: 'Schema & Typed Queries' },
    darkColor: '#F3F5F8',
    lightColor: '#2D3748',
    ring: 'outer',
    angleDeg: -22.5,
    renderIcon: (c, s) => <BrandSvg icon={siPrisma} color={c} size={s} />,
  },
  {
    id: 'sqlserver',
    name: 'SQL Server',
    category: { vi: 'Cơ sở dữ liệu doanh nghiệp', en: 'Enterprise SQL Database' },
    darkColor: '#F87171',
    lightColor: '#DC2626',
    ring: 'outer',
    angleDeg: 22.5,
    renderIcon: (_c, s) => (
      <img
        src="./icons/sqlserver.svg"
        alt=""
        width={s}
        height={s}
        style={{ display: 'block' }}
      />
    ),
  },
  {
    id: 'vite',
    name: 'Vite',
    category: { vi: 'Build & Triển khai nhanh', en: 'Fast Build & Deployment' },
    darkColor: '#A78BFA',
    lightColor: '#7C3AED',
    ring: 'outer',
    angleDeg: 67.5,
    renderIcon: (c, s) => <BrandSvg icon={siVite} color={c} size={s} />,
  },
  {
    id: 'figma',
    name: 'Figma',
    category: { vi: 'Thiết kế UI/UX & Prototype', en: 'UI/UX Design & Prototyping' },
    darkColor: '#F24E1E',
    lightColor: '#F24E1E',
    ring: 'outer',
    angleDeg: 112.5,
    renderIcon: (c, s) => <BrandSvg icon={siFigma} color={c} size={s} />,
  },
  {
    id: 'jira',
    name: 'Jira · Scrum',
    category: { vi: 'Quản lý Sprint & Agile', en: 'Sprint & Agile Tracking' },
    darkColor: '#3B82F6',
    lightColor: '#0052CC',
    ring: 'outer',
    angleDeg: 157.5,
    renderIcon: (c, s) => <BrandSvg icon={siJira} color={c} size={s} />,
  },
  {
    id: 'github',
    name: 'GitHub',
    category: { vi: 'Git Flow & Pull Request', en: 'Git Flow & Collaboration' },
    darkColor: '#F3F5F8',
    lightColor: '#181717',
    ring: 'outer',
    angleDeg: 202.5,
    renderIcon: (c, s) => <BrandSvg icon={siGithub} color={c} size={s} />,
  },
];

export function TechStackStage({
  locale,
  theme,
  reducedMotion,
}: TechStackStageProps) {
  const [activeId, setActiveId] = useState<string>('flutter');
  const activeNode =
    TECH_NODES.find((n) => n.id === activeId) ?? TECH_NODES[0];

  const isLight = theme === 'light';
  const activeColor = isLight ? activeNode.lightColor : activeNode.darkColor;

  return (
    <div
      className="visual-stage tech-stage"
      aria-label={
        locale === 'vi'
          ? 'Kỹ năng và công nghệ sử dụng'
          : 'Skills and technology stack'
      }
    >
      <div className="tech-ring tech-ring--outer" aria-hidden="true" />
      <div className="tech-ring tech-ring--inner" aria-hidden="true" />

      <div className="tech-core">
        <span className="tech-core__eyebrow">TECH &amp; WORKFLOW</span>
        <strong className="tech-core__name" style={{ color: activeColor }}>
          {activeNode.name}
        </strong>
        <span className="tech-core__desc">{activeNode.category[locale]}</span>
      </div>

      {TECH_NODES.map((node, index) => {
        const radiusPct = node.ring === 'inner' ? 27.5 : 41.5;
        const rad = (node.angleDeg * Math.PI) / 180;
        const leftPct = 50 + Math.cos(rad) * radiusPct;
        const topPct = 50 + Math.sin(rad) * radiusPct;
        const isActive = node.id === activeNode.id;
        const nodeColor = isLight ? node.lightColor : node.darkColor;

        return (
          <motion.button
            key={node.id}
            type="button"
            className={`tech-orbit-node tech-orbit-node--${node.ring} ${
              isActive ? 'tech-orbit-node--active' : ''
            }`}
            style={{
              left: `${leftPct}%`,
              top: `${topPct}%`,
              borderColor: isActive ? nodeColor : undefined,
              boxShadow: isActive
                ? `0 0 0 3px ${nodeColor}26, var(--card-shadow)`
                : undefined,
            }}
            initial={
              reducedMotion
                ? { x: '-50%', y: '-50%', opacity: 1, scale: 1 }
                : { x: '-50%', y: '-50%', opacity: 0, scale: 0.6 }
            }
            animate={{
              x: '-50%',
              y: '-50%',
              opacity: 1,
              scale: isActive ? 1.12 : 1,
            }}
            whileTap={reducedMotion ? undefined : { scale: 0.94 }}
            transition={{
              duration: reducedMotion ? 0.01 : 0.35,
              delay: reducedMotion ? 0 : index * 0.035,
            }}
            onMouseEnter={() => setActiveId(node.id)}
            onFocus={() => setActiveId(node.id)}
            onClick={() => setActiveId(node.id)}
            aria-label={`${node.name}: ${node.category[locale]}`}
            title={node.name}
          >
            {node.renderIcon(nodeColor, node.ring === 'inner' ? 29 : 26)}
          </motion.button>
        );
      })}

      <div className="tech-stage__hint" aria-hidden="true">
        {locale === 'vi'
          ? 'Chạm hoặc di chuột vào icon để xem kỹ năng'
          : 'Hover or tap an icon to inspect stack'}
      </div>
    </div>
  );
}
