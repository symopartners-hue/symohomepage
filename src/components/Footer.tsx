"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { LegalDialog } from "@/components/LegalDialog";
import { Logo } from "./Logo";
import { company } from "@/lib/data";

/** 하단 사업자 정보. 항목 단위로 줄이 나뉘어 번호나 낱말 중간에서 끊기지 않습니다. */
const bizInfo = [
  { label: "상호명", value: company.name },
  { label: "대표", value: company.ceo },
  { label: "사업자등록번호", value: company.bizNo },
  { label: "통신판매신고번호", value: company.mailOrder },
] as const;

export function Footer() {
  const pathname = usePathname();
  const [legal, setLegal] = useState<"privacy" | "terms" | null>(null);
  if (pathname === "/business") return null;

  return (
    <footer className="border-t border-line bg-bg-2">
      <div className="mx-auto max-w-[1320px] px-5 py-10 md:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-3 sm:gap-4">
            <Logo />
            <div className="min-w-0">
              <p className="text-[16px] font-semibold tracking-tight text-ivory">(주)시모파트너스</p>
              <p className="mt-1 font-serif text-[18px] text-ivory-dim md:text-[20px]">
                지속 가능한 연결을 만듭니다.
              </p>
            </div>
          </div>
          <div className="text-[15px] leading-7 text-ivory-dim sm:text-right">
            <p>
              <a href={`tel:${company.phone}`} className="hover:text-ivory">
                {company.phone}
              </a>
              <span className="mx-2 text-stone">·</span>
              <a href={`mailto:${company.email}`} className="hover:text-ivory">
                {company.email}
              </a>
            </p>
            <p>{company.addressShort}</p>
          </div>
        </div>
        <div className="mt-6 flex flex-col gap-3 text-[13px] leading-6 text-stone lg:flex-row lg:items-end lg:justify-between">
          {/* 폰은 항목마다 한 줄, sm 이상은 · 로 잇습니다. 줄 첫 항목의 · 는 밖으로 밀려 가려집니다. */}
          <ul className="flex min-w-0 flex-col overflow-hidden sm:flex-row sm:flex-wrap sm:gap-x-5">
            {bizInfo.map(({ label, value }) => (
              <li key={label} className="relative break-keep before:absolute before:-left-3 before:content-['·']">
                {label}: {value}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-x-5 gap-y-1">
            <button type="button" onClick={() => setLegal("privacy")} className="cursor-pointer hover:text-ivory">
              개인정보처리방침
            </button>
            <button type="button" onClick={() => setLegal("terms")} className="cursor-pointer hover:text-ivory">
              이용약관
            </button>
            <span>© 2026 SYMO PARTNERS</span>
          </div>
        </div>
      </div>
      {legal ? <LegalDialog kind={legal} onClose={() => setLegal(null)} /> : null}
    </footer>
  );
}
