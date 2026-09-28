import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { ContactCta } from "@/components/ContactCta";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "종합광고대행사",
  description:
    "시모파트너스 종합광고대행사 — 전략, 브랜딩, 디지털, 오프라인, 퍼포먼스까지 한 팀에서.",
};

const services = [
  {
    no: "01",
    t: "전략 · 캠페인",
    d: "대상, 메시지, 채널을 현장 데이터 위에서 잡습니다. 감이 아니라 납부·문의·전환을 봅니다.",
  },
  {
    no: "02",
    t: "브랜딩 · 아이덴티티",
    d: "조합·단지·시행사의 이름을 정리합니다. 로고부터 안내문 톤까지 한 얼굴로.",
  },
  {
    no: "03",
    t: "디지털 광고",
    d: "검색, 메타, 유튜브, 배너. 분양과 모집 시점에 맞춰 예산을 움직입니다.",
  },
  {
    no: "04",
    t: "오프라인 · 인쇄",
    d: "현수막, 안내문, 브로슈어, 우편물. 발송 대행과 디자인부가 같은 일정으로 붙습니다.",
  },
  {
    no: "05",
    t: "퍼포먼스 · 리포트",
    d: "집행이 끝나면 숫자로 남깁니다. 다음 캠페인의 입찰가가 됩니다.",
  },
  {
    no: "06",
    t: "콘텐츠 운영",
    d: "홈페이지, 공지, SNS, 품이음 이벤트를 한 캘린더에서 굴립니다.",
  },
];

export default function AdvertisingPage() {
  return (
    <>
      <PageHero
        kicker="Advertising Agency"
        title="현장을 바깥에"
        titleAccent="설득하는 일."
        desc="종합광고대행사로서 전략부터 집행, 인쇄, 리포트까지 한 회사에서 닫습니다. 플랫폼이 아는 현장을, 광고가 그대로 이야기합니다."
      />

      <section className="mx-auto max-w-[1320px] px-5 py-24 md:px-8">
        <div className="grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="font-mono text-[11px] tracking-[0.28em] text-gold uppercase">
              Why us
            </p>
            <h2 className="mt-4 font-serif text-[34px] leading-tight text-ivory md:text-[44px]">
              광고 회사와
              <br />
              운영 회사가 같습니다.
            </h2>
          </Reveal>
          <Reveal delay={1} className="lg:col-span-7 text-[16px] leading-8 text-ivory-dim">
            <div className="relative mb-10 h-56 overflow-hidden rounded-[24px] md:h-72">
              <Image
                src="/placeholder.jpg"
                alt="캠페인 기획 현장"
                fill
                sizes="(min-width: 1024px) 640px, 100vw"
                className="object-cover"
              />
            </div>
            <p>
              일반적인 대행사는 현장을 모릅니다. 시모는 상담 이력과 납부, 민원
              온도를 이미 가지고 있습니다. 그래서 카피가 허공이 아니라 실제
              조합원·고객의 질문에 닿습니다.
            </p>
            <p className="mt-6">
              분양 모집, 조합 신뢰 회복, 납부 독려, 브랜드 리뉴얼 —
              목적이 달라져도 실행 테이블은 하나입니다.
            </p>
          </Reveal>
        </div>

        <div className="mt-20 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.t} delay={(Math.min(i, 4) as 0 | 1 | 2 | 3 | 4)}>
              <article className="h-full border border-line bg-bg-2 p-8">
                <p className="font-mono text-[11px] text-gold">{s.no}</p>
                <h3 className="mt-6 font-serif text-[26px] text-ivory">{s.t}</h3>
                <p className="mt-4 text-[14px] leading-7 text-stone">{s.d}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-bg-2">
        <div className="mx-auto max-w-[1320px] px-5 py-24 md:px-8">
          <Reveal>
            <p className="font-mono text-[11px] tracking-[0.28em] text-gold uppercase">
              Process
            </p>
            <h2 className="mt-4 font-serif text-[34px] text-ivory">일하는 순서</h2>
          </Reveal>
          <ol className="mt-14 grid gap-8 md:grid-cols-4">
            {[
              ["01 진단", "현장 데이터와 목표를 맞춥니다."],
              ["02 기획", "메시지, 매체, 예산을 한 장에 올립니다."],
              ["03 제작·집행", "디자인·영상·광고를 같은 톤으로 내보냅니다."],
              ["04 측정", "문의, 방문, 납부, 이탈을 다음 액션으로 바꿉니다."],
            ].map(([t, d], i) => (
              <Reveal key={t} delay={(Math.min(i, 3) as 0 | 1 | 2 | 3)}>
                <li>
                  <p className="font-serif text-[22px] text-gold">{t}</p>
                  <p className="mt-3 text-[14px] leading-7 text-stone">{d}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
