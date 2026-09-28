import type { ReactNode } from "react";

type IconProps = { className?: string };

function Svg({ className = "h-5 w-5", children }: IconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      {children}
    </svg>
  );
}

export function IconLayers({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M12 3 3 8l9 5 9-5-9-5Z" />
      <path d="m3 12 9 5 9-5" />
      <path d="m3 16 9 5 9-5" />
    </Svg>
  );
}

export function IconMegaphone({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M4 10v4a2 2 0 0 0 2 2h1l3 3V7L7 10H6a2 2 0 0 0-2 2Z" />
      <path d="M14 9.5c1.6.8 2.6 2 2.6 3.5s-1 2.7-2.6 3.5" />
      <path d="M17.5 7.5C20 9 21.5 11 21.5 13s-1.5 4-4 5.5" />
    </Svg>
  );
}

export function IconFilm({ className }: IconProps) {
  return (
    <Svg className={className}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M7 5v14M17 5v14M3 9h4M3 15h4M17 9h4M17 15h4" />
    </Svg>
  );
}

export function IconHeadset({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M4 13a8 8 0 0 1 16 0" />
      <rect x="3" y="13" width="4" height="7" rx="1.5" />
      <rect x="17" y="13" width="4" height="7" rx="1.5" />
      <path d="M21 17v1a3 3 0 0 1-3 3h-4" />
    </Svg>
  );
}

export function IconShield({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M12 3 5 6v6c0 4.2 2.8 7.4 7 8.5 4.2-1.1 7-4.3 7-8.5V6l-7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </Svg>
  );
}

export function IconFlask({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M9 3h6M10 3v5.2L5.4 17A3 3 0 0 0 8 21h8a3 3 0 0 0 2.6-4L14 8.2V3" />
      <path d="M8 14h8" />
    </Svg>
  );
}

export function IconSchool({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="m3 10 9-5 9 5-9 5-9-5Z" />
      <path d="M7 12.2V17c1.7 1.2 3.7 2 5 2s3.3-.8 5-2v-4.8" />
    </Svg>
  );
}

export function IconCalendar({ className }: IconProps) {
  return (
    <Svg className={className}>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </Svg>
  );
}

export function IconChart({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M4 19V5" />
      <path d="M4 19h16" />
      <path d="m7 14 4-4 3 3 5-6" />
    </Svg>
  );
}

export function IconBuilding({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M4 21V6a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v15" />
      <path d="M14 10h5a1 1 0 0 1 1 1v10" />
      <path d="M8 8h2M8 12h2M8 16h2M17 14h1M17 17h1M10 21h4" />
    </Svg>
  );
}

export function IconPulse({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M3 12h4l2-5 4 10 2-5h6" />
    </Svg>
  );
}

export function IconArrow({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </Svg>
  );
}

export function IconArrowLeft({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M19 12H5M11 6l-6 6 6 6" />
    </Svg>
  );
}

export function IconArrowUpRight({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M7 17 17 7M9 7h8v8" />
    </Svg>
  );
}

export function IconSearch({ className }: IconProps) {
  return (
    <Svg className={className}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 5 5" />
    </Svg>
  );
}

export function IconChevron({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="m6 9 6 6 6-6" />
    </Svg>
  );
}

export function IconUsers({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="3" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </Svg>
  );
}

export function IconSpark({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" />
      <circle cx="12" cy="12" r="2.4" />
    </Svg>
  );
}

export function IconPlay({ className }: IconProps) {
  return (
    <Svg className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M10 9.5v5l5-2.5-5-2.5Z" fill="currentColor" stroke="none" />
    </Svg>
  );
}

export function IconHospital({ className }: IconProps) {
  return (
    <Svg className={className}>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M12 8v8M8 12h8" />
    </Svg>
  );
}

export function IconParty({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M5 19 11 5l8 3-6 11H5Z" />
      <path d="M14 6.5c.8-1.4 2.4-2.2 4-2" />
      <path d="M16.5 9.5c1 .2 2 .8 2.6 1.8" />
    </Svg>
  );
}

export function IconUtensils({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M6 4v7M4 4v3a2 2 0 0 0 4 0V4M10 4v7M18 4v16M16 4h4v5a2 2 0 0 1-2 2h0a2 2 0 0 1-2-2V4Z" />
    </Svg>
  );
}

export function IconTeach({ className }: IconProps) {
  return (
    <Svg className={className}>
      <circle cx="12" cy="6" r="2.4" />
      <path d="M8 20v-3a4 4 0 0 1 8 0v3" />
      <path d="M4 14h4M16 14h4M5 17h3M16 17h3" />
    </Svg>
  );
}

export function IconGift({ className }: IconProps) {
  return (
    <Svg className={className}>
      <rect x="4" y="10" width="16" height="10" rx="1.5" />
      <path d="M12 10v10M4 14h16M12 10c0-2.2 1.6-4 3.4-4 1.2 0 2.1.8 2.1 2.1 0 1.8-2.2 1.9-5.5 1.9M12 10c0-2.2-1.6-4-3.4-4-1.2 0-2.1.8-2.1 2.1 0 1.8 2.2 1.9 5.5 1.9" />
    </Svg>
  );
}

export function IconCard({ className }: IconProps) {
  return (
    <Svg className={className}>
      <rect x="3" y="6" width="18" height="12" rx="2" />
      <path d="M3 10h18M7 15h4" />
    </Svg>
  );
}

export function IconWine({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M8 4h8l-1.2 7.2A4.2 4.2 0 0 1 10.6 15H9.4A4.2 4.2 0 0 1 5.2 11.2L8 4Z" />
      <path d="M12 15v5M9 20h6" />
    </Svg>
  );
}
