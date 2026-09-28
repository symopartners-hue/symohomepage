import Image from "next/image";
import { welfare } from "@/lib/data";

export function WorkBenefits() {
  const bubbles = [
    { size: 80, top: "10%", left: "4%", delay: "-2s", alt: true },
    { size: 42, top: "28%", left: "18%", delay: "0s", alt: false },
    { size: 130, top: "68%", left: "-3%", delay: "-7s", alt: false },
    { size: 34, top: "82%", left: "14%", delay: "-4s", alt: true },
    { size: 100, top: "8%", left: "82%", delay: "-5s", alt: false },
    { size: 56, top: "40%", left: "90%", delay: "-1s", alt: true },
    { size: 150, top: "62%", left: "84%", delay: "-8s", alt: true },
    { size: 26, top: "50%", left: "72%", delay: "-3.5s", alt: false },
  ];

  return (
    <section className="relative overflow-hidden pb-24 pt-16 md:pb-28 md:pt-20">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        {bubbles.map((b) => (
          <span
            key={`${b.top}-${b.left}`}
            className={`soap-bubble ${b.alt ? "soap-bubble-alt" : ""}`}
            style={{
              width: b.size,
              height: b.size,
              top: b.top,
              left: b.left,
              animationDelay: b.delay,
              animationDuration: `${11 + b.size / 18}s`,
            }}
          />
        ))}
      </div>
      <div className="relative z-10 mx-auto max-w-[1200px] px-5 md:px-8">
        <div className="flex items-center gap-5">
          <span
            className="hidden h-px min-w-0 flex-1 sm:block"
            style={{
              background:
                "linear-gradient(90deg, rgba(59,110,255,0.18) 0%, rgba(59,110,255,0.45) 18%, #3b6eff 45%, #3b6eff 100%)",
            }}
          />
          <h2 className="shrink-0 font-serif text-[36px] text-ivory md:text-[48px]">
            복리후생
          </h2>
          <span
            className="hidden h-px min-w-0 flex-1 sm:block"
            style={{
              background:
                "linear-gradient(90deg, #3b6eff 0%, #3b6eff 55%, rgba(59,110,255,0.45) 82%, rgba(59,110,255,0.18) 100%)",
            }}
          />
        </div>
        <p className="mx-auto mt-1.5 max-w-xl text-center text-[15px] leading-7 text-stone">
          가족같은 마음으로, 챙겨드립니다
        </p>
        <div className="mt-12 grid grid-cols-1 gap-x-24 gap-y-16 sm:grid-cols-2">
          {welfare.map((w) => (
            <article key={w.t} className="flex items-start gap-6">
              <div className="flex h-[120px] w-[120px] shrink-0 items-center justify-center rounded-full bg-[#f4f7fb] shadow-[0_8px_24px_rgba(37,99,235,0.06)]">
                <Image
                  src={w.image}
                  alt=""
                  width={200}
                  height={200}
                  unoptimized
                  className={
                    w.t === "해피 시모데이"
                      ? "h-[92px] w-[92px] object-contain"
                      : "h-[76px] w-[76px] object-contain"
                  }
                />
              </div>
              <div className="min-w-0 pt-5">
                <div className="flex items-center gap-2.5">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-gold" />
                  <p className="text-[20px] font-semibold tracking-tight text-ivory">
                    {w.t}
                  </p>
                </div>
                <p className="mt-2.5 text-[16px] leading-7 text-stone">{w.d}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
