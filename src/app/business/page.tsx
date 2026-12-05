import type { Metadata } from "next";
import Image from "next/image";
import { IconArrowUpRight } from "@/components/Icons";
import { PlatformSitePreview } from "@/components/PlatformSitePreview";
import { products } from "@/lib/data";

export const metadata: Metadata = {
  title: "Business",
  description:
    "두르미온, 조합원24, 편해지니, 품이음, 붕붕이 — 시모파트너스가 직접 운영하는 자체 플랫폼.",
};

const cardStats: Record<
  string,
  readonly { label: string; value: string }[]
> = {
  pyeonhaejini: [
    { label: "상담 응답", value: "10분" },
    { label: "전담 매니저", value: "1:1" },
    { label: "반응형 제작", value: "100%" },
  ],
  pumieum: [
    { label: "제작 시간", value: "1분" },
    { label: "시작 비용", value: "0원" },
  ],
  boongboong: [
    { label: "제공 계산기", value: "7종" },
    { label: "법령 기준", value: "2026년" },
    { label: "이용 요금", value: "무료" },
  ],
};

/** 카드 아래쪽 수치 줄이 들어갈 자리 (수치가 있는 카드만) */
const STATS_SPACE = "pb-24 sm:pb-28 lg:pb-32";

export default function BusinessPage() {
  return (
    <div className="galaxy-bg relative mt-20 min-h-[calc(100dvh-80px)]">
      <div className="galaxy-dust" aria-hidden />
      <div className="galaxy-dust-far" aria-hidden />
      <div className="galaxy-dust-float" aria-hidden />
      <section className="relative">
        <div className="relative z-10 mx-auto grid max-w-[1320px] items-center gap-6 px-5 pt-10 pb-8 md:px-8 md:pt-12 md:pb-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-12">
          <div className="mt-6 max-w-[600px] md:mt-8">
            <h1 className="hero-in text-[38px] font-bold leading-[1.22] tracking-tight text-white md:text-[52px]">
              SYMO가 직접
              <br />
              운영하는 <span className="text-[#9eb6ff]">플랫폼</span>
            </h1>
            <p className="hero-in hero-d2 mt-5 max-w-[620px] text-[18px] leading-[1.9] text-[#c5d0e6] md:text-[20px]">
              SYMO PARTNERS는 다양한 분야의 아이디어를 직접
              <br className="hidden md:block" />
              기획하고, 개발하고, 운영하는 서비스 기업입니다.
              <br className="hidden md:block" />
              실제 사용자의 경험 속에서 더 나은 가치를 만들어갑니다.
            </p>
          </div>
          <div className="hero-in hero-d3 relative mx-auto w-full max-w-[560px] lg:ml-auto lg:mr-0">
            <Image
              src="/비즈니스 배너.png"
              unoptimized
              alt="SYMO PARTNERS 비즈니스 배너"
              width={1200}
              height={800}
              loading="eager"
              className="mx-auto h-auto max-h-[280px] w-full object-contain md:max-h-[320px]"
              sizes="(min-width: 1024px) 560px, 100vw"
            />
          </div>
        </div>
      </section>

      <section id="platforms" className="relative scroll-mt-24">
        <div className="relative z-10 mx-auto max-w-[1320px] px-5 pt-12 pb-20 md:px-8 md:pt-16">
          <div className="flex flex-col gap-14">
            {products.map((p, i) => {
              const stats = cardStats[p.slug] ?? [];
              const hasStats = stats.length > 0;
              const textRight = i % 2 === 0;
              return (
                <article
                  key={p.slug}
                  className={`service-rise grid items-stretch overflow-hidden border border-white/15 bg-white/[0.04] ${
                    textRight
                      ? "lg:grid-cols-[minmax(0,1.45fr)_minmax(280px,1fr)]"
                      : "lg:grid-cols-[minmax(280px,1fr)_minmax(0,1.45fr)]"
                  }`}
                  style={{ animationDelay: `${i * 90}ms` }}
                >
                  <PlatformSitePreview
                    src={p.embedSrc}
                    url={p.url}
                    title={p.name}
                    eager={i < 2}
                    className={textRight ? "lg:order-1" : "lg:order-2"}
                  />
                  <div
                    className={`relative flex flex-col justify-center p-5 sm:p-6 lg:p-10 ${
                      hasStats ? STATS_SPACE : ""
                    } ${textRight ? "lg:order-2" : "lg:order-1"}`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-[28px] font-bold tracking-tight text-white md:text-[32px]">
                          {p.name}
                        </h3>
                        <a
                          href={p.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${p.name} 사이트 바로가기`}
                          className="inline-flex shrink-0 text-white transition hover:text-[#9eb6ff]"
                        >
                          <IconArrowUpRight className="h-8 w-8" />
                        </a>
                      </div>
                      <p className="mt-1 text-[12px] font-medium tracking-[0.12em] text-white/45 uppercase">
                        {p.nameEn}
                      </p>
                      <p className="mt-4 text-[16px] font-semibold leading-7 text-white/90 sm:text-[18px] sm:leading-8">
                        {p.oneLiner}
                      </p>
                      <p className="mt-2 text-[16px] leading-8 text-[#c5d0e6]">{p.summary}</p>
                    </div>
                    {hasStats && (
                      <dl
                        className="absolute inset-x-4 bottom-4 grid gap-1 text-center sm:inset-x-6 sm:bottom-6 lg:inset-x-10 lg:bottom-8"
                        style={{ gridTemplateColumns: `repeat(${stats.length}, minmax(0, 1fr))` }}
                      >
                        {stats.map((stat) => (
                          <div key={stat.label}>
                            <dt className="text-[11px] text-white/45 sm:text-[13px]">{stat.label}</dt>
                            <dd className="mt-1 text-[16px] font-bold tracking-tight text-white sm:text-[22px]">
                              {stat.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
