import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ContactCta } from "@/components/ContactCta";
import { Reveal } from "@/components/Reveal";
import { company } from "@/lib/data";

export const metadata: Metadata = {
  title: "Career",
  description:
    "시모파트너스와 함께 플랫폼과 현장을 만들 사람을 찾습니다.",
};

const openings = [
  {
    team: "IT / WEB",
    title: "프로덕트 엔지니어",
    d: "두르미온과 시모PMS를 직접 만듭니다. 현장이 쓰는 화면을 설계하고 배포합니다.",
  },
  {
    team: "TM",
    title: "전문 상담 · 운영",
    d: "조합원·회원 상담, 해지방어, 납부 안내. 데이터 위에서 사람과 대화합니다.",
  },
  {
    team: "디자인",
    title: "브랜드 · 콘텐츠 디자이너",
    d: "현장 사이트, 안내문, 광고 비주얼. 제품과 캠페인의 얼굴을 맞춥니다.",
  },
];

export default function CareerPage() {
  return (
    <>
      <PageHero
        kicker="Career"
        title="이제 시작하는 회사에"
        titleAccent="같이 이정표를 찍을 사람."
        desc="설립 다음 해에 연구전담, 청년창업사관학교, 벤처 인증이 연달아 왔습니다. 다음 칸은 아직 비어 있습니다."
      />

      <section className="mx-auto max-w-[1320px] px-5 py-24 md:px-8">
        <Reveal>
          <p className="font-mono text-[11px] tracking-[0.28em] text-gold uppercase">
            Open roles
          </p>
          <h2 className="mt-4 font-serif text-[34px] text-ivory md:text-[44px]">
            지금 찾는 역할
          </h2>
        </Reveal>
        <div className="mt-14 divide-y divide-line border-y border-line">
          {openings.map((o, i) => (
            <Reveal key={o.title} delay={(Math.min(i, 3) as 0 | 1 | 2 | 3)}>
              <article className="grid gap-4 py-10 md:grid-cols-12 md:items-baseline">
                <p className="font-mono text-[11px] text-gold md:col-span-3">
                  {o.team}
                </p>
                <div className="md:col-span-6">
                  <h3 className="font-serif text-[26px] text-ivory">{o.title}</h3>
                  <p className="mt-3 text-[15px] leading-7 text-stone">{o.d}</p>
                </div>
                <div className="md:col-span-3 md:justify-self-end">
                  <a
                    href={`mailto:${company.email}?subject=${encodeURIComponent(`[채용] ${o.title}`)}`}
                    className="text-[14px] text-gold link-line"
                  >
                    지원하기
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10">
          <p className="text-[15px] leading-7 text-stone">
            공고에 없는 역할도 열어 둡니다.{" "}
            <Link href="/contact" className="text-gold link-line">
              문의하기
            </Link>
            로 이력과 하고 싶은 일을 보내 주세요.
          </p>
        </Reveal>
      </section>

      <ContactCta />
    </>
  );
}
