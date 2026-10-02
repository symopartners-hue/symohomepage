import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { IconArrowUpRight } from "@/components/Icons";
import { products } from "@/lib/data";

export const metadata: Metadata = {
  title: "Business",
  description:
    "두르미온, 조합원24, 분양배, 품이음, 편해지니 — 시모파트너스가 직접 운영하는 자체 플랫폼.",
};

const cardMeta: Record<
  string,
  {
    card: string;
    downloads: string;
    rating: string;
    revenue: string;
  }
> = {
  durmion: {
    card: "linear-gradient(180deg, #f7fbff 0%, #e7f1ff 100%)",
    downloads: "8.4만",
    rating: "4.9",
    revenue: "12%↑",
  },
  johabwon24: {
    card: "linear-gradient(180deg, #fff8fb 0%, #ffe8f2 100%)",
    downloads: "6.1만",
    rating: "4.8",
    revenue: "9%↑",
  },
  bunyangbae: {
    card: "linear-gradient(180deg, #faf8ff 0%, #efe9ff 100%)",
    downloads: "3.7만",
    rating: "4.7",
    revenue: "15%↑",
  },
  pumieum: {
    card: "linear-gradient(180deg, #f6fdfb 0%, #e7f8f4 100%)",
    downloads: "2.9만",
    rating: "4.8",
    revenue: "7%↑",
  },
  pyeonhaejini: {
    card: "linear-gradient(180deg, #f7f7ff 0%, #ecebff 100%)",
    downloads: "5.2만",
    rating: "4.9",
    revenue: "11%↑",
  },
};

function CardArt({ slug }: { slug: string }) {
  if (slug === "durmion") {
    return (
      <svg viewBox="0 0 160 110" className="h-40 w-full max-w-[280px]" aria-hidden>
        <rect x="28" y="18" width="104" height="74" rx="14" fill="#fff" />
        <rect x="40" y="32" width="22" height="18" rx="4" fill="#dbeafe" />
        <rect x="68" y="32" width="22" height="18" rx="4" fill="#bfdbfe" />
        <rect x="96" y="32" width="22" height="18" rx="4" fill="#dbeafe" />
        <rect x="40" y="56" width="22" height="18" rx="4" fill="#bfdbfe" />
        <rect x="68" y="56" width="22" height="18" rx="4" fill="#93c5fd" />
        <rect x="96" y="56" width="22" height="18" rx="4" fill="#dbeafe" />
        <circle cx="112" cy="48" r="10" fill="#3b6eff" />
        <circle cx="112" cy="48" r="4" fill="#fff" />
      </svg>
    );
  }
  if (slug === "johabwon24") {
    return (
      <svg viewBox="0 0 160 110" className="h-40 w-full max-w-[280px]" aria-hidden>
        <path
          d="M80 18l14 28 31 4-22 22 5 31-28-15-28 15 5-31-22-22 31-4z"
          fill="#f472b6"
        />
      </svg>
    );
  }
  if (slug === "bunyangbae") {
    return (
      <svg viewBox="0 0 160 110" className="h-40 w-full max-w-[280px]" aria-hidden>
        <path d="M20 86c18-16 36-24 60-24s42 8 60 24" fill="#ddd6fe" opacity="0.7" />
        <path d="M68 78V46l12-10 12 10v32" fill="#c4b5fd" />
        <rect x="76" y="58" width="8" height="12" rx="1" fill="#fff" />
        <path d="M62 78h36" stroke="#a78bfa" strokeWidth="3" />
      </svg>
    );
  }
  if (slug === "pumieum") {
    return (
      <svg viewBox="0 0 160 110" className="h-40 w-full max-w-[280px]" aria-hidden>
        <rect x="42" y="28" width="76" height="52" rx="10" fill="#fff" stroke="#99f6e4" />
        <circle cx="66" cy="50" r="10" fill="#5eead4" />
        <rect x="82" y="44" width="24" height="5" rx="2" fill="#ccfbf1" />
        <rect x="82" y="54" width="18" height="5" rx="2" fill="#99f6e4" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 160 110" className="h-40 w-full max-w-[280px]" aria-hidden>
      <circle cx="62" cy="58" r="22" fill="#c4b5fd" />
      <circle cx="98" cy="50" r="18" fill="#ddd6fe" />
      <path d="M56 58h12M62 52v12" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      <circle cx="93" cy="46" r="3" fill="#fff" />
      <circle cx="103" cy="46" r="3" fill="#fff" />
    </svg>
  );
}

export default function BusinessPage() {
  return (
    <div className="galaxy-bg relative mt-20 min-h-[calc(100dvh-80px)]">
      <div className="galaxy-dust" aria-hidden />
      <div className="galaxy-dust-far" aria-hidden />
      <div className="galaxy-dust-float" aria-hidden />
      <section className="relative">
        <div className="relative z-10 mx-auto grid max-w-[1320px] items-center gap-6 px-5 pt-10 pb-8 md:px-8 md:pt-12 md:pb-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-12">
          <div className="mt-6 max-w-[600px] md:mt-8">
            <h1 className="hero-in text-[38px] font-bold leading-[1.22] tracking-tight text-white md:text-[52px]">
              SYMO가 직접
              <br />
              운영하는 <span className="text-[#9eb6ff]">플랫폼</span>
            </h1>
            <p className="hero-in hero-d2 mt-5 max-w-[620px] text-[18px] leading-[1.9] text-[#c5d0e6] md:text-[20px]">
              SYMO PARTNERS는 다양한 분야의 아이디어를 직접
              <br className="hidden md:block" />
              기획하고, 개발하고, 운영하는 서비스 기업입니다.
              <br className="hidden md:block" />
              실제 사용자의 경험 속에서 더 나은 가치를 만들어갑니다.
            </p>
          </div>
          <div className="hero-in hero-d3 relative mx-auto w-full max-w-[560px] lg:ml-auto lg:mr-0">
            <Image
              src="/비즈니스 배너.png"
              unoptimized
              alt="SYMO PARTNERS 비즈니스 배너"
              width={1200}
              height={800}
              loading="eager"
              className="mx-auto h-auto max-h-[280px] w-full object-contain md:max-h-[320px]"
              sizes="(min-width: 1024px) 560px, 100vw"
            />
          </div>
        </div>
      </section>

      <section id="platforms" className="relative scroll-mt-24">
        <div className="relative z-10 mx-auto max-w-[1320px] px-5 pt-12 pb-20 md:px-8 md:pt-16">
          <div className="flex flex-col gap-14">
            {products.map((p, i) => {
              const meta = cardMeta[p.slug];
              const textRight = i % 2 === 0;
              return (
                <article
                  key={p.slug}
                  className={`service-rise grid items-stretch overflow-hidden border border-white/15 bg-white/[0.04] ${
                    textRight
                      ? "lg:grid-cols-[minmax(0,1.45fr)_minmax(280px,1fr)]"
                      : "lg:grid-cols-[minmax(280px,1fr)_minmax(0,1.45fr)]"
                  }`}
                  style={{ animationDelay: `${i * 90}ms` }}
                >
                    <div
                      className={`flex min-h-[220px] items-center justify-center px-6 sm:min-h-[300px] lg:min-h-[460px] ${
                        textRight ? "lg:order-1" : "lg:order-2"
                      }`}
                      style={{ background: meta?.card }}
                    >
                      <CardArt slug={p.slug} />
                    </div>
                    <div
                      className={`relative flex flex-col justify-center p-5 pb-24 sm:p-6 sm:pb-28 lg:p-10 lg:pb-32 ${
                        textRight ? "lg:order-2" : "lg:order-1"
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-[28px] font-bold tracking-tight text-white md:text-[32px]">
                            {p.name}
                          </h3>
                          <Link
                            href={`/products/${p.slug}`}
                            aria-label={`${p.name} 바로가기`}
                            className="inline-flex shrink-0 text-white"
                          >
                            <IconArrowUpRight className="h-8 w-8" />
                          </Link>
                        </div>
                        <p className="mt-1 text-[12px] font-medium tracking-[0.12em] text-white/45 uppercase">
                          {p.nameEn}
                        </p>
                        <p className="mt-4 text-[16px] font-semibold leading-7 text-white/90 sm:text-[18px] sm:leading-8">
                          {p.oneLiner}
                        </p>
                        <p className="mt-2 text-[16px] leading-8 text-[#c5d0e6]">{p.summary}</p>
                      </div>
                      <dl className="absolute inset-x-4 bottom-4 grid grid-cols-3 gap-1 text-center sm:inset-x-6 sm:bottom-6 lg:inset-x-10 lg:bottom-8">
                        <div>
                          <dt className="text-[11px] text-white/45 sm:text-[13px]">다운로드 수</dt>
                          <dd className="mt-1 text-[16px] font-bold tracking-tight text-white sm:text-[22px]">
                            {meta?.downloads}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[11px] text-white/45 sm:text-[13px]">평점</dt>
                          <dd className="mt-1 text-[16px] font-bold tracking-tight text-white sm:text-[22px]">
                            {meta?.rating}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[11px] text-white/45 sm:text-[13px]">전년대비</dt>
                          <dd className="mt-1 text-[16px] font-bold tracking-tight text-white sm:text-[22px]">
                            {meta?.revenue}
                          </dd>
                        </div>
                      </dl>
                    </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
