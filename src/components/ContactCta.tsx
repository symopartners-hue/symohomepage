import Link from "next/link";
import { company } from "@/lib/data";

const points = ["무료 초기 상담", "맞춤 솔루션 제안", "24시간 내 응답"];

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M6.5 3.5h3l1.5 4-2 1.2a12 12 0 0 0 6.3 6.3l1.2-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5Z" strokeLinejoin="round" />
    </svg>
  );
}

export function ContactCta({ variant = "section" }: { variant?: "section" | "panel" }) {
  if (variant === "panel") {
    return (
      <div className="relative overflow-hidden rounded-[12px] border border-[#e7eef8] bg-[#fbfcfd] shadow-[0_12px_28px_rgba(59,110,255,0.08)]">
        <div className="relative flex flex-col gap-8 px-6 py-8 md:px-10 md:py-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-[640px]">
            <p className="text-[12px] font-semibold tracking-[0.28em] text-gold">WE CONNECT.</p>
            <h2 className="mt-3 text-[28px] font-bold leading-[1.25] tracking-tight text-ivory md:text-[36px]">
              비용은 줄이고, 신뢰는 지키고,
              <br />
              <span className="text-gold">납부율은 높입니다.</span>
            </h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {points.map((point) => (
                <li key={point} className="border border-[#d7e4f8] bg-[#f4f8ff] px-3 py-1.5 text-[13px] text-stone">
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-wrap items-center gap-3 lg:flex-col lg:items-stretch">
            <Link
              href="/contact"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-[10px] bg-gold px-6 text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(59,110,255,0.28)] transition hover:bg-gold-2"
            >
              무료 상담 신청
              <span aria-hidden>→</span>
            </Link>
            <a
              href={`tel:${company.phone}`}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-[10px] border border-[#c9d6ea] bg-white px-6 text-[15px] font-semibold text-ivory transition hover:border-gold hover:text-gold"
            >
              <PhoneIcon />
              {company.phone}
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <section className="bg-[#f4f8ff]">
      <div className="mx-auto max-w-[760px] px-5 py-16 text-center md:px-8 md:py-20">
        <p className="flex items-center justify-center gap-4 text-[14px] font-medium text-[#5d7396]">
          <span className="h-px w-10 bg-[#9eb4d4]" />
          We Connect.
          <span className="h-px w-10 bg-[#9eb4d4]" />
        </p>
        <h2 className="mt-4 text-[30px] font-bold leading-snug tracking-tight text-[#1c2434] md:text-[40px]">
          비용은 줄이고, 신뢰는 지키고,
          <br />
          <span className="text-gold">납부율은 높입니다.</span>
        </h2>
        <p className="mt-5 text-[15px] text-[#4d5d76]">{points.join(" · ")}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/contact"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-[10px] bg-gold px-6 text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(59,110,255,0.28)] transition hover:bg-gold-2"
          >
            무료 상담 신청
            <span aria-hidden>→</span>
          </Link>
          <a
            href={`tel:${company.phone}`}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-[10px] border border-[#c9d6ea] bg-white px-6 text-[15px] font-semibold text-ivory transition hover:border-gold hover:text-gold"
          >
            <PhoneIcon />
            {company.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
