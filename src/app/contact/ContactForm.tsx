"use client";

import { useState, type FormEvent } from "react";
import { IconArrow } from "@/components/Icons";

const fieldClass =
  "mt-2 w-full rounded-[10px] border border-[#e5e7eb] bg-[#f8f9fb] px-4 py-3 text-[14px] text-ivory outline-none transition placeholder:text-stone/55 focus:border-gold/40 focus:bg-white focus:ring-2 focus:ring-gold/10";

function Label({
  children,
  required = true,
}: {
  children: string;
  required?: boolean;
}) {
  return (
    <span className="block text-[15px] font-semibold text-ivory">
      {children}
      {required ? <span className="text-[#ef4444]"> *</span> : null}
    </span>
  );
}

function formatPhone(raw: string) {
  let digits = raw.replace(/\D/g, "");
  if (digits.startsWith("010")) digits = digits.slice(3);
  digits = digits.slice(0, 8);
  if (digits.length === 0) return "010-";
  if (digits.length <= 4) return `010-${digits}`;
  return `010-${digits.slice(0, 4)}-${digits.slice(4)}`;
}

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [messageLen, setMessageLen] = useState(0);
  const [phone, setPhone] = useState("010-");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const digits = phone.replace(/\D/g, "");
    if (digits.length !== 11) {
      e.currentTarget.querySelector<HTMLInputElement>('[name="phone"]')?.focus();
      return;
    }
    setSent(true);
  }

  if (sent) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center py-6 text-center md:py-10">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gold/10 text-gold">
          <svg
            viewBox="0 0 24 24"
            className="h-7 w-7"
            fill="none"
            aria-hidden
          >
            <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
            <path
              d="m8.5 12.2 2.4 2.4 4.6-5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <p className="mt-5 text-[13px] font-semibold tracking-[0.16em] text-gold uppercase">
          Received
        </p>
        <h3 className="mt-2 text-[26px] font-bold tracking-tight text-ivory">
          접수되었습니다.
        </h3>
        <p className="mt-5 max-w-sm text-[15px] leading-7 text-stone">
          빠른 상담을 원하시면 아래 번호로 연락 바랍니다.
        </p>
        <div className="mt-5 w-full max-w-sm space-y-2.5 border-y border-line py-5">
          <p className="text-[15px] text-ivory">
            <span className="text-stone">회사 직통</span>
            <span className="mx-2 text-line-strong">·</span>
            <a href="tel:1688-6077" className="font-bold text-gold">
              1688-6077
            </a>
          </p>
          <p className="text-[15px] text-ivory">
            <span className="text-stone">개발자 직통</span>
            <span className="mx-2 text-line-strong">·</span>
            <a href="tel:010-3212-0822" className="font-bold text-gold">
              010-3212-0822
            </a>
          </p>
        </div>
        <p className="mt-5 max-w-sm text-[13px] leading-6 text-stone">
          홈페이지 보고 연락주셨다고 하면
          <br />
          보다 빠른 상담이 가능합니다.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="block">
          <Label>담당자명</Label>
          <input
            required
            name="name"
            className={fieldClass}
            placeholder="홍길동"
          />
        </label>
        <label className="block">
          <Label>회사명</Label>
          <input
            required
            name="company"
            className={fieldClass}
            placeholder="회사명을 입력해 주세요"
          />
        </label>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="block">
          <Label>연락처</Label>
          <input
            required
            name="phone"
            inputMode="numeric"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(formatPhone(e.target.value))}
            onFocus={(e) => {
              if (e.target.value === "010-") {
                requestAnimationFrame(() => {
                  e.target.setSelectionRange(4, 4);
                });
              }
            }}
            onKeyDown={(e) => {
              if (
                (e.key === "Backspace" || e.key === "Delete") &&
                (e.currentTarget.selectionStart ?? 0) <= 4 &&
                (e.currentTarget.selectionEnd ?? 0) <= 4
              ) {
                e.preventDefault();
              }
            }}
            className={fieldClass}
            placeholder="010-0000-0000"
            maxLength={13}
          />
        </label>
        <label className="block">
          <Label required={false}>이메일 (선택)</Label>
          <input
            type="email"
            name="email"
            className={fieldClass}
            placeholder="example@company.com"
          />
        </label>
      </div>
      <label className="block">
        <Label>문의 내용</Label>
        <div className="relative">
          <textarea
            required
            name="message"
            rows={5}
            maxLength={1000}
            onChange={(e) => setMessageLen(e.target.value.length)}
            className={`${fieldClass} resize-none pb-8`}
            placeholder="친구에게 얘기하듯, 필요한 제품이나 서비스를 적어주세요."
          />
          <span className="pointer-events-none absolute right-3 bottom-3 text-[12px] text-stone">
            {messageLen} / 1000
          </span>
        </div>
      </label>

      <div className="flex items-start gap-2.5 rounded-[10px] bg-[#f3f4f6] px-4 py-3">
        <svg
          viewBox="0 0 24 24"
          className="mt-0.5 h-4 w-4 shrink-0 text-stone"
          fill="none"
          aria-hidden
        >
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M12 8v.01M12 11v5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
        <p className="text-[13px] leading-5 text-ivory-dim">
          수집된 개인정보는 상담 목적으로만 사용됩니다.
        </p>
      </div>

      <button
        type="submit"
        className="btn-shine mt-1 inline-flex w-full items-center justify-center gap-2 rounded-[10px] bg-gold px-7 py-4 text-[15px] font-semibold text-white shadow-[0_12px_28px_rgba(59,110,255,0.28)] transition hover:bg-gold-2"
      >
        상담 신청하기
        <IconArrow className="h-4 w-4" />
      </button>
    </form>
  );
}
