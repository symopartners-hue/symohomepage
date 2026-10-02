import Image from "next/image";
import Link from "next/link";
import { IconArrow } from "@/components/Icons";

export function ServiceBanner() {
  return (
    <section className="relative mt-20 overflow-hidden border-b border-line mesh">
      <div className="mx-auto grid max-w-[1320px] items-end gap-8 px-5 pt-14 pb-0 md:px-8 md:pt-16 lg:grid-cols-2 lg:gap-6">
        <div className="relative z-10 self-end pb-2 md:pb-4">
          <h1 className="hero-in text-[34px] font-bold leading-[1.28] tracking-tight text-ivory md:text-[46px]">
            맞는 파트너가
            <br />
            <span className="text-gold">결과의 속도</span>를 바꿉니다.
          </h1>

          <p className="hero-in hero-d2 mt-4 max-w-md text-[15px] leading-7 text-stone md:text-[16px]">
            개발 · 영상 · 마케팅 · 디자인 · CS.
            <br className="hidden sm:block" />
            분야별 전문가와 한 흐름으로 기획부터 납품까지 실행합니다.
          </p>

          <div className="hero-in hero-d3 mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="#works"
              className="inline-flex items-center gap-2 border border-line-strong bg-white/70 px-5 py-3 text-[14px] font-semibold text-ivory backdrop-blur-sm transition hover:border-gold hover:text-gold"
            >
              진행 사례 보기
            </Link>
            <Link
              href="/contact"
              className="btn-shine inline-flex items-center gap-2 bg-gold px-5 py-3 text-[14px] font-semibold text-white shadow-[0_12px_30px_rgba(59,110,255,0.32)] transition hover:-translate-y-0.5 hover:bg-gold-2"
            >
              서비스 상담하기
              <IconArrow className="h-4 w-4" />
            </Link>
          </div>

          <div className="hero-in hero-d3 mt-8 grid grid-cols-3 border-t border-line pt-5">
            {[
              { t: "200+", d: "완료 프로젝트" },
              { t: "98%", d: "재의뢰율" },
              { t: "😊", d: "평균 만족도" },
            ].map((s, i) => (
              <div
                key={s.d}
                className={`px-2 text-center sm:px-5 ${i > 0 ? "border-l border-line" : ""}`}
              >
                <p className="font-mono text-[18px] font-semibold tracking-tight text-ivory sm:text-[22px] md:text-[26px]">
                  {s.t}
                </p>
                <p className="mt-1 text-[12px] tracking-wide text-stone">{s.d}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[600px] self-end lg:ml-auto lg:mr-0">
          <Image
            src="/아이콘.png"
            alt="SYMO PARTNERS outsourcing"
            width={1600}
            height={1233}
            unoptimized
            loading="eager"
            className="no-drag mx-auto block h-auto max-h-[340px] w-full object-contain object-bottom md:max-h-[400px]"
            sizes="(min-width: 1024px) 600px, 100vw"
            draggable={false}
          />
        </div>
      </div>
    </section>
  );
}
