import type { Metadata } from "next";
import { ContactCta } from "@/components/ContactCta";
import { Reveal } from "@/components/Reveal";
import {
  IconCalendar,
  IconFlask,
  IconSchool,
  IconShield,
} from "@/components/Icons";
import { milestones } from "@/lib/data";

const milestoneIcons = [IconCalendar, IconFlask, IconSchool, IconShield];

export const metadata: Metadata = {
  title: "성장 · 인증",
  description:
    "2025년 설립부터 연구개발전담부서, 중진공 청년창업사관학교, 벤처기업 인증까지. 시모파트너스의 성장 여정.",
};

export default function GrowthPage() {
  return (
    <>
      <section className="relative overflow-hidden mesh">
        <div className="aurora" aria-hidden />
        <div className="dot-grid pointer-events-none absolute inset-0 opacity-50" />
        <div className="orb orb-a" aria-hidden />
        <div className="mx-auto flex min-h-[88svh] max-w-[1320px] flex-col justify-end px-5 pb-20 pt-36 md:px-8">
          <p className="font-mono text-[11px] tracking-[0.32em] text-gold uppercase">
            Growth & Credentials
          </p>
          <h1 className="mt-6 max-w-4xl font-serif text-[32px] leading-[1.15] text-ivory sm:text-[44px] md:text-[72px]">
            아직 초반이다.
            <br />
            <span className="text-gold">그게 우리 강점이다.</span>
          </h1>
          <p className="mt-8 max-w-xl text-[16px] leading-8 text-ivory-dim">
            2025년 8월에 법인을 세웠습니다. 그 다음 해, 연구개발전담부서와
            청년창업사관학교, 벤처기업 인증이 연달아 따라왔습니다.
            자랑이 아니라 속도의 기록입니다.
          </p>
        </div>
      </section>

      <section className="border-y border-line">
        <div className="mx-auto max-w-[1320px] px-5 py-24 md:px-8 md:py-32">
          <Reveal>
            <p className="font-mono text-[11px] tracking-[0.28em] text-gold uppercase">
              Timeline
            </p>
            <h2 className="mt-4 font-serif text-[34px] text-ivory md:text-[44px]">
              이정표
            </h2>
          </Reveal>

          <ol className="relative mt-16 space-y-0">
            {milestones.map((m, i) => (
              <Reveal key={m.date} delay={(Math.min(i, 3) as 0 | 1 | 2 | 3)}>
                <li className="grid gap-6 border-t border-line py-12 md:grid-cols-12 md:gap-10">
                  <div className="md:col-span-3">
                    <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/10 text-gold">
                      {(() => {
                        const Icon = milestoneIcons[i] ?? IconCalendar;
                        return <Icon className="h-5 w-5" />;
                      })()}
                    </span>
                    <p className="font-mono text-[13px] tracking-[0.18em] text-gold">
                      {m.date}
                    </p>
                    <p className="mt-2 font-mono text-[10px] tracking-[0.22em] text-stone uppercase">
                      {m.label}
                    </p>
                  </div>
                  <div className="md:col-span-9">
                    <h3 className="font-serif text-[28px] text-ivory md:text-[34px]">
                      {m.title}
                    </h3>
                    <p className="mt-4 max-w-2xl text-[15px] leading-8 text-stone">
                      {m.desc}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
            <li className="border-t border-dashed border-line-strong py-12">
              <p className="font-mono text-[13px] tracking-[0.18em] text-stone">
                NEXT —
              </p>
              <p className="mt-3 font-serif text-[24px] text-ivory-dim">
                비어 있는 칸이 더 많습니다.
              </p>
            </li>
          </ol>
        </div>
      </section>

      <section className="bg-bg-2">
        <div className="mx-auto max-w-[1320px] px-5 py-24 md:px-8">
          <Reveal>
            <p className="font-mono text-[11px] tracking-[0.28em] text-gold uppercase">
              Certificates
            </p>
            <h2 className="mt-4 font-serif text-[34px] text-ivory">인증 · 지정</h2>
            <p className="mt-4 max-w-xl text-[15px] leading-7 text-stone">
              외부에서 확인한 네 장의 기록입니다. 다음에 걸릴 액자가 더 있습니다.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {milestones.map((m, i) => (
              <Reveal key={m.title} delay={(Math.min(i, 3) as 0 | 1 | 2 | 3)}>
                <article className="relative overflow-hidden border border-gold/25 bg-bg p-8 md:p-10">
                  <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rotate-45 border border-gold/15" />
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gold/10 text-gold">
                        {(() => {
                          const Icon = milestoneIcons[i] ?? IconCalendar;
                          return <Icon className="h-5 w-5" />;
                        })()}
                      </span>
                      <p className="font-mono text-[11px] tracking-[0.2em] text-gold uppercase">
                        {m.label}
                      </p>
                    </span>
                    <span className="font-mono text-[11px] text-stone">{m.date}</span>
                  </div>
                  <h3 className="mt-10 font-serif text-[26px] leading-snug text-ivory md:text-[30px]">
                    {m.title}
                  </h3>
                  <div className="mt-8 gold-rule" />
                  <p className="mt-6 text-[13px] leading-7 text-stone">
                    주식회사 시모파트너스 · SYMOPARTNERS
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden">
        <div className="mesh absolute inset-0" />
        <div className="relative mx-auto max-w-[1320px] px-5 py-32 md:px-8 md:py-44">
          <Reveal>
            <p className="font-mono text-[11px] tracking-[0.32em] text-gold uppercase">
              Manifesto
            </p>
            <p className="mt-8 max-w-4xl font-serif text-[28px] leading-[1.25] text-ivory sm:text-[40px] md:text-[68px]">
              이제 시작한다.
              <br />
              <span className="text-gold">
                우리의 끝은
                <br />
                아무도 모른다.
              </span>
            </p>
            <p className="mt-10 max-w-lg text-[15px] leading-8 text-stone">
              설립, 연구개발, 청년창업사관학교, 벤처 인증.
              이 네 칸은 도착이 아니라 출발 신호입니다.
              시모파트너스는 꾸준히, 더 멀리 갑니다.
            </p>
          </Reveal>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
