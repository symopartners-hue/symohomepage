import Image from "next/image";
import Link from "next/link";
import { IconArrow, IconArrowUpRight } from "@/components/Icons";
import { ProcessSection } from "@/components/ProcessSection";
import { Reveal } from "@/components/Reveal";

const projects = [
  {
    title: "부동산 실거래 플랫폼",
    desc: "지도 기반 실매물 서비스 개발",
    image: "/placeholder.jpg",
  },
  {
    title: "브랜드 홍보 영상",
    desc: "브랜드 필름 기획 · 촬영 · 편집",
    image: "/placeholder.jpg",
    play: true,
  },
  {
    title: "SNS 퍼포먼스 마케팅",
    desc: "인스타그램 광고 운영",
    image: "/placeholder.jpg",
  },
  {
    title: "브랜드 리브랜딩",
    desc: "브랜드 CI · 패키지 · 상세페이지",
    image: "/placeholder.jpg",
  },
  {
    title: "조합 관리 시스템",
    desc: "회원·납부·현장 데이터 통합 개발",
    image: "/placeholder.jpg",
  },
  {
    title: "모델하우스 투어 영상",
    desc: "공간 촬영 · 편집 · 숏폼 제작",
    image: "/placeholder.jpg",
    play: true,
  },
  {
    title: "분양 모집 캠페인",
    desc: "메타 · 유튜브 성과형 광고 운영",
    image: "/placeholder.jpg",
  },
  {
    title: "단지 안내 브로슈어",
    desc: "인쇄물 · 상세페이지 디자인",
    image: "/placeholder.jpg",
  },
] as const;

export function ServiceView() {
  return (
    <div className="bg-white">
      <section className="relative mx-auto max-w-[1320px] px-5 pt-12 pb-6 md:px-8 md:pt-16 md:pb-8">
        <Reveal>
          <div>
            <p className="text-[13px] font-semibold tracking-[0.18em] text-gold uppercase">
              Our Service
            </p>
            <h2 className="mt-0.5 text-[28px] font-bold leading-tight tracking-tight text-ivory md:text-[40px]">
              SYMO의 아웃소싱 서비스
            </h2>
            <p className="mt-1 text-[15px] leading-6 text-stone md:text-[16px]">
              각 분야의 전문가와 함께, 최고의 결과를 만들어갑니다.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-5 gap-1.5 sm:gap-3 lg:gap-5">
          {[
            { src: "/개발외주.png", alt: "개발 외주" },
            { src: "/영상외주.png", alt: "영상 외주" },
            { src: "/마케팅외주.png", alt: "마케팅 외주" },
            { src: "/브랜딩외주.png", alt: "브랜딩 · 디자인 외주" },
            { src: "/CS외주.png", alt: "CS 외주" },
          ].map((card, i) => (
            <div
              key={card.src}
              className="service-rise group relative overflow-hidden rounded-[12px]"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <Image
                src={card.src}
                alt={card.alt}
                width={984}
                height={1263}
                unoptimized
                className="h-auto w-full object-contain"
                sizes="(min-width: 1024px) 240px, 20vw"
              />
              <span className="service-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 group-hover:opacity-100" />
            </div>
          ))}
        </div>
      </section>

      <section id="works" className="bg-white">
        <div className="mx-auto max-w-[1320px] px-5 pt-8 pb-12 md:px-8 md:pt-12 md:pb-16">
          <Reveal>
            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-[13px] font-semibold tracking-[0.18em] text-gold uppercase">
                  Project
                </p>
                <h2 className="mt-0.5 text-[28px] font-bold leading-tight tracking-tight text-ivory md:text-[40px]">
                  외주 진행 사례
                </h2>
                <p className="mt-1 text-[15px] leading-6 text-stone md:text-[16px]">
                  SYMO와 함께한 다양한 프로젝트를 만나보세요.
                </p>
              </div>
              <Link
                href="/works"
                className="inline-flex shrink-0 items-center gap-1.5 text-[14px] font-semibold text-gold transition hover:opacity-80"
              >
                프로젝트 더보기
                <IconArrow className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {projects.map((p, i) => (
              <Reveal key={p.title} delay={(Math.min(i, 4) as 0 | 1 | 2 | 3 | 4)}>
                <article className="group flex flex-col overflow-hidden rounded-[10px] border border-line bg-white shadow-[0_8px_24px_rgba(17,24,39,0.06)] transition duration-500 hover:-translate-y-1.5 hover:shadow-[0_16px_36px_rgba(59,110,255,0.12)]">
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#f3f5f8]">
                    <Image
                      src={p.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 300px, 50vw"
                      className="object-cover"
                    />
                    {"play" in p && p.play ? (
                      <span className="absolute inset-0 flex items-center justify-center">
                        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-ivory shadow-md">
                          <svg
                            viewBox="0 0 24 24"
                            className="h-5 w-5 translate-x-0.5"
                            fill="currentColor"
                            aria-hidden
                          >
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </span>
                      </span>
                    ) : null}
                  </div>
                  <div className="flex items-center justify-between gap-3 p-4">
                    <div>
                      <h3 className="text-[17px] font-bold tracking-tight text-ivory">
                        {p.title}
                      </h3>
                      <p className="mt-1 text-[13px] leading-5 text-stone">
                        {p.desc}
                      </p>
                    </div>
                    <span className="shrink-0 text-stone transition group-hover:text-gold">
                      <IconArrowUpRight className="h-5 w-5" />
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ProcessSection />
    </div>
  );
}
