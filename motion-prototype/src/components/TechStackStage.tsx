import { useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import {
  siBootstrap,
  siCloudflare,
  siDocker,
  siDotnet,
  siFigma,
  siFirebase,
  siFlutter,
  siFlydotio,
  siGithub,
  siJira,
  siNodedotjs,
  siPostgresql,
  siPrisma,
  siReact,
  siRender,
  siSupabase,
  siSwagger,
  siTailwindcss,
  siTidb,
  siTypescript,
  siVercel,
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
  // Inner Ring — 8 Core Engineering Stack
  {
    id: 'flutter',
    name: 'Flutter',
    category: { vi: 'Ứng dụng di động đa nền tảng', en: 'Cross-Platform Mobile App' },
    darkColor: '#38BDF8',
    lightColor: '#02569B',
    ring: 'inner',
    renderIcon: (c, s) => <BrandSvg icon={siFlutter} color={c} size={s} />,
  },
  {
    id: 'react',
    name: 'React',
    category: { vi: 'Giao diện Web tương tác', en: 'Interactive Web UI' },
    darkColor: '#61DAFB',
    lightColor: '#0284C7',
    ring: 'inner',
    renderIcon: (c, s) => <BrandSvg icon={siReact} color={c} size={s} />,
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: { vi: 'Mã nguồn an toàn kiểu', en: 'Type-Safe Application Code' },
    darkColor: '#3B82F6',
    lightColor: '#3178C6',
    ring: 'inner',
    renderIcon: (c, s) => <BrandSvg icon={siTypescript} color={c} size={s} />,
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: { vi: 'Express REST API & Realtime', en: 'Express REST API & Realtime' },
    darkColor: '#5FA04E',
    lightColor: '#3C873A',
    ring: 'inner',
    renderIcon: (c, s) => <BrandSvg icon={siNodedotjs} color={c} size={s} />,
  },
  {
    id: 'dotnet',
    name: 'ASP.NET Core',
    category: { vi: 'Hệ thống MVC & EF Core 9', en: '.NET 9 MVC & EF Core' },
    darkColor: '#A78BFA',
    lightColor: '#512BD4',
    ring: 'inner',
    renderIcon: (c, s) => <BrandSvg icon={siDotnet} color={c} size={s} />,
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: { vi: 'Cơ sở dữ liệu & Migration', en: 'Relational DB & Migrations' },
    darkColor: '#60A5FA',
    lightColor: '#336791',
    ring: 'inner',
    renderIcon: (c, s) => <BrandSvg icon={siPostgresql} color={c} size={s} />,
  },
  {
    id: 'docker',
    name: 'Docker',
    category: { vi: 'Container & Docker Compose', en: 'Containers & Compose' },
    darkColor: '#60A5FA',
    lightColor: '#2496ED',
    ring: 'inner',
    renderIcon: (c, s) => <BrandSvg icon={siDocker} color={c} size={s} />,
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: { vi: 'Utility-First Styling', en: 'Utility-First UI Styling' },
    darkColor: '#22D3EE',
    lightColor: '#0284C7',
    ring: 'inner',
    renderIcon: (c, s) => <BrandSvg icon={siTailwindcss} color={c} size={s} />,
  },

  // Outer Ring — 15 Cloud, BaaS, Database, API & Workflow Tools
  {
    id: 'vite',
    name: 'Vite',
    category: { vi: 'Build & Bundler hiện đại', en: 'Modern Build & Bundler' },
    darkColor: '#A78BFA',
    lightColor: '#7C3AED',
    ring: 'outer',
    renderIcon: (c, s) => <BrandSvg icon={siVite} color={c} size={s} />,
  },
  {
    id: 'bootstrap',
    name: 'Bootstrap 5',
    category: { vi: 'Giao diện Admin Dashboard', en: 'Admin Dashboard UI' },
    darkColor: '#A78BFA',
    lightColor: '#7952B3',
    ring: 'outer',
    renderIcon: (c, s) => <BrandSvg icon={siBootstrap} color={c} size={s} />,
  },
  {
    id: 'prisma',
    name: 'Prisma ORM',
    category: { vi: 'Schema & Truy vấn dữ liệu', en: 'Schema & Typed Queries' },
    darkColor: '#F3F5F8',
    lightColor: '#2D3748',
    ring: 'outer',
    renderIcon: (c, s) => <BrandSvg icon={siPrisma} color={c} size={s} />,
  },
  {
    id: 'swagger',
    name: 'Swagger / OpenAPI',
    category: { vi: 'Tài liệu & Kiểm thử API', en: 'API Docs & Testing' },
    darkColor: '#85EA2D',
    lightColor: '#4D7C0F',
    ring: 'outer',
    renderIcon: (c, s) => <BrandSvg icon={siSwagger} color={c} size={s} />,
  },
  {
    id: 'sqlserver',
    name: 'SQL Server',
    category: { vi: 'Cơ sở dữ liệu doanh nghiệp', en: 'Enterprise SQL Database' },
    darkColor: '#F87171',
    lightColor: '#DC2626',
    ring: 'outer',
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
    id: 'tidb',
    name: 'TiDB',
    category: { vi: 'Distributed SQL Cloud DB', en: 'Distributed SQL Cloud DB' },
    darkColor: '#F87171',
    lightColor: '#DC150B',
    ring: 'outer',
    renderIcon: (c, s) => <BrandSvg icon={siTidb} color={c} size={s} />,
  },
  {
    id: 'supabase',
    name: 'Supabase',
    category: { vi: 'Postgres BaaS & Storage', en: 'Postgres BaaS & Storage' },
    darkColor: '#3FCF8E',
    lightColor: '#059669',
    ring: 'outer',
    renderIcon: (c, s) => <BrandSvg icon={siSupabase} color={c} size={s} />,
  },
  {
    id: 'firebase',
    name: 'Firebase',
    category: { vi: 'Auth, Push & Realtime BaaS', en: 'Auth, Push & Realtime BaaS' },
    darkColor: '#FF8A00',
    lightColor: '#DD2C00',
    ring: 'outer',
    renderIcon: (c, s) => <BrandSvg icon={siFirebase} color={c} size={s} />,
  },
  {
    id: 'vercel',
    name: 'Vercel',
    category: { vi: 'Triển khai Frontend & Edge', en: 'Frontend & Edge Deployment' },
    darkColor: '#F3F5F8',
    lightColor: '#0B1220',
    ring: 'outer',
    renderIcon: (c, s) => <BrandSvg icon={siVercel} color={c} size={s} />,
  },
  {
    id: 'cloudflare',
    name: 'Cloudflare',
    category: { vi: 'Pages, CDN & Tunnel', en: 'Pages, CDN & Tunnel' },
    darkColor: '#F38020',
    lightColor: '#EA580C',
    ring: 'outer',
    renderIcon: (c, s) => <BrandSvg icon={siCloudflare} color={c} size={s} />,
  },
  {
    id: 'render',
    name: 'Render',
    category: { vi: 'Cloud Hosting cho Backend API', en: 'Backend API Cloud Hosting' },
    darkColor: '#F3F5F8',
    lightColor: '#0B1220',
    ring: 'outer',
    renderIcon: (c, s) => <BrandSvg icon={siRender} color={c} size={s} />,
  },
  {
    id: 'flyio',
    name: 'Fly.io',
    category: { vi: 'Edge Container & App Cloud', en: 'Edge Container & App Cloud' },
    darkColor: '#A78BFA',
    lightColor: '#7C3AED',
    ring: 'outer',
    renderIcon: (c, s) => <BrandSvg icon={siFlydotio} color={c} size={s} />,
  },
  {
    id: 'figma',
    name: 'Figma',
    category: { vi: 'Thiết kế UI/UX & Prototype', en: 'UI/UX Design & Prototyping' },
    darkColor: '#F24E1E',
    lightColor: '#F24E1E',
    ring: 'outer',
    renderIcon: (c, s) => <BrandSvg icon={siFigma} color={c} size={s} />,
  },
  {
    id: 'jira',
    name: 'Jira · Scrum',
    category: { vi: 'Quản lý Sprint & Agile', en: 'Sprint & Agile Tracking' },
    darkColor: '#3B82F6',
    lightColor: '#0052CC',
    ring: 'outer',
    renderIcon: (c, s) => <BrandSvg icon={siJira} color={c} size={s} />,
  },
  {
    id: 'github',
    name: 'GitHub',
    category: { vi: 'Git Flow & Pull Request', en: 'Git Flow & Collaboration' },
    darkColor: '#F3F5F8',
    lightColor: '#181717',
    ring: 'outer',
    renderIcon: (c, s) => <BrandSvg icon={siGithub} color={c} size={s} />,
  },
];

const INNER_NODES = TECH_NODES.filter((n) => n.ring === 'inner');
const OUTER_NODES = TECH_NODES.filter((n) => n.ring === 'outer');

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

  const renderOrbitGroup = (nodes: TechNode[], ring: 'inner' | 'outer') => {
    const radiusPct = ring === 'inner' ? 27 : 42.5;
    const baseOffset = ring === 'inner' ? 0 : INNER_NODES.length;
    const stepDeg = 360 / nodes.length;
    const startDeg = ring === 'inner' ? -90 : -90 + stepDeg / 2;

    return (
      <div
        className={`tech-orbit-carrier tech-orbit-carrier--${ring}`}
        aria-hidden="false"
      >
        {nodes.map((node, idx) => {
          const angleDeg = startDeg + idx * stepDeg;
          const rad = (angleDeg * Math.PI) / 180;
          const leftPct = 50 + Math.cos(rad) * radiusPct;
          const topPct = 50 + Math.sin(rad) * radiusPct;
          const isActive = node.id === activeNode.id;
          const nodeColor = isLight ? node.lightColor : node.darkColor;

          return (
            <div
              key={node.id}
              className="tech-orbit-slot"
              style={{ left: `${leftPct}%`, top: `${topPct}%` }}
            >
              <div className={`tech-orbit-upright tech-orbit-upright--${ring}`}>
                <motion.button
                  type="button"
                  className={`tech-orbit-node tech-orbit-node--${ring} ${
                    isActive ? 'tech-orbit-node--active' : ''
                  }`}
                  style={{
                    borderColor: isActive ? nodeColor : undefined,
                    boxShadow: isActive
                      ? `0 0 0 3px ${nodeColor}26, var(--card-shadow)`
                      : undefined,
                  }}
                  initial={
                    reducedMotion
                      ? { opacity: 1, scale: 1 }
                      : { opacity: 0, scale: 0.6 }
                  }
                  animate={{
                    opacity: 1,
                    scale: isActive ? 1.12 : 1,
                  }}
                  whileTap={reducedMotion ? undefined : { scale: 0.94 }}
                  transition={{
                    duration: reducedMotion ? 0.01 : 0.35,
                    delay: reducedMotion ? 0 : (baseOffset + idx) * 0.02,
                  }}
                  onMouseEnter={() => setActiveId(node.id)}
                  onFocus={() => setActiveId(node.id)}
                  onClick={() => setActiveId(node.id)}
                  aria-label={`${node.name}: ${node.category[locale]}`}
                  title={node.name}
                >
                  {node.renderIcon(nodeColor, ring === 'inner' ? 25 : 22)}
                </motion.button>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div
      className={`visual-stage tech-stage ${
        reducedMotion ? 'tech-stage--reduced' : ''
      }`}
      aria-label={
        locale === 'vi'
          ? 'Kỹ năng, công nghệ và nền tảng cloud sử dụng'
          : 'Skills, technology stack, and cloud platforms'
      }
    >
      <div className="tech-sun-halo" aria-hidden="true" />
      <div className="tech-ring tech-ring--outer" aria-hidden="true" />
      <div className="tech-ring tech-ring--inner" aria-hidden="true" />

      <div className="tech-core">
        <span className="tech-core__eyebrow">TECH &amp; CLOUD</span>
        <strong className="tech-core__name" style={{ color: activeColor }}>
          {activeNode.name}
        </strong>
        <span className="tech-core__desc">{activeNode.category[locale]}</span>
      </div>

      {renderOrbitGroup(INNER_NODES, 'inner')}
      {renderOrbitGroup(OUTER_NODES, 'outer')}
    </div>
  );
}
