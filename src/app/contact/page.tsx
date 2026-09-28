import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";
import { company } from "@/lib/data";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "문의하기",
  description: "시모파트너스 무료 상담 신청. 24시간 내 응답.",
};

function IconPhone({ className = "h-6 w-6 shrink-0" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      aria-hidden
      preserveAspectRatio="xMidYMid meet"
    >
      <path
        d="M8.5 4.5h2.2l1.1 3.2-1.4 1.1a11 11 0 0 0 4.8 4.8l1.1-1.4 3.2 1.1v2.2c0 .8-.6 1.5-1.4 1.6A15.5 15.5 0 0 1 6.9 5.9c.1-.8.8-1.4 1.6-1.4Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconMail({ className = "h-6 w-6 shrink-0" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      aria-hidden
      preserveAspectRatio="xMidYMid meet"
    >
      <rect
        x="3.5"
        y="5.5"
        width="17"
        height="13"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="m4.5 7.5 7.5 5.5 7.5-5.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconPin({ className = "h-6 w-6 shrink-0" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      aria-hidden
      preserveAspectRatio="xMidYMid meet"
    >
      <path
        d="M12 21s6-5.2 6-10.2A6 6 0 1 0 6 10.8C6 15.8 12 21 12 21Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="10.5" r="2.2" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function IconClock({ className = "h-6 w-6 shrink-0" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      aria-hidden
      preserveAspectRatio="xMidYMid meet"
    >
      <circle cx="12" cy="12" r="8.25" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M12 8v4.5l3 2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconChat({ className = "h-[18px] w-[18px] shrink-0" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      aria-hidden
      preserveAspectRatio="xMidYMid meet"
    >
      <path
        d="M21 11.5a8.5 8.5 0 0 1-9.3 8.45L6 21l1.2-3.6A8.5 8.5 0 1 1 21 11.5Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconGear({ className = "h-[18px] w-[18px] shrink-0" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      aria-hidden
      preserveAspectRatio="xMidYMid meet"
    >
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M12 2.8v2.2M12 19v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.8 12h2.2M19 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconTrain({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
      <rect
        x="5"
        y="3.5"
        width="14"
        height="13"
        rx="3"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M5 12h14M9 16.5 7.5 20.5M15 16.5l1.5 4M8.5 8.5h7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconBus({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
      <rect
        x="4.5"
        y="3.5"
        width="15"
        height="14"
        rx="3"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M4.5 11h15M8 17.5v2.5M16 17.5v2.5M8 14h.01M16 14h.01"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconCar({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
      <path
        d="M4 14.5h16l-1.4-4.2A2 2 0 0 0 16.7 9H7.3a2 2 0 0 0-1.9 1.3L4 14.5Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M4 14.5v3.5h2.5M20 14.5v3.5h-2.5M7.5 17.5h9"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="7.5" cy="14.5" r="1.2" fill="currentColor" />
      <circle cx="16.5" cy="14.5" r="1.2" fill="currentColor" />
    </svg>
  );
}

const chips: { label: string; icon: ReactNode }[] = [
  { label: "무료 초기 상담", icon: <IconChat /> },
  { label: "맞춤 솔루션 제안", icon: <IconGear /> },
  {
    label: "24시간 내 답변 (영업일 기준)",
    icon: <IconClock className="h-[18px] w-[18px] shrink-0" />,
  },
];

const contacts = [
  {
    icon: <IconPhone />,
    title: "1688-6077(직통)  /  010-3212-0822(개발)",
    href: "tel:1688-6077",
    sub: "언제나 친절하게!",
  },
  {
    icon: <IconMail />,
    title: company.email,
    href: `mailto:${company.email}`,
    sub: "언제든지 편하게 문의주세요.",
  },
  {
    icon: <IconPin />,
    title: company.address,
    href: "",
    sub: "시모파트너스",
  },
  {
    icon: <IconClock />,
    title: "영업시간 : 연중무휴",
    href: "",
    sub: "언제든 열려있습니다.",
  },
] as const;

const access = [
  { icon: <IconTrain />, text: company.subway },
  { icon: <IconBus />, text: "암사역 정류장 하차 후 도보 5분" },
  { icon: <IconCar />, text: "건물 내 주차장 (방문 시 사전 안내)" },
];

export default function ContactPage() {
  return (
    <>
      <section className="relative mt-20 overflow-hidden border-b border-line mesh">
        <div className="aurora" aria-hidden />
        {/* right-side overlapping soft circles */}
        <div
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[62%] md:block"
          aria-hidden
        >
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 900 480"
            fill="none"
            preserveAspectRatio="xMaxYMid slice"
          >
            <defs>
              <radialGradient id="cCloudFillA" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(147,197,253,0.22)" />
                <stop offset="70%" stopColor="rgba(191,219,254,0.08)" />
                <stop offset="100%" stopColor="rgba(191,219,254,0)" />
              </radialGradient>
              <radialGradient id="cCloudFillB" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(186,230,253,0.26)" />
                <stop offset="65%" stopColor="rgba(224,242,254,0.1)" />
                <stop offset="100%" stopColor="rgba(224,242,254,0)" />
              </radialGradient>
              <radialGradient id="cCloudFillC" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(255,255,255,0.5)" />
                <stop offset="55%" stopColor="rgba(239,246,255,0.16)" />
                <stop offset="100%" stopColor="rgba(239,246,255,0)" />
              </radialGradient>
            </defs>
            {/* filled soft discs */}
            <circle
              className="cloud-drift cloud-d1"
              cx="720"
              cy="60"
              r="280"
              fill="url(#cCloudFillA)"
            />
            <circle
              className="cloud-drift-alt cloud-d2"
              cx="560"
              cy="420"
              r="300"
              fill="url(#cCloudFillB)"
            />
            <circle
              className="cloud-drift cloud-d3"
              cx="820"
              cy="280"
              r="220"
              fill="url(#cCloudFillC)"
            />
            <circle
              className="cloud-drift-alt cloud-d4"
              cx="480"
              cy="180"
              r="200"
              fill="url(#cCloudFillA)"
              opacity="0.7"
            />
            {/* crisp overlapping ring outlines */}
            <circle
              className="cloud-drift cloud-d2"
              cx="620"
              cy="250"
              r="210"
              stroke="rgba(96,165,250,0.5)"
              strokeWidth="1.6"
            />
            <circle
              className="cloud-drift-alt cloud-d1"
              cx="700"
              cy="180"
              r="250"
              stroke="rgba(125,180,255,0.45)"
              strokeWidth="1.5"
            />
            <circle
              className="cloud-drift cloud-d5"
              cx="540"
              cy="320"
              r="230"
              stroke="rgba(147,197,253,0.48)"
              strokeWidth="1.5"
            />
            <circle
              className="cloud-drift-alt cloud-d3"
              cx="780"
              cy="340"
              r="190"
              stroke="rgba(59,130,246,0.38)"
              strokeWidth="1.4"
            />
            <circle
              className="cloud-drift cloud-d4"
              cx="480"
              cy="80"
              r="170"
              stroke="rgba(186,230,253,0.45)"
              strokeWidth="1.3"
            />
          </svg>
        </div>

        <div className="relative z-10 mx-auto max-w-[1320px] px-5 pt-14 pb-10 md:px-8 md:pt-16 md:pb-12">
          <div className="min-w-0 max-w-3xl">
            <p className="hero-in text-[13px] font-semibold tracking-[0.2em] text-gold uppercase">
              JUST CALL ME
            </p>
            <h1 className="hero-in hero-d1 mt-3 text-[34px] font-bold leading-[1.25] tracking-tight text-ivory md:text-[48px]">
              지금 바로 전화주세요.
            </h1>
            <p className="hero-in hero-d2 mt-4 max-w-xl text-[15px] leading-7 text-stone md:text-[16px]">
              가장 적절한 값에 높은 퀄리티와 빠른 속도로 최적의 솔루션을 제안합니다.
              <br />
              접수 후 1시간 내 담당자가 연락드립니다.
            </p>
            <div className="hero-in hero-d3 mt-8 flex flex-wrap gap-2.5">
              {chips.map((c) => (
                <span
                  key={c.label}
                  className="inline-flex items-center gap-2.5 rounded-[8px] border border-gold/20 bg-white px-4 py-2.5 text-[14px] font-semibold leading-none text-ivory shadow-[0_6px_18px_rgba(59,110,255,0.12)]"
                >
                  <span className="inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center text-gold">
                    {c.icon}
                  </span>
                  <span className="leading-none">{c.label}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-[1320px] items-stretch gap-10 px-5 py-14 md:px-8 md:py-16 lg:grid-cols-12 lg:gap-12">
          <div className="flex h-full flex-col lg:col-span-5">
            <Reveal>
              <p className="text-[12px] font-semibold tracking-[0.18em] text-gold uppercase">
                CONTACT
              </p>
              <h2 className="mt-2 text-[26px] font-bold tracking-tight text-ivory md:text-[30px]">
                연락처 · 오시는 길
              </h2>
              <p className="mt-3 text-[14px] leading-6 text-stone">
                고민하지 마세요.
                <br />
                작성하기 귀찮으시면 바로 전화주세요.
              </p>
            </Reveal>

            <Reveal delay={1}>
              <ul className="mt-8 divide-y divide-[#e5e7eb] border-y border-[#e5e7eb]">
                {contacts.map((c) => (
                  <li key={c.title} className="flex items-start gap-3.5 py-5">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center text-gold">
                      {c.icon}
                    </span>
                    <div className="min-w-0">
                      {c.href ? (
                        <a
                          href={c.href}
                          className="block cursor-default text-[16px] font-bold text-ivory no-underline md:text-[17px]"
                        >
                          {c.title}
                        </a>
                      ) : (
                        <p className="text-[15px] font-bold leading-6 text-ivory md:text-[16px]">
                          {c.title}
                        </p>
                      )}
                      <p className="mt-0.5 text-[13px] leading-5 text-stone">
                        {c.sub}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={2} className="mt-auto pt-8">
              <div className="relative overflow-hidden bg-gold px-5 py-5">
                <IconPin className="pointer-events-none absolute -right-1 -bottom-2 h-24 w-24 text-white/15" />
                <ul className="relative space-y-3.5">
                  {access.map((a) => (
                    <li
                      key={a.text}
                      className="flex items-center gap-3.5 text-[16px] font-medium leading-6 text-white md:text-[17px]"
                    >
                      <span className="shrink-0 text-white [&_svg]:h-6 [&_svg]:w-6">
                        {a.icon}
                      </span>
                      {a.text}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal className="h-full">
              <div className="flex h-full flex-col rounded-[18px] border border-line bg-white p-6 shadow-[0_18px_48px_rgba(17,24,39,0.07)] md:p-8">
                <h2 className="text-[26px] font-bold tracking-tight text-ivory md:text-[30px]">
                  상담 신청
                </h2>
                <div className="mt-7 flex flex-1 flex-col">
                  <ContactForm />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
