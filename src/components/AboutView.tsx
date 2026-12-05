"use client";

import Image from "next/image";
import { Fragment, useLayoutEffect, useRef } from "react";
import { ContactCta } from "@/components/ContactCta";
import { Reveal } from "@/components/Reveal";

const showcases = [
  {
    title: "세일즈핏 · 영업 간편검사",
    url: "https://salesfit.kr/quick-tests",
    image: "/thumbnails/salesfit.png",
    body: "영업 체질, 16가지 영업 성향, 계약으로 이어지는 상담 습관과 협업 리듬까지 5가지 실전 간편검사를 2~4분 만에 직접 진단하고 결과를 바로 확인합니다.",
  },
  {
    title: "품이음",
    url: "https://pumieum.com/",
    image: "/thumbnails/pumieum.png",
    body: "가입 전에도 1분 만에 나만의 모바일 홈페이지와 QR 디지털 명함을 완성합니다. 경력·소개·상담 요청을 링크 하나로 전하고 실시간 방문 통계와 알림을 받습니다.",
  },
  {
    title: "편해지니",
    url: "https://addiselect.com/",
    image: "/thumbnails/addiselect.png",
    body: "기업 홈페이지·랜딩페이지부터 맞춤형 웹·앱·SI 구축, 정부지원사업 개발, 브랜드 영상과 마케팅까지 인하우스 전담팀이 기획부터 유지보수까지 원스톱으로 책임집니다.",
  },
  {
    title: "조합원24",
    url: "https://symopms.co.kr/",
    image: "/thumbnails/symopms.png",
    body: "조합원은 차수별 납입 내역·영수증·공지를 앱과 웹에서 바로 확인하고, 조합·대행사는 명부·미납·상담 이력을 한 프로그램에서 관리해 소통 단절과 민원을 줄입니다.",
  },
  {
    title: "호텔 예약관리 시스템",
    url: "https://raplus.co.kr/",
    image: "/thumbnails/raplus.png",
    body: "소형부터 중형, 대형 호텔까지 규모에 맞춰 쓰는 예약관리 시스템입니다. 실시간 객실 예약에 ERP 운영 관리까지 담았고, 원하시면 PG 결제도 연동합니다. 현재 실제 구축하여 다수 현장에서 운영 중입니다.",
  },
  {
    title: "홈셈 · 부동산 계산기",
    url: "https://homesem.kr/",
    image: "/thumbnails/homesem.png",
    body: "취득세·양도세·보유세·증여세부터 중개보수, 전월세 전환, 임대 수익률, DSR 대출 한도, 청약 가점까지 현행 법령 기준 부동산 계산기 11종을 바로 계산합니다.",
  },
] as const;

type HistoryTone = "past" | "peak" | "next";

const history: readonly {
  year: string;
  tag: string;
  title: string;
  desc: string;
  points: readonly { month: string; text: string }[];
  note?: string;
  tone: HistoryTone;
}[] = [
  {
    year: "2025",
    tag: "START",
    title: "시모파트너스 개업",
    desc: "IT 플랫폼과 현장 실행력을 한 회사에 모았습니다. 조합·회원 관리를 시스템으로 풀겠다는 선언이 시작됩니다.",
    points: [{ month: "08", text: "주식회사 시모파트너스 설립" }],
    tone: "past",
  },
  {
    year: "2026",
    tag: "GROWTH",
    title: "1년 만에 매출\n약 1,000,000,000원 달성!",
    desc: "연구개발과 인증, 서비스 런칭까지 쉬지 않고 달린 한 해였습니다.",
    points: [
      { month: "01", text: "연구개발전담부서 인정" },
      { month: "02", text: "특허 및 상표권 다수 출원" },
      { month: "03", text: "중진공 청년창업사관학교 입교" },
      { month: "05", text: "두르미온 고도화 및 운영 확대" },
      { month: "07", text: "조합원24 서비스 정식 런칭" },
      { month: "08", text: "벤처기업 인증" },
      { month: "10", text: "조합원24 고도화 작업 완료" },
      { month: "11", text: "조합원24 애플리케이션 구글 플레이스토어 출시" },
      { month: "12", text: "중진공 청년창업사관학교 우수한 성적으로 수료" },
    ],
    tone: "peak",
  },
  {
    year: "2027",
    tag: "NEXT",
    title: "내년이 더 기대되는 회사",
    desc: "2026년이 증명의 해였다면, 2027년은 도약의 해입니다. 쌓아 온 기술과 현장 경험으로 더 큰 무대를 준비하고 있습니다.",
    points: [],
    note: "TO BE CONTINUED →",
    tone: "next",
  },
];

/** 연혁 칸 모양: 지난 해 / 가장 빛난 해 / 다가올 해 */
const historyTone: Record<
  HistoryTone,
  { card: string; tag: string; year: string; title: string; text: string; line: string; sweep: boolean }
> = {
  past: {
    card: "border-[#e7eef8] bg-white shadow-[0_12px_28px_rgba(59,110,255,0.08)]",
    tag: "bg-bg-3 text-gold",
    year: "text-gold",
    title: "text-ivory",
    text: "text-stone",
    line: "border-[#e7eef8]",
    sweep: false,
  },
  peak: {
    card: "border-transparent bg-[linear-gradient(140deg,#1d4ed8_0%,#3b6eff_55%,#38bdf8_100%)] shadow-[0_22px_48px_rgba(37,99,235,0.35)]",
    tag: "bg-white/20 text-white",
    year: "text-white",
    title: "text-white",
    text: "text-white/85",
    line: "border-white/25",
    sweep: true,
  },
  next: {
    card: "border-dashed border-[#9eb6ff] bg-white/70",
    tag: "bg-gold text-white",
    year: "grad-text",
    title: "text-ivory",
    text: "text-stone",
    line: "border-[#d7e4f8]",
    sweep: false,
  },
};

/** "우리는 실패하지 않습니다" 아래 세 가지 약속 */
const promises = [
  { en: "ZERO ERROR", ko: "한 치의 오차도 허용하지 않습니다" },
  { en: "END TO END", ko: "완벽할 때만 완료를 선언합니다" },
  { en: "FIELD FIXER", ko: "조합 현장의 해결사" },
] as const;

// 상단 문구는 읽기 좋은 자리에서 미리 끊어 둔 줄 단위로 둡니다.
// 모바일은 배열 한 칸이 한 줄, md 이상은 이어 붙여 한 문단으로 흐릅니다.
const heroLead = [
  ["시작부터 끝까지 완벽하지 않으면,", "완료를 선언하지 않습니다."],
  ["우리 가족이 존중받는 현장에서,", "가장 좋은 결과를 만듭니다."],
] as const;

const heroBody = [
  ["단 1원의 오차도 허용하지 않습니다.", "납입 한 건, 명부 한 줄, 상담 한 통까지", "끝까지 대조하고 확인합니다."],
  [
    "복잡한 이해관계가 얽힌 조합 현장에서",
    "문제가 생기면 가장 먼저 도착하고,",
    "해결될 때까지 떠나지 않습니다.",
    "시모파트너스는 조합 현장의 해결사입니다.",
  ],
] as const;

/** 줄마다 저절로 접히지 않게 묶고, 줄 사이에만 띄어쓰기를 둬 넓은 화면에선 줄 경계에서만 넘어갑니다. */
function NoWrapLines({ lines }: { lines: readonly string[] }) {
  return lines.map((line) => (
    <Fragment key={line}>
      <span className="block whitespace-nowrap md:inline">{line}</span>{" "}
    </Fragment>
  ));
}

const BANNER_STICKY_TOP = 96;
const BANNER_START = 860;
const BANNER_END = 1280;

function GrowingBanner() {
  const trackRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const track = trackRef.current;
    const frame = frameRef.current;
    if (!track || !frame) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;

    const update = () => {
      const base = frame.offsetWidth || BANNER_START;
      if (reduced) {
        frame.style.transform = "none";
        return;
      }
      const available = Math.max(window.innerHeight - BANNER_STICKY_TOP - 32, 280);
      const maxVisual = Math.min(BANNER_END, window.innerWidth - 48, available * (1536 / 1024));
      const startVisual = Math.min(BANNER_START, maxVisual);
      const rect = track.getBoundingClientRect();
      const range = Math.max(track.offsetHeight - frame.offsetHeight, 1);
      const progress = Math.min(1, Math.max(0, (BANNER_STICKY_TOP - rect.top) / range));
      const visual = startVisual + (maxVisual - startVisual) * progress;
      frame.style.transform = `scale(${visual / base})`;
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={trackRef} className="relative w-full">
      <div className="sticky top-24 z-10 flex justify-center">
        <div
          ref={frameRef}
          className="w-[min(1280px,calc(100%-48px))] origin-top overflow-hidden rounded-[16px]"
          style={{ transform: "scale(0.671875)" }}
        >
          <Image
            src="/메인배너.png"
            unoptimized
            alt="SYMO PARTNERS — Ideas, Technology, Real Services"
            width={1536}
            height={1024}
            loading="eager"
            className="h-auto w-full object-cover"
          />
        </div>
      </div>
      <div aria-hidden className="h-[36vh] md:h-[70vh]" />
    </div>
  );
}

export function AboutView() {
  return (
    <div className="bg-white">
      <section className="mx-auto max-w-[1100px] px-5 pt-32 pb-10 text-center md:px-8 md:pt-40">
        <div className="hero-in whitespace-nowrap">
          <p className="text-[clamp(16px,5vw,32px)] font-bold tracking-[0.12em] text-ivory">
            SYMO = <span className="text-gold">SY</span>NERGY <span className="text-gold">MO</span>MENT
          </p>
          <p className="mt-1 text-[clamp(14px,4vw,20px)] font-semibold text-ivory-dim">시너지 모먼트</p>
          <p className="mt-4 text-[clamp(15px,4.2vw,22px)] font-semibold italic text-ivory-dim">
            The moment synergy happens.
          </p>
          <p className="mt-1 text-[clamp(13px,3.7vw,18px)] text-stone">
            사람·기술·현장이 만나 시너지가 터지는 순간
          </p>
        </div>
        <h1 className="hero-in mt-10 font-serif text-[clamp(30px,10.5vw,52px)] leading-[1.2] tracking-tight whitespace-nowrap text-ivory md:text-[72px]">
          우리는!
          <br />
          <span className="grad-text">실패하지 않습니다.</span>
        </h1>
        <div className="hero-in hero-d1 mt-6 space-y-2 text-[clamp(15px,4.6vw,20px)] font-semibold leading-8 text-ivory">
          {heroLead.map((lines) => (
            <p key={lines[0]}>
              <NoWrapLines lines={lines} />
            </p>
          ))}
        </div>
        <div className="hero-in hero-d2 mx-auto mt-4 max-w-2xl space-y-2 text-[clamp(12.5px,3.9vw,15px)] leading-7 text-stone">
          {heroBody.map((lines) => (
            <p key={lines[0]}>
              <NoWrapLines lines={lines} />
            </p>
          ))}
        </div>
        <dl className="hero-in hero-d3 mx-auto mt-10 grid max-w-3xl grid-cols-1 gap-y-5 border-t border-line pt-6 md:grid-cols-3 md:gap-y-0">
          {promises.map((p) => (
            <div key={p.en} className="px-2">
              <dt className="text-[11px] font-bold tracking-[0.18em] text-gold">{p.en}</dt>
              <dd className="mt-1.5 text-[15px] font-semibold leading-6 whitespace-nowrap text-ivory md:text-[14px] lg:text-[15px]">
                {p.ko}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <GrowingBanner />

      <section className="mx-auto max-w-[1320px] px-5 pt-20 pb-8 md:px-8 md:pt-28">
        <Reveal>
          <p className="text-[20px] font-semibold text-gold md:text-[24px]">About</p>
          <h2 className="mt-0.5 font-serif text-[34px] text-ivory md:text-[44px]">
            시모파트너스는 이런 회사입니다
          </h2>
          <p className="mt-1.5 max-w-2xl text-[16px] leading-8 text-ivory-dim">
            조합과 회원 관리가 필요한 현장에, 자체 플랫폼과 실행 조직을 함께 둡니다.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {showcases.map((c, i) => (
            <a
              key={c.title}
              href={c.url}
              target="_blank"
              rel="noopener noreferrer"
              className="service-rise group flex h-full flex-col overflow-hidden border border-line bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(17,24,39,0.08)]"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="relative aspect-[16/9] overflow-hidden border-b border-line bg-bg-2">
                <Image
                  src={c.image}
                  alt={c.title}
                  fill
                  unoptimized
                  sizes="(min-width: 1024px) 420px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col p-6 md:p-7">
                <h3 className="text-[22px] font-semibold tracking-tight text-ivory">
                  {c.title}
                </h3>
                <p className="mt-3 text-[15px] leading-7 text-ivory-dim">{c.body}</p>
              </div>
            </a>
          ))}
        </div>
        <Reveal>
          <p className="mt-12 text-center text-[18px] font-semibold tracking-tight text-ivory-dim md:mt-14 md:text-[22px]">
            그 외 <span className="text-gold">20여 개</span> 콘텐츠 운영 중
          </p>
        </Reveal>
      </section>

      <section>
        <div className="mx-auto grid max-w-[1320px] items-stretch gap-10 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <Reveal className="h-full">
            <div className="relative aspect-[4/3] overflow-hidden lg:aspect-auto lg:h-full lg:min-h-[400px]">
              <Image
                src="/office-system.jpg"
                alt="시모파트너스 IT 플랫폼 기반 운영 오피스"
                fill
                sizes="(min-width: 1024px) 520px, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={1} className="flex h-full flex-col justify-center">
            <p className="text-[15px] font-semibold text-gold">브랜드를 단단하게, 현장을 가볍게</p>
            <h2 className="mt-4 font-serif text-[34px] leading-[1.25] text-ivory md:text-[52px]">
              조합·회원 관리의
              <br />
              새로운 기준을 만듭니다
            </h2>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#f4f8ff]">
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          {[
            { size: 92, top: "6%", left: "78%", delay: "-2s", alt: false },
            { size: 46, top: "18%", left: "90%", delay: "0s", alt: true },
            { size: 140, top: "4%", left: "88%", delay: "-6s", alt: true },
            { size: 28, top: "32%", left: "96%", delay: "-3s", alt: false },
            { size: 70, top: "72%", left: "3%", delay: "-5s", alt: false },
            { size: 36, top: "84%", left: "12%", delay: "-1s", alt: true },
          ].map((b) => (
            <span
              key={`${b.top}-${b.left}`}
              className={`soap-bubble ${b.alt ? "soap-bubble-alt" : ""}`}
              style={{
                width: b.size,
                height: b.size,
                top: b.top,
                left: b.left,
                animationDelay: b.delay,
                animationDuration: `${12 + b.size / 20}s`,
              }}
            />
          ))}
        </div>
        <div className="relative mx-auto max-w-[1320px] px-5 pt-16 pb-16 md:px-8 md:pt-20 md:pb-16">
          <div className="flex items-end justify-between gap-6">
            <Reveal>
              <p className="flex items-center gap-3 text-[12px] font-semibold tracking-[0.22em] text-gold">
                HISTORY
                <span className="h-px w-8 bg-gold" />
              </p>
              <h2 className="mt-3 text-[28px] font-bold tracking-tight text-ivory md:text-[36px]">
                회사 연혁
              </h2>
              <p className="mt-3 text-[15px] leading-7 text-stone md:text-[16px]">
                2025년 개업, 1년 만에 매출 약 1,000,000,000원. 그리고 더 기대되는 2027년.
              </p>
            </Reveal>
            <p className="hidden text-right text-[12px] font-semibold tracking-[0.28em] text-[#b7c7de] md:block">
              SYMO
              <br />
              PARTNERS
            </p>
          </div>
          <div className="relative mt-14">
            <span
              aria-hidden
              className="absolute top-5 right-[16.6%] left-[16.6%] hidden h-px bg-[linear-gradient(90deg,#c9daf6,#3b6eff_55%,#9eb6ff)] lg:block"
            />
            <ol className="grid gap-5 lg:grid-cols-3">
              {history.map((item, i) => {
                const s = historyTone[item.tone];
                return (
                  <li key={item.year} className="flex flex-col">
                    <Reveal delay={Math.min(i, 4) as 0 | 1 | 2 | 3 | 4} className="flex h-full flex-col">
                      <div className="relative z-10 mb-4 flex justify-center">
                        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d7e4f8] bg-white text-[15px] font-bold text-gold shadow-[0_6px_16px_rgba(59,110,255,0.12)]">
                          {i + 1}
                        </span>
                      </div>
                      <article
                        className={`relative flex flex-1 flex-col overflow-hidden rounded-[16px] border px-6 py-7 transition duration-300 hover:-translate-y-1 md:px-8 md:py-8 ${s.card}`}
                      >
                        {s.sweep && <div className="light-sweep" aria-hidden />}
                        <span
                          className={`relative self-start rounded-full px-2.5 py-1 text-[11px] font-bold tracking-[0.18em] ${s.tag}`}
                        >
                          {item.tag}
                        </span>
                        <p className={`relative mt-4 text-[44px] font-bold leading-none tracking-tight md:text-[52px] ${s.year}`}>
                          {item.year}
                        </p>
                        <h3
                          className={`relative mt-4 whitespace-pre-line break-keep text-[20px] font-bold leading-snug tracking-tight md:text-[22px] ${s.title}`}
                        >
                          {item.title}
                        </h3>
                        <p className={`relative mt-2 break-keep text-[14px] leading-7 ${s.text}`}>{item.desc}</p>
                        {item.points.length > 0 && (
                          <ul className={`relative mt-5 space-y-2 border-t pt-5 ${s.line}`}>
                            {item.points.map((pt) => (
                              <li key={pt.text} className={`flex gap-3 text-[14px] leading-6 ${s.text}`}>
                                <span className="w-9 shrink-0 font-semibold">{pt.month}월</span>
                                <span>{pt.text}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                        {item.note && (
                          <p className="relative mt-auto pt-8 text-[13px] font-bold tracking-[0.2em] text-gold">
                            {item.note}
                          </p>
                        )}
                      </article>
                    </Reveal>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="mt-20 md:mt-24">
            <Reveal>
              <h2 className="text-[28px] font-bold tracking-tight text-ivory md:text-[36px]">목표</h2>
              <p className="mt-3 text-[15px] leading-7 text-stone md:text-[16px]">
                우리가 추구하는 가치는 지속 가능한 연결을 만드는 것입니다.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { src: "/신뢰.png", alt: "01 신뢰. 상담과 발송을 기록으로 남겨, 말이 증거가 되게 합니다." },
                { src: "/효율.png", alt: "02 효율. 반복 행정을 제품으로 줄이고, 사람은 판단에 씁니다." },
                { src: "/안정.png", alt: "03 안정. 담당자가 바뀌어도 데이터와 프로세스는 남습니다." },
                { src: "/성장.png", alt: "04 성장. 설립 다음 해에 연이어 이정표를 찍고 있습니다." },
              ].map((card, i) => (
                <Reveal key={card.src} delay={i as 0 | 1 | 2 | 3 | 4}>
                  <Image
                    src={card.src}
                    alt={card.alt}
                    width={1080}
                    height={1166}
                    unoptimized
                    className="h-auto w-full transition duration-500 hover:-translate-y-1.5 hover:scale-[1.02]"
                  />
                </Reveal>
              ))}
            </div>
          </div>

          <div className="mt-16 md:mt-20">
            <ContactCta variant="panel" />
          </div>
        </div>
      </section>
    </div>
  );
}
