"use client";

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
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
    title: "지주택 내용증명",
    url: "https://www.jijutaek.kr/",
    image: "/thumbnails/jijutaek.png",
    body: "가입비 예치일만 입력하면 주택법 기준 30일 청약철회 기한을 자동 계산하고, 철회 요청서와 탈퇴·환급 청구서 내용증명 양식을 A4 인쇄용으로 즉시 생성합니다.",
  },
  {
    title: "홈셈 · 부동산 계산기",
    url: "https://homesem.kr/",
    image: "/thumbnails/homesem.png",
    body: "취득세·양도세·보유세·증여세부터 중개보수, 전월세 전환, 임대 수익률, DSR 대출 한도, 청약 가점까지 현행 법령 기준 부동산 계산기 11종을 바로 계산합니다.",
  },
] as const;

const history = [
  {
    date: "2025. 08",
    title: "주식회사 시모파트너스 설립",
    desc: "IT 플랫폼과 현장 실행력을 한 회사에 모았습니다. 조합·회원 관리를 시스템으로 출발하는 선언이 시작됩니다.",
  },
  {
    date: "2026. 01",
    title: "연구개발전담부서 인정",
    desc: "두르미온과 시모PMS를 중심으로 자체 제품 연구개발을 공식화했습니다. 외주가 아니라 우리 기술로 갑니다.",
  },
  {
    date: "2026. 03",
    title: "중진공 청년사관학교 입교",
    desc: "중소벤처기업진흥공단 청년사관학교에 입교하여 성장의 속도를 올렸습니다. 검증받는 단계에 들어섰습니다.",
  },
  {
    date: "2026. 05",
    title: "두르미온 고도화 및 운영 확대",
    desc: "현장 중심 기능을 고도화하고, 다양한 파트너사와 함께 운영을 확대했습니다.",
  },
  {
    date: "2026. 07",
    title: "조합원24 서비스 정식 런칭",
    desc: "조합·회원 관리의 새로운 기준, 조합원24를 정식으로 선보였습니다.",
  },
];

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
        <p className="hero-in text-[15px] font-semibold text-gold">
          브랜드를 단단하게, 현장을 가볍게
        </p>
        <h1 className="hero-in hero-d1 mt-5 font-serif text-[32px] leading-[1.25] text-ivory sm:text-[40px] md:text-[64px]">
          조합·회원 관리의
          <br />
          새로운 기준을 만듭니다
        </h1>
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
      </section>

      <section>
        <div className="mx-auto grid max-w-[1320px] items-stretch gap-10 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <Reveal className="h-full">
            <div className="relative aspect-[4/3] overflow-hidden lg:aspect-auto lg:h-full lg:min-h-[280px]">
              <Image
                src="/office-system.jpg"
                alt="시모파트너스 IT 플랫폼 기반 운영 오피스"
                fill
                sizes="(min-width: 1024px) 520px, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={1} className="flex h-full flex-col justify-between">
            <h2 className="font-serif text-[34px] leading-tight text-ivory md:text-[44px]">
              일을 대행하지 않습니다.
              <br />
              시스템으로 운영합니다.
            </h2>
            <div className="mt-6 space-y-5">
              <p className="text-[18px] leading-9 text-ivory-dim md:text-[20px] md:leading-10">
                ㈜시모파트너스는 조합 및 회원 관리가 필요한 시행사·대행사를 위한 통합 솔루션 기업입니다.
                <br />
                자체 개발한 IT 플랫폼을 심장으로 두고, CS 회원관리 용역으로 각 현장에 생기를 불어넣습니다.
              </p>
              <p className="text-[18px] leading-9 text-ivory-dim md:text-[20px] md:leading-10">
                복잡한 회원 구조와 이해관계 속에서도 두르미온을 비롯한 자체 플랫폼으로 운영을 안정화합니다.
                <br />
                초기 응대율, 민원 해소, 납입률, 클라이언트의 고민을 숫자로 바꿉니다.
              </p>
            </div>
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
                2025년 8월 설립 이후, 시모파트너스가 지나온 이정표입니다.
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
              className="absolute top-5 right-[10%] left-[10%] hidden h-px bg-[#c9daf6] lg:block"
            />
            <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
              {history.map((item, i) => (
                <li key={item.date} className="flex flex-col">
                  <Reveal delay={Math.min(i, 4) as 0 | 1 | 2 | 3 | 4} className="flex h-full flex-col">
                    <div className="relative z-10 mb-4 flex justify-center">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d7e4f8] bg-white text-[15px] font-bold text-gold shadow-[0_6px_16px_rgba(59,110,255,0.12)]">
                        {i + 1}
                      </span>
                    </div>
                    <article className="flex flex-1 flex-col overflow-hidden rounded-[12px] border border-[#e7eef8] bg-white px-4 py-5 text-center shadow-[0_12px_28px_rgba(59,110,255,0.08)] transition duration-300 hover:-translate-y-1">
                      <p className="text-[14px] font-semibold text-gold">{item.date}</p>
                      <h3 className="mt-5 min-h-[2.6em] text-[16px] font-bold leading-snug tracking-tight text-ivory">
                        {item.title}
                      </h3>
                      <span className="mx-auto mt-2 h-px w-8 bg-[#d5e0ee]" />
                      <p className="mt-2 flex-1 text-[13px] leading-6 text-stone">{item.desc}</p>
                    </article>
                  </Reveal>
                </li>
              ))}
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
