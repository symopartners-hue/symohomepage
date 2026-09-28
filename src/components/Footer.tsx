"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { LegalDialog } from "@/components/LegalDialog";
import { Logo } from "./Logo";
import { company } from "@/lib/data";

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
          <p className="min-w-0">
            상호명: {company.name} · 대표: {company.ceo} · 사업자등록번호: {company.bizNo} · 통신판매신고번호:{" "}
            {company.mailOrder}
          </p>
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
