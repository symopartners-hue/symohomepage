import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { ContactCta } from "@/components/ContactCta";
import { Reveal } from "@/components/Reveal";
import { works } from "@/lib/data";

export const metadata: Metadata = {
  title: "레퍼런스",
  description: "시모파트너스가 운영 중인 조합·민간임대 현장과 케이스 스터디.",
};

export default function WorksPage() {
  return (
    <>
      <PageHero
        kicker="References"
        title="숫자가 아니라"
        titleAccent="현장이 증명합니다."
        desc="현재 진행 중인 주요 사업을 통해 회원·조합원 관리 노하우를 쌓고 있습니다."
      />

      <section className="mx-auto max-w-[1320px] px-5 py-20 md:px-8">
        <div className="grid gap-4 md:grid-cols-2">
          {works.map((w, i) => (
            <Reveal key={w.title} delay={(Math.min(i, 3) as 0 | 1 | 2 | 3)}>
              <article className="card-lift overflow-hidden border border-line bg-white">
                <div className="relative h-52 md:h-60">
                  <Image
                    src={w.image}
                    alt={w.title}
                    fill
                    className="object-cover"
                    sizes="(min-width: 768px) 50vw, 100vw"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-gold">
                    {w.status}
                  </span>
                </div>
                <div className="p-7">
                  <p className="font-mono text-[11px] text-stone">{w.year}</p>
                  <h2 className="mt-2 font-serif text-[26px] text-ivory md:text-[30px]">
                    {w.title}
                  </h2>
                  <p className="mt-2 text-[14px] text-stone">
                    {w.type} · {w.loc}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-6 border border-line p-8">
          <p className="font-mono text-[11px] tracking-[0.2em] text-gold uppercase">
            Also
          </p>
          <p className="mt-4 text-[16px] text-ivory-dim">
            호텔 · 레저 · 골프 등 회원제 사업장의 회원관리, 민원 해결, 해지방어도
            같은 운영 체계로 확장합니다.
          </p>
        </Reveal>
      </section>

      <section className="border-y border-line bg-bg-2">
        <div className="mx-auto max-w-[1320px] px-5 py-24 md:px-8">
          <Reveal>
            <p className="font-mono text-[11px] tracking-[0.28em] text-gold uppercase">
              Case study
            </p>
            <h2 className="mt-4 font-serif text-[34px] text-ivory">
              지역주택조합 현장
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-7 text-stone">
              실제 지역주택조합 현장에서 발생한 상황을 근거로 정리했습니다.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-10 lg:grid-cols-2">
            <div>
              <p className="font-mono text-[11px] text-stone tracking-widest">BEFORE</p>
              <ol className="mt-6 space-y-6">
                {[
                  ["반복되는 수시 민원과 대응 지연", "첫 고민은 속도였습니다. 질문은 쌓이고 답은 늦었습니다."],
                  ["불신 증가, 납부 참여율 하락", "설명이 부족해지자 납부가 먼저 흔들렸습니다."],
                  ["소송과 비용 부담", "소통 부재가 분쟁으로 번지고, 사업 집중이 어려워졌습니다."],
                ].map(([t, d], i) => (
                  <li key={t} className="border-l border-line pl-5">
                    <p className="font-mono text-[11px] text-gold">0{i + 1}</p>
                    <p className="mt-2 text-[17px] text-ivory">{t}</p>
                    <p className="mt-2 text-[14px] leading-7 text-stone">{d}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <p className="font-mono text-[11px] text-gold tracking-widest">AFTER</p>
              <ol className="mt-6 space-y-6">
                {[
                  ["민원 해소율 약 70%", "선제 아웃바운드와 전문 상담으로 쌓인 오해를 대부분 풀었습니다."],
                  ["미납자 중 약 30% 정상 납부 전환", "마음이 돌아선 기록이 자금으로 남았습니다."],
                  ["소송 포기, 사업 참여 전환", "분쟁은 줄고 시행·조합은 본업으로 돌아갔습니다."],
                ].map(([t, d], i) => (
                  <li key={t} className="border-l border-gold/50 pl-5">
                    <p className="font-mono text-[11px] text-gold">0{i + 1}</p>
                    <p className="mt-2 text-[17px] text-ivory">{t}</p>
                    <p className="mt-2 text-[14px] leading-7 text-stone">{d}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
