"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { IconArrow } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";

function GradIcon({ id, children }: { id: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" aria-hidden>
      <defs>
        <linearGradient id={id} x1="3" y1="2" x2="20" y2="22">
          <stop stopColor="#4f7cff" />
          <stop offset="1" stopColor="#6b5cff" />
        </linearGradient>
      </defs>
      {children}
    </svg>
  );
}

const bubbleIcon = (
  <svg viewBox="0 0 24 24" className="h-10 w-10" fill="none" aria-hidden>
    <defs>
      <linearGradient id="pBubbleSoft" x1="6" y1="3" x2="16" y2="18">
        <stop stopColor="#ffffff" />
        <stop offset="1" stopColor="#e8eefc" />
      </linearGradient>
      <filter id="pBubbleSh" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow
          dx="0"
          dy="1.2"
          stdDeviation="1"
          floodColor="#4f7cff"
          floodOpacity="0.22"
        />
      </filter>
    </defs>
    <path
      fill="url(#pBubbleSoft)"
      filter="url(#pBubbleSh)"
      d="M17.2 4.2H6.8C5.25 4.2 4 5.45 4 7v5.4c0 1.55 1.25 2.8 2.8 2.8h.5l1.7 2.2c.35.45 1.05.2 1.05-.35v-1.85h7.15c1.55 0 2.8-1.25 2.8-2.8V7c0-1.55-1.25-2.8-2.8-2.8Z"
    />
    <circle cx="8.2" cy="9.7" r="1.15" fill="#1f2937" />
    <circle cx="12" cy="9.7" r="1.15" fill="#1f2937" />
    <circle cx="15.8" cy="9.7" r="1.15" fill="#1f2937" />
  </svg>
);

const docIcon = (
  <GradIcon id="pDoc">
    <path
      fill="url(#pDoc)"
      d="M7 3.5h7.2L17.5 7v13.2c0 .7-.6 1.3-1.3 1.3H7c-.7 0-1.3-.6-1.3-1.3V4.8c0-.7.6-1.3 1.3-1.3Z"
    />
    <path fill="#fff" opacity="0.9" d="M14.2 3.5V7h3.3L14.2 3.5Z" />
    <path
      stroke="#fff"
      strokeWidth="1.5"
      strokeLinecap="round"
      d="M8.3 11h7M8.3 14h7M8.3 17h4.5"
    />
  </GradIcon>
);

const gearIcon = (
  <GradIcon id="pGear">
    <path
      fill="url(#pGear)"
      d="M19.4 13.1c.05-.36.1-.73.1-1.1s-.05-.74-.1-1.1l2.05-1.6a.49.49 0 0 0 .12-.62l-1.95-3.38a.5.5 0 0 0-.6-.22l-2.42.97a8.1 8.1 0 0 0-1.9-1.1L14.4 2.6a.5.5 0 0 0-.5-.4h-3.9a.5.5 0 0 0-.5.4l-.37 2.55a8.1 8.1 0 0 0-1.9 1.1l-2.42-.97a.5.5 0 0 0-.6.22L1.86 8.88a.49.49 0 0 0 .12.62l2.05 1.6c-.05.36-.1.73-.1 1.1s.05.74.1 1.1l-2.05 1.6a.49.49 0 0 0-.12.62l1.95 3.38c.13.23.4.32.63.22l2.42-.97c.58.45 1.22.82 1.9 1.1l.37 2.55c.04.24.25.4.5.4h3.9c.24 0 .46-.16.5-.4l.37-2.55c.68-.28 1.32-.65 1.9-1.1l2.42.97c.23.1.5 0 .63-.22l1.95-3.38a.49.49 0 0 0-.12-.62l-2.05-1.6ZM12 15.5A3.5 3.5 0 1 1 12 8.5a3.5 3.5 0 0 1 0 7Z"
    />
    <circle cx="12" cy="12" r="2.1" fill="#fff" />
  </GradIcon>
);

const searchIcon = (
  <GradIcon id="pSearch">
    <circle cx="10.5" cy="10.5" r="6.2" fill="url(#pSearch)" />
    <circle cx="10.5" cy="10.5" r="3.4" fill="#fff" />
    <path
      d="M15.2 15.2 20.4 20.4"
      stroke="url(#pSearch)"
      strokeWidth="3.2"
      strokeLinecap="round"
    />
  </GradIcon>
);

const partyIcon = (
  <span className="text-[28px] leading-none" aria-hidden>
    🎉
  </span>
);

type Step = { no: string; title: string; desc: string; icon: ReactNode };
type CategoryId = "dev" | "video" | "marketing" | "branding" | "cs";

const categoryTheme: Record<
  CategoryId,
  {
    accent: string;
    accentSoft: string;
    softBg: string;
    shadow: string;
    line: string;
  }
> = {
  dev: {
    accent: "#3b82f6",
    accentSoft: "#60a5fa",
    softBg: "#ebf4ff",
    shadow: "rgba(59,130,246,0.28)",
    line: "#d6e8ff",
  },
  video: {
    accent: "#8b5cf6",
    accentSoft: "#a78bfa",
    softBg: "#f3eeff",
    shadow: "rgba(139,92,246,0.28)",
    line: "#e4d9ff",
  },
  marketing: {
    accent: "#ec4899",
    accentSoft: "#f472b6",
    softBg: "#fff0f7",
    shadow: "rgba(236,72,153,0.28)",
    line: "#ffd6ea",
  },
  branding: {
    accent: "#f59e0b",
    accentSoft: "#fbbf24",
    softBg: "#fff8e8",
    shadow: "rgba(245,158,11,0.28)",
    line: "#ffe7b3",
  },
  cs: {
    accent: "#14b8a6",
    accentSoft: "#2dd4bf",
    softBg: "#e8faf7",
    shadow: "rgba(20,184,166,0.28)",
    line: "#b8f0e6",
  },
};

const megaphoneIcon = (
  <span className="text-[18px] leading-none" aria-hidden>
    📢
  </span>
);

const categories: {
  id: CategoryId;
  label: string;
  iconColor: string;
  icon: ReactNode;
}[] = [
  {
    id: "dev",
    label: "개발 외주",
    iconColor: "text-[#3b82f6]",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden>
        <path
          d="M9 8 5 12l4 4M15 8l4 4-4 4M13.8 5.5l-3.6 13"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "video",
    label: "영상 외주",
    iconColor: "text-[#8b5cf6]",
    icon: (
      <span className="text-[18px] leading-none" aria-hidden>
        📹
      </span>
    ),
  },
  {
    id: "marketing",
    label: "마케팅 외주",
    iconColor: "text-[#ec4899]",
    icon: megaphoneIcon,
  },
  {
    id: "branding",
    label: "브랜딩 · 디자인 외주",
    iconColor: "text-[#f59e0b]",
    icon: (
      <span className="text-[18px] leading-none" aria-hidden>
        🎨
      </span>
    ),
  },
  {
    id: "cs",
    label: "CS 외주",
    iconColor: "text-[#14b8a6]",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden>
        <path
          d="M4 13a8 8 0 0 1 16 0"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <rect
          x="2.5"
          y="13"
          width="4.5"
          height="7"
          rx="1.5"
          stroke="currentColor"
          strokeWidth="2.4"
        />
        <rect
          x="17"
          y="13"
          width="4.5"
          height="7"
          rx="1.5"
          stroke="currentColor"
          strokeWidth="2.4"
        />
        <path
          d="M21.5 17.5V19a3.5 3.5 0 0 1-3.5 3.5H13"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

const processByCategory: Record<CategoryId, Step[]> = {
  dev: [
    {
      no: "01",
      title: "상담 및 요구사항 정리",
      desc: "프로젝트 목표와 요구사항을 파악합니다.",
      icon: bubbleIcon,
    },
    {
      no: "02",
      title: "기획·범위 확정",
      desc: "기획서 작성 및 개발 범위를 확정합니다.",
      icon: docIcon,
    },
    {
      no: "03",
      title: "디자인·개발 진행",
      desc: "UX/UI 디자인과 개발을 진행합니다.",
      icon: gearIcon,
    },
    {
      no: "04",
      title: "검수 및 수정",
      desc: "테스트 후 피드백을 반영하여 수정합니다.",
      icon: searchIcon,
    },
    {
      no: "05",
      title: "오픈 및 유지보수",
      desc: "정식 오픈 후 지속적으로 관리합니다.",
      icon: partyIcon,
    },
  ],
  video: [
    {
      no: "01",
      title: "상담 및 제작 목적 확인",
      desc: "영상 목적과 활용 채널을 함께 확인합니다.",
      icon: bubbleIcon,
    },
    {
      no: "02",
      title: "콘셉트·구성안 확정",
      desc: "콘셉트와 구성안을 확정합니다.",
      icon: docIcon,
    },
    {
      no: "03",
      title: "촬영 및 소스 제작",
      desc: "촬영과 소스 제작을 진행합니다.",
      icon: gearIcon,
    },
    {
      no: "04",
      title: "편집·모션 작업",
      desc: "편집과 모션 작업을 진행합니다.",
      icon: searchIcon,
    },
    {
      no: "05",
      title: "최종 납품 및 수정",
      desc: "최종본 납품과 수정 반영을 지원합니다.",
      icon: partyIcon,
    },
  ],
  marketing: [
    {
      no: "01",
      title: "현황 및 목표 분석",
      desc: "현황을 파악하고 목표를 분석합니다.",
      icon: bubbleIcon,
    },
    {
      no: "02",
      title: "타깃·전략 수립",
      desc: "타깃 정의와 전략을 수립합니다.",
      icon: docIcon,
    },
    {
      no: "03",
      title: "콘텐츠·광고 기획",
      desc: "콘텐츠와 광고 기획을 진행합니다.",
      icon: gearIcon,
    },
    {
      no: "04",
      title: "캠페인 실행",
      desc: "캠페인을 실행하고 운영합니다.",
      icon: searchIcon,
    },
    {
      no: "05",
      title: "성과 분석 및 개선",
      desc: "성과를 분석하고 개선합니다.",
      icon: partyIcon,
    },
  ],
  branding: [
    {
      no: "01",
      title: "브랜드 방향성 분석",
      desc: "브랜드 방향성을 분석합니다.",
      icon: bubbleIcon,
    },
    {
      no: "02",
      title: "콘셉트·무드보드 설정",
      desc: "콘셉트와 무드보드를 설정합니다.",
      icon: docIcon,
    },
    {
      no: "03",
      title: "디자인 시안 제작",
      desc: "디자인 시안을 제작합니다.",
      icon: gearIcon,
    },
    {
      no: "04",
      title: "피드백 및 수정",
      desc: "피드백을 반영해 수정합니다.",
      icon: searchIcon,
    },
    {
      no: "05",
      title: "최종 디자인 납품",
      desc: "최종 디자인을 납품합니다.",
      icon: partyIcon,
    },
  ],
  cs: [
    {
      no: "01",
      title: "상담 업무 및 범위 파악",
      desc: "상담 업무와 운영 범위를 파악합니다.",
      icon: bubbleIcon,
    },
    {
      no: "02",
      title: "응대 매뉴얼 구축",
      desc: "응대 매뉴얼을 구축합니다.",
      icon: docIcon,
    },
    {
      no: "03",
      title: "상담 인력 배치·교육",
      desc: "상담 인력을 배치하고 교육합니다.",
      icon: gearIcon,
    },
    {
      no: "04",
      title: "고객 응대 운영",
      desc: "고객 응대를 운영합니다.",
      icon: searchIcon,
    },
    {
      no: "05",
      title: "상담 데이터 분석·개선",
      desc: "상담 데이터를 분석하고 개선합니다.",
      icon: partyIcon,
    },
  ],
};

export function ProcessSection() {
  const [active, setActive] = useState<CategoryId>("dev");
  const steps = processByCategory[active];
  const theme = categoryTheme[active];

  return (
    <section id="process" className="bg-white">
      <div className="mx-auto max-w-[1320px] px-5 pt-8 pb-12 md:px-8 md:pt-12 md:pb-16">
        <Reveal>
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-[13px] font-semibold tracking-[0.18em] text-gold uppercase">
                Process
              </p>
              <h2 className="mt-0.5 text-[28px] font-bold leading-tight tracking-tight text-ivory md:text-[40px]">
                외주 진행 프로세스
              </h2>
              <p className="mt-1 text-[15px] leading-6 text-stone md:text-[16px]">
                상담부터 납품까지, 투명하고 빠른 협업 흐름을 제공합니다.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-1.5 text-[14px] font-semibold text-gold transition hover:opacity-80"
            >
              프로세스 상담하기
              <IconArrow className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {categories.map((cat) => {
            const on = active === cat.id;
            const t = categoryTheme[cat.id];
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActive(cat.id)}
                className={`inline-flex w-full items-center justify-center gap-2 rounded-[10px] border px-3 py-2.5 text-[15px] font-semibold transition ${
                  on
                    ? "border-transparent text-white"
                    : "border-line bg-white text-ivory hover:border-gold/40"
                }`}
                style={
                  on
                    ? {
                        background: `linear-gradient(90deg, ${t.accent} 0%, ${t.accentSoft} 100%)`,
                        boxShadow: `0 8px 20px ${t.shadow}`,
                      }
                    : undefined
                }
              >
                <span className={on ? "text-white" : cat.iconColor}>
                  {cat.icon}
                </span>
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="relative mt-12">
          <div
            className="pointer-events-none absolute top-5 right-0 left-0 hidden h-px lg:block"
            style={{ background: theme.line }}
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
            {steps.map((step, i) => (
              <article
                key={`${active}-${step.no}`}
                className="service-rise relative flex h-full flex-col items-center rounded-[14px] border border-line bg-white px-4 pt-8 pb-6 text-center shadow-[0_10px_28px_rgba(17,24,39,0.06)]"
                style={{ animationDelay: `${i * 70}ms` }}
              >
                <span
                  className="absolute -top-3 left-1/2 z-10 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full text-[11px] font-bold text-white"
                  style={{
                    background: `linear-gradient(135deg, ${theme.accent} 0%, ${theme.accentSoft} 100%)`,
                    boxShadow: `0 4px 12px ${theme.shadow}`,
                  }}
                >
                  {step.no}
                </span>
                <div
                  className="flex h-16 w-16 items-center justify-center rounded-full"
                  style={{ background: theme.softBg }}
                >
                  {step.icon}
                </div>
                <h3 className="mt-4 text-[15px] font-bold tracking-tight text-ivory">
                  {step.title}
                </h3>
                <p className="mt-2 text-[13px] leading-5 text-stone">
                  {step.desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
