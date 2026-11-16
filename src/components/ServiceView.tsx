import Image from "next/image";
import { ProcessSection } from "@/components/ProcessSection";
import { Reveal } from "@/components/Reveal";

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

      <ProcessSection />
    </div>
  );
}
