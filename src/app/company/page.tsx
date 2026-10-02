import type { Metadata } from "next";
import Image from "next/image";
import { Nanum_Pen_Script } from "next/font/google";
import { company } from "@/lib/data";

const sign = Nanum_Pen_Script({
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Company",
  description: "주식회사 시모파트너스 대표 인사말.",
};

export default function CompanyHistoryPage() {
  return (
    <div className="bg-white">
      <section className="relative mt-20">
        <Image
          src="/컴퍼니배너.png"
          unoptimized
          alt="시모파트너스 컴퍼니 배너"
          width={2172}
          height={724}
          loading="eager"
          className="h-auto w-full"
          sizes="100vw"
        />
        <div className="bg-white px-5 py-8 lg:absolute lg:inset-0 lg:flex lg:items-center lg:bg-transparent lg:px-0 lg:py-0">
          <div className="mx-auto w-full max-w-[1320px] lg:px-8 lg:pt-10">
          <div className="max-w-[560px]">
            <p className="text-[10px] font-semibold tracking-[0.14em] text-[#2451d6] sm:text-[12px] md:text-[14px]">
              PEOPLE × IDEAS × EXECUTION
            </p>
            <p className="mt-2 text-[26px] leading-[1.15] font-bold tracking-tight text-[#111827] sm:text-[34px] md:mt-3 md:text-[44px] lg:text-[52px]">
              시모파트너스를
              <br />
              소개합니다
            </p>
            <p className="mt-4 max-w-[560px] text-[15px] leading-7 text-[#4b5568] sm:text-[17px] md:mt-5 md:text-[20px] md:leading-8">
              시모파트너스는 일상을 더 편리하고 가치있게 만드는
              <br className="hidden sm:block" />
              실용적인 플랫폼을 기획하고, 개발하고, 운영하는 회사입니다.
            </p>
          </div>
          </div>
        </div>
      </section>
      <section id="greeting" className="scroll-mt-28">
        <div className="mx-auto max-w-[1320px] px-5 py-16 md:px-8 md:py-20">
          <h1 className="text-[32px] font-bold tracking-tight text-ivory md:text-[40px]">
            대표 인사말
          </h1>
          <div className="mt-8 grid items-center gap-8 border border-line px-4 py-6 md:mt-10 md:py-8 md:pr-14 md:pl-10 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-16">
            <div className="text-center">
              <Image
                src="/대표사진.png"
                unoptimized
                alt="대표이사 최대한"
                width={1056}
                height={1423}
                className="mx-auto h-auto w-full max-w-[260px] lg:max-w-none"
              />
              <p className="mt-3 text-[20px] font-semibold tracking-tight text-ivory md:text-[22px]">
                대표이사 {company.ceo}
              </p>
            </div>
            <div className="text-[16px] leading-8 text-ivory-dim sm:text-[18px] md:-translate-y-4 md:text-[24px] md:leading-[1.9]">
              <div className="space-y-5 md:mt-16 md:space-y-6">
                <p>안녕하십니까. 주식회사 시모파트너스 대표 {company.ceo}입니다.</p>
                <p>
                  시모파트너스는 IT 개발을 기반으로 한 플랫폼 회사입니다. 조합 및
                  민간임대주택 사업을 비롯한 다양한 영역에서 자체 개발한 IT 플랫폼이
                  회사의 심장 역할을 하고, 당사만의 노하우로 CS 회원관리 용역을 통해
                  각 현장에 생기를 불어넣습니다.
                </p>
                <p>
                  우리는 단순히 일을 대행하지 않습니다. 플랫폼으로 관리하고, 데이터로
                  판단하며, 최적의 솔루션을 제공하는 방식으로 일합니다.
                </p>
              </div>
              <p className="mt-10 flex items-center justify-end gap-3 text-ivory md:mt-[38px]">
                <span className="text-[20px] font-semibold md:text-[22px]">대표이사</span>
                <span className={`${sign.className} text-[46px] leading-none md:text-[54px]`}>
                  {company.ceo}
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
