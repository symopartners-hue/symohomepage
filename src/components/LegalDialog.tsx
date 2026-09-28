"use client";

import { useEffect } from "react";
import { company } from "@/lib/data";

type Kind = "privacy" | "terms";

const privacy = [
  {
    title: "1. 총칙",
    body: `${company.name}(이하 "회사")는 회사 소개 사이트와 상담 신청에서 처리하는 개인정보를 개인정보 보호법에 따라 보호합니다. 이 사이트는 두르미온, 조합원24, 분양배, 품이음, 편해지니와 개발·영상·마케팅·디자인·CS 용역을 안내하고 상담을 받는 창구입니다. 회원 가입 기능은 없습니다.`,
  },
  {
    title: "2. 수집하는 항목",
    body: "상담 신청에서 필수 항목은 담당자명, 회사명, 연락처, 문의 내용입니다. 이메일은 선택입니다. 사이트 이용 중 브라우저 정보, 접속 일시, 접속 IP 같은 서버 기록이 보안과 장애 대응을 위해 남을 수 있습니다. 회사는 이 사이트에서 광고 목적의 쿠키나 제3자 분석 도구를 사용하지 않습니다.",
  },
  {
    title: "3. 이용 목적",
    body: "상담 접수, 문의 내용 확인, 제품과 용역에 대한 안내와 맞춤 제안, 회신, 부정 이용 방지에 사용합니다. 상담 목적 외에 마케팅으로 쓰지 않습니다.",
  },
  {
    title: "4. 보유 기간",
    body: "상담이 끝나면 3년간 보관한 뒤 파기합니다. 관계 법령이 보존을 요구하면 그 기간을 따릅니다. 계약·청약철회 기록과 대금결제·재화 공급 기록은 5년, 소비자 불만·분쟁 처리 기록은 3년, 표시·광고 기록은 6개월입니다. 해당 기록이 실제로 생긴 경우에만 적용합니다.",
  },
  {
    title: "5. 제3자 제공과 위탁",
    body: "회사는 수집한 개인정보를 제3자에게 제공하지 않습니다. 법령에 따른 요청이 있거나, 정보주체가 따로 동의한 경우만 예외입니다. 상담 신청 정보를 처리하기 위해 외부에 위탁하지 않습니다. 위탁이 필요해지면 수탁자와 업무 내용을 이 방침에 먼저 공개합니다.",
  },
  {
    title: "6. 파기",
    body: "보유 기간이 끝나거나 처리 목적이 달성되면 지체 없이 파기합니다. 전자 파일은 복구할 수 없는 방식으로 삭제하고, 출력물은 분쇄하거나 소각합니다.",
  },
  {
    title: "7. 정보주체의 권리",
    body: "정보주체는 자신의 개인정보에 대해 열람, 정정, 삭제, 처리정지를 요청할 수 있고, 상담 동의도 철회할 수 있습니다. 이메일 또는 전화로 요청하면 회사는 본인 확인 후 지체 없이 조치합니다. 대리인이 요청할 때는 위임 확인이 필요합니다.",
  },
  {
    title: "8. 안전성 확보조치",
    body: "개인정보에 접근할 수 있는 사람을 업무상 필요한 범위로 제한하고, 담당자가 바뀌면 접근 권한을 회수합니다. 상담 기록은 상담 응대에 필요한 인원만 확인합니다.",
  },
  {
    title: "9. 개인정보 보호책임자",
    body: `성명: ${company.ceo} (대표이사)\n전화: ${company.phone}\n이메일: ${company.email}\n주소: ${company.address}`,
  },
  {
    title: "10. 권익침해 구제",
    body: "개인정보 침해에 대한 신고나 상담이 필요하면 개인정보분쟁조정위원회(1833-6972), 개인정보침해신고센터(118), 대검찰청(1301), 경찰청(182)에 문의할 수 있습니다.",
  },
  {
    title: "11. 방침의 변경",
    body: "이 방침은 2026년 9월 28일부터 적용됩니다. 내용이 바뀌면 시행일 전에 이 사이트에 공개합니다.",
  },
];

const terms = [
  {
    title: "1. 목적",
    body: `이 약관은 ${company.name}(이하 "회사")가 운영하는 웹사이트의 이용과 상담 신청에 적용됩니다.`,
  },
  {
    title: "2. 회사 정보",
    body: `상호: ${company.name} (${company.nameEn})\n대표: ${company.ceo}\n주소: ${company.address}\n전화: ${company.phone}\n이메일: ${company.email}\n사업자등록번호: ${company.bizNo}\n통신판매신고번호: ${company.mailOrder}`,
  },
  {
    title: "3. 약관의 게시와 변경",
    body: "약관은 사이트에 게시합니다. 회사는 관련 법령을 위반하지 않는 범위에서 약관을 바꿀 수 있고, 바꾼 약관은 시행일 7일 전부터 사이트에 올립니다. 이용자에게 불리한 변경은 30일 전부터 올립니다.",
  },
  {
    title: "4. 사이트가 제공하는 것",
    body: "이 사이트는 회사 소개, 제품 안내(두르미온, 조합원24, 분양배, 품이음, 편해지니), 개발·영상·마케팅·디자인·CS 회원관리 용역 안내, 진행 사례, 상담 신청을 제공합니다. 회원 계정, 온라인 결제, 제품 실사용 화면은 이 사이트에 없습니다. 플랫폼 이용과 용역 수행의 범위, 기간, 비용은 별도 계약이 정합니다.",
  },
  {
    title: "5. 상담 신청",
    body: "상담을 신청하는 사람은 담당자명, 회사명, 연락처, 문의 내용을 사실대로 적어야 합니다. 상담 신청은 계약의 청약이 아닙니다. 회사의 안내와 제안도, 별도 계약이 체결되기 전에는 구속력 있는 청약이 아닙니다. 문의가 불명확하거나 회사의 업무 범위 밖이면 상담을 진행하지 않을 수 있습니다.",
  },
  {
    title: "6. 지식재산권",
    body: "사이트에 있는 문장, 이미지, 로고, 제품명, 화면 구성의 권리는 회사 또는 정당한 권리자에게 있습니다. 사전 허락 없이 복제, 배포, 변형하거나 상업적으로 이용할 수 없습니다.",
  },
  {
    title: "7. 이용자의 의무",
    body: "이용자는 허위 정보 등록, 타인 정보 도용, 자동화된 수집, 사이트 운영을 방해하는 행위, 법령이나 이 약관을 위반하는 행위를 해서는 안 됩니다.",
  },
  {
    title: "8. 게시 정보의 성격",
    body: "성과 수치와 사례는 현장 경험을 바탕으로 합니다. 개별 계약 조건과 결과는 현장마다 다를 수 있습니다. 제품 설명과 이미지는 이해를 돕기 위한 안내이며, 실제 제공 범위는 계약이 정합니다.",
  },
  {
    title: "9. 책임",
    body: "천재지변, 통신 장애 등 회사가 합리적으로 통제하기 어려운 사유로 사이트 이용이 중단되면, 회사는 그 중단에 대해 책임을 지지 않습니다. 유료 용역과 플랫폼 운영에 관한 책임은 해당 계약이 정합니다.",
  },
  {
    title: "10. 준거법과 관할",
    body: "이 약관은 대한민국 법령을 따릅니다. 사이트 이용과 관련한 분쟁은 민사소송법이 정한 관할 법원에 제기합니다. 회사 소재지 관할은 서울동부지방법원입니다.",
  },
  {
    title: "11. 시행",
    body: `이 약관은 2026년 9월 28일부터 적용됩니다. 문의는 ${company.email} 또는 ${company.phone}로 연락해 주세요.`,
  },
];

export function LegalDialog({ kind, onClose }: { kind: Kind; onClose: () => void }) {
  const doc = kind === "privacy" ? privacy : terms;
  const title = kind === "privacy" ? "개인정보처리방침" : "이용약관";

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 md:p-8">
      <button type="button" className="absolute inset-0 bg-[#111827]/45" aria-label="닫기" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="legal-dialog-title"
        className="relative flex max-h-[min(82vh,760px)] w-full max-w-[720px] flex-col bg-white shadow-[0_24px_60px_rgba(17,24,39,0.18)]"
      >
        <div className="flex items-center justify-between border-b border-line px-6 py-4 md:px-8">
          <h2 id="legal-dialog-title" className="text-[20px] font-bold tracking-tight text-ivory md:text-[22px]">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center text-[20px] text-stone transition hover:text-ivory"
            aria-label="닫기"
          >
            ×
          </button>
        </div>
        <div className="overflow-y-auto px-6 py-6 md:px-8 md:py-7">
          {doc.map((section) => (
            <section key={section.title} className="mt-6 first:mt-0">
              <h3 className="text-[15px] font-bold text-ivory">{section.title}</h3>
              <p className="mt-2 whitespace-pre-line text-[14px] leading-7 text-ivory-dim">{section.body}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
