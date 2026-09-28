import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { ContactCta } from "@/components/ContactCta";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "영상기획 · 편집 · 제작",
  description:
    "시모파트너스 영상기획 — 분양, 조합, 브랜드 영상을 기획부터 편집까지 만듭니다.",
};

const stages = [
  {
    no: "01",
    t: "기획",
    d: "누구의 어떤 결정을 바꿀 영상인지부터 정합니다. 분양, 신뢰, 채용, 브랜드 — 목적이 스크립트를 결정합니다.",
  },
  {
    no: "02",
    t: "촬영",
    d: "현장, 인터뷰, 모델하우스, 도시 컷. 공간이 가진 온도를 과장하지 않고 담습니다.",
  },
  {
    no: "03",
    t: "편집",
    d: "리듬, 자막, 컬러, 사운드. 긴 설명 대신 남는 장면을 고릅니다.",
  },
  {
    no: "04",
    t: "모션 · 그래픽",
    d: "세대 구성, 입지, 일정처럼 말로 긴 정보를 화면 위에서 짧게 만듭니다.",
  },
];

export default function VideoPage() {
  return (
    <>
      <PageHero
        kicker="Film & Edit"
        title="이야기가 있어야"
        titleAccent="현장이 움직입니다."
        desc="영상기획 · 촬영 · 편집 · 모션. 분양관과 조합 총회, 광고 캠페인에 올라갈 영상을 한 팀에서 만듭니다."
      />

      <section className="mx-auto max-w-[1320px] px-5 py-24 md:px-8">
        <Reveal>
          <p className="font-mono text-[11px] tracking-[0.28em] text-gold uppercase">
            Studio
          </p>
          <h2 className="mt-4 max-w-2xl font-serif text-[34px] leading-tight text-ivory md:text-[44px]">
            광고 카피와 영상이
            <br />
            다른 회사가 아닙니다.
          </h2>
          <p className="mt-6 max-w-2xl text-[16px] leading-8 text-ivory-dim">
            시모의 영상은 운영 데이터와 광고 전략 위에서 시작합니다.
            예쁜 컷보다, 그 현장이 지금 해야 할 말을 고릅니다.
          </p>
          <div className="relative mt-10 h-56 overflow-hidden rounded-[24px] md:h-80">
            <Image
              src="/placeholder.jpg"
              alt="영상기획 스튜디오"
              fill
              sizes="(min-width: 1024px) 1100px, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <div className="mt-16 grid gap-px bg-line md:grid-cols-2">
          {stages.map((s, i) => (
            <Reveal key={s.t} delay={(Math.min(i, 3) as 0 | 1 | 2 | 3)}>
              <article className="min-h-[240px] bg-bg p-10">
                <p className="font-mono text-[11px] text-gold">{s.no}</p>
                <h3 className="mt-6 font-serif text-[32px] text-ivory">{s.t}</h3>
                <p className="mt-4 max-w-md text-[14px] leading-7 text-stone">{s.d}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-bg-2">
        <div className="mx-auto max-w-[1320px] px-5 py-24 md:px-8">
          <Reveal>
            <p className="font-mono text-[11px] tracking-[0.28em] text-gold uppercase">
              Formats
            </p>
            <h2 className="mt-4 font-serif text-[34px] text-ivory">만드는 형식</h2>
          </Reveal>
          <ul className="mt-12 divide-y divide-line border-y border-line">
            {[
              ["분양 · 홍보 필름", "단지와 입지를 설득하는 메인 영상"],
              ["조합 신뢰 콘텐츠", "진행 상황, 인터뷰, FAQ를 짧게"],
              ["광고 컷 · 숏폼", "유튜브, 메타, 현수막 QR로 이어지는 짧은 컷"],
              ["모션 인포그래픽", "일정, 세대, 납부, 절차를 화면으로"],
              ["행사 · 스케치", "총회, 설명회, 이벤트 아카이브"],
            ].map(([t, d]) => (
              <li
                key={t}
                className="grid gap-2 py-6 md:grid-cols-12 md:items-baseline"
              >
                <span className="font-serif text-[22px] text-ivory md:col-span-5">
                  {t}
                </span>
                <span className="text-[14px] text-stone md:col-span-7">{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
