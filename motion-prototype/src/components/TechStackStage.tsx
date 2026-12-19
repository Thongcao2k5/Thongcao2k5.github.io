import { useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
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
  color: string;
  ring: 'inner' | 'outer';
  angleDeg: number;
  icon: ReactNode;
}

const TECH_NODES: TechNode[] = [
  // Inner Ring — 4 Core Pillars (45° diagonal symmetry)
  {
    id: 'flutter',
    name: 'Flutter',
    category: { vi: 'Ứng dụng di động đa nền tảng', en: 'Cross-Platform Mobile App' },
    color: '#38BDF8',
    ring: 'inner',
    angleDeg: -135,
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
        <path d="M14.3 2L4 12.3L7.2 15.5L20.7 2H14.3Z" fill="#38BDF8" />
        <path d="M14.3 11.4L8.8 16.9L14.3 22.4H20.7L15.2 16.9L20.7 11.4H14.3Z" fill="#0284C7" />
        <path d="M8.8 16.9L12 13.7L15.2 16.9L12 20.1L8.8 16.9Z" fill="#7DD3FC" />
      </svg>
    ),
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: { vi: 'Express REST API & Realtime', en: 'Express REST API & Realtime' },
    color: '#22C55E',
    ring: 'inner',
    angleDeg: -45,
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
        <path
          d="M12 2.2L20.5 7.1V16.9L12 21.8L3.5 16.9V7.1L12 2.2Z"
          fill="#22C55E"
          fillOpacity="0.18"
          stroke="#22C55E"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <text
          x="12"
          y="15"
          textAnchor="middle"
          fontSize="8.5"
          fontWeight="700"
          fontFamily="monospace"
          fill="#22C55E"
        >
          JS
        </text>
      </svg>
    ),
  },
  {
    id: 'dotnet',
    name: 'ASP.NET Core',
    category: { vi: 'Hệ thống MVC & EF Core 9', en: '.NET 9 MVC & EF Core' },
    color: '#A78BFA',
    ring: 'inner',
    angleDeg: 45,
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
        <rect x="2.5" y="4.5" width="19" height="15" rx="4" fill="#7C3AED" fillOpacity="0.2" stroke="#A78BFA" strokeWidth="1.6" />
        <text
          x="12"
          y="14.5"
          textAnchor="middle"
          fontSize="7.4"
          fontWeight="700"
          fontFamily="sans-serif"
          fill="#A78BFA"
        >
          .NET
        </text>
      </svg>
    ),
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: { vi: 'Cơ sở dữ liệu & Migration', en: 'Relational DB & Migrations' },
    color: '#60A5FA',
    ring: 'inner',
    angleDeg: 135,
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
        <ellipse cx="12" cy="6.5" rx="7.5" ry="3.2" fill="#60A5FA" fillOpacity="0.24" stroke="#60A5FA" strokeWidth="1.6" />
        <path d="M4.5 6.5V17.5C4.5 19.3 7.9 20.7 12 20.7C16.1 20.7 19.5 19.3 19.5 17.5V6.5" stroke="#60A5FA" strokeWidth="1.6" />
        <path d="M4.5 12C4.5 13.8 7.9 15.2 12 15.2C16.1 15.2 19.5 13.8 19.5 12" stroke="#60A5FA" strokeWidth="1.4" />
      </svg>
    ),
  },

  // Outer Ring — 8 Ecosystem & Workflow Icons (staggered 22.5° from inner ring)
  {
    id: 'react',
    name: 'React',
    category: { vi: 'Giao diện Web tương tác', en: 'Interactive Web UI' },
    color: '#22D3EE',
    ring: 'outer',
    angleDeg: -112.5,
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
        <circle cx="12" cy="12" r="2.1" fill="#22D3EE" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#22D3EE" strokeWidth="1.4" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#22D3EE" strokeWidth="1.4" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#22D3EE" strokeWidth="1.4" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: { vi: 'Mã nguồn an toàn kiểu', en: 'Type-Safe Application Code' },
    color: '#3B82F6',
    ring: 'outer',
    angleDeg: -67.5,
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
        <rect x="3" y="3" width="18" height="18" rx="4" fill="#2563EB" />
        <text
          x="12.5"
          y="16.2"
          textAnchor="middle"
          fontSize="9.5"
          fontWeight="700"
          fontFamily="sans-serif"
          fill="#FFFFFF"
        >
          TS
        </text>
      </svg>
    ),
  },
  {
    id: 'prisma',
    name: 'Prisma ORM',
    category: { vi: 'Schema & Truy vấn dữ liệu', en: 'Schema & Typed Queries' },
    color: '#14B8A6',
    ring: 'outer',
    angleDeg: -22.5,
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
        <path
          d="M12.6 3.2L4.8 16.5L11.8 20.6L19.4 16.8L12.6 3.2Z"
          stroke="#14B8A6"
          strokeWidth="1.7"
          strokeLinejoin="round"
          fill="#14B8A6"
          fillOpacity="0.18"
        />
        <path d="M12.6 3.2L11.8 20.6" stroke="#14B8A6" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    id: 'sqlserver',
    name: 'SQL Server',
    category: { vi: 'Cơ sở dữ liệu doanh nghiệp', en: 'Enterprise SQL Database' },
    color: '#F43F5E',
    ring: 'outer',
    angleDeg: 22.5,
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
        <rect x="3.5" y="4" width="17" height="16" rx="3.5" fill="#E11D48" fillOpacity="0.16" stroke="#F43F5E" strokeWidth="1.5" />
        <text
          x="12"
          y="14.6"
          textAnchor="middle"
          fontSize="7.5"
          fontWeight="700"
          fontFamily="monospace"
          fill="#F43F5E"
        >
          SQL
        </text>
      </svg>
    ),
  },
  {
    id: 'vite',
    name: 'Vite',
    category: { vi: 'Build & Triển khai nhanh', en: 'Fast Build & Deployment' },
    color: '#FBBF24',
    ring: 'outer',
    angleDeg: 67.5,
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
        <path
          d="M13.2 2.5L5.5 13.4H11.5L10.3 21.5L18.5 10.6H12.4L13.2 2.5Z"
          fill="#FBBF24"
          stroke="#F59E0B"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'figma',
    name: 'Figma',
    category: { vi: 'Thiết kế UI/UX & Prototype', en: 'UI/UX Design & Prototyping' },
    color: '#F472B6',
    ring: 'outer',
    angleDeg: 112.5,
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
        <path d="M9 3.5H12V9H9C7.3 9 6 7.8 6 6.25C6 4.7 7.3 3.5 9 3.5Z" fill="#F24E1E" />
        <path d="M12 3.5H15C16.7 3.5 18 4.7 18 6.25C18 7.8 16.7 9 15 9H12V3.5Z" fill="#FF7262" />
        <path d="M9 9H12V14.5H9C7.3 14.5 6 13.3 6 11.75C6 10.2 7.3 9 9 9Z" fill="#A259FF" />
        <circle cx="15" cy="11.75" r="2.75" fill="#1ABCFE" />
        <path d="M9 14.5H12V17.25C12 18.8 10.7 20 9 20C7.3 20 6 18.8 6 17.25C6 15.7 7.3 14.5 9 14.5Z" fill="#0ACF83" />
      </svg>
    ),
  },
  {
    id: 'jira',
    name: 'Jira · Scrum',
    category: { vi: 'Quản lý Sprint & Agile', en: 'Sprint & Agile Tracking' },
    color: '#3B82F6',
    ring: 'outer',
    angleDeg: 157.5,
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
        <path d="M19.5 4.2H11.2C11.2 6.5 13 8.3 15.3 8.3H17V10C17 12.3 18.8 14.1 21.1 14.1V5.8C21.1 4.9 20.4 4.2 19.5 4.2Z" fill="#2684FF" />
        <path d="M15.4 8.3H7.1C7.1 10.6 8.9 12.4 11.2 12.4H12.9V14.1C12.9 16.4 14.7 18.2 17 18.2V9.9C17 9 16.3 8.3 15.4 8.3Z" fill="#0052CC" />
        <path d="M11.3 12.4H3C3 14.7 4.8 16.5 7.1 16.5H8.8V18.2C8.8 20.5 10.6 22.3 12.9 22.3V14C12.9 13.1 12.2 12.4 11.3 12.4Z" fill="#4C9AFF" />
      </svg>
    ),
  },
  {
    id: 'github',
    name: 'GitHub',
    category: { vi: 'Git Flow & Pull Request', en: 'Git Flow & Collaboration' },
    color: '#E2E8F0',
    ring: 'outer',
    angleDeg: 202.5,
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.97 10.97 0 0 1 5.76 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.42.36.79 1.06.79 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
      </svg>
    ),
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

  return (
    <div
      className="visual-stage tech-stage"
      aria-label={
        locale === 'vi'
          ? 'Kỹ năng và công nghệ sử dụng'
          : 'Skills and technology stack'
      }
    >
      {/* Subtle orbital rings */}
      <div className="tech-ring tech-ring--outer" aria-hidden="true" />
      <div className="tech-ring tech-ring--inner" aria-hidden="true" />

      {/* Center Core Readout */}
      <div className="tech-core">
        <span className="tech-core__eyebrow">
          {locale === 'vi' ? 'TECH & WORKFLOW' : 'TECH & WORKFLOW'}
        </span>
        <strong
          className="tech-core__name"
          style={{
            color:
              activeNode.id === 'github'
                ? isLight
                  ? '#0B1220'
                  : '#F3F5F8'
                : isLight && activeNode.color === '#22D3EE'
                ? '#0369A1'
                : activeNode.color,
          }}
        >
          {activeNode.name}
        </strong>
        <span className="tech-core__desc">{activeNode.category[locale]}</span>
      </div>

      {/* Positioned Icon Constellation */}
      {TECH_NODES.map((node, index) => {
        const radiusPct = node.ring === 'inner' ? 28 : 42.5;
        const rad = (node.angleDeg * Math.PI) / 180;
        const leftPct = 50 + Math.cos(rad) * radiusPct;
        const topPct = 50 + Math.sin(rad) * radiusPct;
        const isActive = node.id === activeNode.id;

        const nodeColor =
          node.id === 'github'
            ? isLight
              ? '#0B1220'
              : '#F3F5F8'
            : node.color;

        return (
          <motion.button
            key={node.id}
            type="button"
            className={`tech-orbit-node ${
              isActive ? 'tech-orbit-node--active' : ''
            }`}
            style={{
              left: `${leftPct}%`,
              top: `${topPct}%`,
              color: nodeColor,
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
            {node.icon}
          </motion.button>
        );
      })}

      {/* Bottom hint pill */}
      <div className="tech-stage__hint" aria-hidden="true">
        {locale === 'vi'
          ? 'Chạm hoặc di chuột vào icon để xem kỹ năng'
          : 'Hover or tap an icon to inspect stack'}
      </div>
    </div>
  );
}
