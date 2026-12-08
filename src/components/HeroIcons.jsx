import React from 'react';

const baseProps = (size, className) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.85,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  className: `hero-icon ${className}`.trim(),
  'aria-hidden': true,
});

export function HomeIcon({ size = 16, className = '' }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M2.25 12l8.954-8.955a1.126 1.126 0 011.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
    </svg>
  );
}

export function Squares2X2Icon({ size = 16, className = '' }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
    </svg>
  );
}

export function UserIcon({ size = 16, className = '' }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
    </svg>
  );
}

export function CpuChipIcon({ size = 16, className = '' }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 19.5V21M12 3v1.5m0 15V21m3.75-18v1.5m0 15V21m-9-1.5h10.5a2.25 2.25 0 002.25-2.25V6.75a2.25 2.25 0 00-2.25-2.25H6.75A2.25 2.25 0 004.5 6.75v10.5a2.25 2.25 0 002.25 2.25zm.75-12h9v9h-9v-9z" />
    </svg>
  );
}

export function EnvelopeIcon({ size = 16, className = '' }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
    </svg>
  );
}

export function SunIcon({ size = 16, className = '' }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
    </svg>
  );
}

export function RocketLaunchIcon({ size = 18, className = '' }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
    </svg>
  );
}

export function PlayIcon({ size = 16, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={`hero-icon ${className}`.trim()} aria-hidden="true">
      <path fillRule="evenodd" d="M4.5 5.653c0-1.426 1.529-2.33 2.779-1.643l11.54 6.348c1.295.712 1.295 2.573 0 3.285L7.28 19.991c-1.25.687-2.779-.217-2.779-1.643V5.653z" clipRule="evenodd" />
    </svg>
  );
}

export function AcademicCapIcon({ size = 24, className = '' }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
    </svg>
  );
}

export function ChevronRightIcon({ size = 15, className = '' }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M8.25 4.5l7.5 7.5-7.5 7.5" />
    </svg>
  );
}

export function ArrowTopRightOnSquareIcon({ size = 14, className = '' }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
    </svg>
  );
}

export function ChatBubbleLeftRightIcon({ size = 16, className = '' }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" />
    </svg>
  );
}

export function DocumentTextIcon({ size = 16, className = '' }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
    </svg>
  );
}

export function BriefcaseIcon({ size = 16, className = '' }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0" />
    </svg>
  );
}

export function GlobeAltIcon({ size = 16, className = '' }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
    </svg>
  );
}

export function MagnifyingGlassIcon({ size = 15, className = '' }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
    </svg>
  );
}

export function LockClosedIcon({ size = 16, className = '' }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
    </svg>
  );
}

export function SpeakerWaveIcon({ size = 15, className = '' }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
    </svg>
  );
}

export function SpeakerXMarkIcon({ size = 15, className = '' }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M17.25 9.75L19.5 12m0 0l2.25 2.25M19.5 12l2.25-2.25M19.5 12l-2.25 2.25m-10.5-6l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
    </svg>
  );
}

export function CodeBracketIcon({ size = 18, className = '' }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
    </svg>
  );
}

export function SparklesIcon({ size = 18, className = '' }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" />
    </svg>
  );
}

export function FolderIcon({ size = 18, className = '' }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M2.25 12.75V12A2.25 2.25 0 014.5 9.75h15A2.25 2.25 0 0121.75 12v.75m-8.69-6.44l-2.12-2.12a1.5 1.5 0 00-1.061-.44H4.5A2.25 2.25 0 002.25 6v12a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9a2.25 2.25 0 00-2.25-2.25h-5.379a1.5 1.5 0 01-1.06-.44z" />
    </svg>
  );
}

export function CommandLineIcon({ size = 18, className = '' }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z" />
    </svg>
  );
}

export function LayersIcon({ size = 18, className = '' }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M12 2.75L2.75 7.5 12 12.25 21.25 7.5 12 2.75z" />
      <path d="M2.75 12.25L12 17l9.25-4.75" />
      <path d="M2.75 16.5L12 21.25l9.25-4.75" />
    </svg>
  );
}

export function MoonIcon({ size = 16, className = '' }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
    </svg>
  );
}

export function ChevronDownIcon({ size = 14, className = '' }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export function LaptopIcon({ size = 18, className = '' }) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="3" y="4.5" width="18" height="12" rx="2" />
      <path d="M2 19.5h20" />
    </svg>
  );
}

export function HeartPulseIcon({ size = 18, className = '' }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M19.5 12.572l-7.5 7.428-7.5-7.428A5 5 0 1112 6.006a5 5 0 117.5 6.566z" />
      <path d="M6.5 12h2.5l1.5-2.5 2 5 1.5-2.5h3.5" />
    </svg>
  );
}

export function GamepadIcon({ size = 18, className = '' }) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="2.5" y="6.5" width="19" height="11" rx="5.5" />
      <path d="M7.5 10v4M5.5 12h4" />
      <circle cx="15.5" cy="11" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="17.5" cy="13" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function TargetIcon({ size = 18, className = '' }) {
  return (
    <svg {...baseProps(size, className)}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function BookOpenIcon({ size = 18, className = '' }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
    </svg>
  );
}

export function RefreshArrowsIcon({ size = 18, className = '' }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M4.5 12a7.5 7.5 0 0112.9-5.2L19.5 9M19.5 4.5V9H15" />
      <path d="M19.5 12a7.5 7.5 0 01-12.9 5.2L4.5 15M4.5 19.5V15H9" />
    </svg>
  );
}

export function BotIcon({ size = 18, className = '' }) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="4" y="7" width="16" height="12" rx="3" />
      <path d="M12 3v4M9 12.5h.01M15 12.5h.01M9.5 16h5" />
      <path d="M2 12h2M20 12h2" />
    </svg>
  );
}

export function ScissorsIcon({ size = 18, className = '' }) {
  return (
    <svg {...baseProps(size, className)}>
      <circle cx="6" cy="6" r="2.5" />
      <circle cx="6" cy="18" r="2.5" />
      <path d="M8.12 8.12L19 19M8.12 15.88L19 5" />
    </svg>
  );
}

export function ChartBarIcon({ size = 18, className = '' }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M4 20V14M9.5 20V9M15 20V12M20.5 20V5" strokeWidth="2.4" />
    </svg>
  );
}

export function SoccerBallIcon({ size = 18, className = '' }) {
  return (
    <svg {...baseProps(size, className)}>
      <circle cx="12" cy="12" r="9" />
      <polygon points="12,8 15.5,10.5 14.2,14.5 9.8,14.5 8.5,10.5" />
      <path d="M12 3v5M20.5 9.5l-5 1M17.5 19l-3.3-4.5M6.5 19l3.3-4.5M3.5 9.5l5 1" />
    </svg>
  );
}

export function SwordsIcon({ size = 18, className = '' }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M14.5 17.5L3 6V3h3l11.5 11.5M13 19l6-6M16 16l4 4M19 21l2-2" />
      <path d="M9.5 17.5L21 6V3h-3L6.5 14.5M11 19l-6-6M8 16l-4 4M5 21l-2-2" />
    </svg>
  );
}

export function PizzaIcon({ size = 18, className = '' }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M12 3L3 20c5.5 2 12.5 2 18 0L12 3z" />
      <path d="M4.8 16.8c4.5 1.5 9.9 1.5 14.4 0" />
      <circle cx="11.5" cy="11" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="14" cy="14" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="9.5" cy="14.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function StorefrontIcon({ size = 18, className = '' }) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M3 9l1.5-5h15L21 9M3 9v1.5a2.5 2.5 0 005 0V9m0 1.5a2.5 2.5 0 005 0V9m0 1.5a2.5 2.5 0 005 0V9m0 1.5a2.5 2.5 0 003-2.45" />
      <path d="M4.5 13v7h15v-7M9.5 20v-4.5h5V20" />
    </svg>
  );
}
