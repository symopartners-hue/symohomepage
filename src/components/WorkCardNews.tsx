import Image from "next/image";
import { workWays } from "@/lib/data";

export function WorkCardNews() {
  const top = workWays.slice(0, 3);
  const bottom = workWays.slice(3, 6);

  const renderCard = (w: (typeof workWays)[number], i: number) => (
    <article
      key={w.en}
      className="news-card group relative h-[420px] overflow-hidden rounded-[12px] shadow-[0_20px_50px_rgba(15,23,42,0.1)]"
      style={{ animationDelay: `${i * 90}ms` }}
    >
      <Image
        src={w.image}
        alt={w.t}
        fill
        sizes="(min-width: 1024px) 380px, 50vw"
        className="object-cover transition duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 px-7 pb-6 text-white transition duration-300 group-hover:opacity-0">
        <div className="flex items-start gap-2.5">
          <span className="mt-[11px] h-3 w-3 shrink-0 rounded-full bg-gold" />
          <div>
            <p className="text-[26px] font-semibold leading-tight tracking-tight">
              {w.en}
            </p>
            <p className="mt-0.5 text-[14px] leading-5 text-white/80">{w.tag}</p>
          </div>
        </div>
      </div>
      <div className="absolute inset-0 flex flex-col justify-center bg-[#2b2b2b]/82 px-8 text-center text-white opacity-0 transition duration-500 group-hover:opacity-100">
        <span className="text-[28px] leading-none text-white/70">“</span>
        <p className="mt-3 text-[15px] font-medium">{w.en}</p>
        <p className="mt-3 text-[20px] font-semibold leading-snug">{w.d}</p>
        <p className="mt-5 text-[13px] leading-6 text-white/82">{w.body}</p>
      </div>
    </article>
  );

  const bubbles = [
    { size: 92, top: "8%", left: "6%", delay: "0s", alt: false },
    { size: 54, top: "18%", left: "22%", delay: "-3s", alt: true },
    { size: 140, top: "62%", left: "-2%", delay: "-6s", alt: false },
    { size: 36, top: "74%", left: "16%", delay: "-1.5s", alt: true },
    { size: 110, top: "12%", left: "78%", delay: "-4s", alt: true },
    { size: 48, top: "34%", left: "88%", delay: "-8s", alt: false },
    { size: 160, top: "58%", left: "86%", delay: "-2s", alt: false },
    { size: 28, top: "48%", left: "70%", delay: "-5s", alt: true },
  ];

  return (
    <section className="relative overflow-hidden pt-28 pb-16 md:pt-32 md:pb-24">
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
      <div className="relative z-10 mx-auto max-w-[1280px] px-5 md:px-8">
        <div className="flex items-center gap-5">
          <h2 className="shrink-0 font-serif text-[36px] text-ivory md:text-[48px]">
            시모가 일하는 방식
          </h2>
          <span
            className="hidden h-px min-w-0 flex-1 sm:block"
            style={{
              background:
                "linear-gradient(90deg, #3b6eff 0%, #3b6eff 55%, rgba(59,110,255,0.45) 82%, rgba(59,110,255,0.18) 100%)",
            }}
          />
        </div>
        <p className="mt-0.5 text-[16px] leading-7 text-stone">
          우리 이것만 지키면서 일해요
        </p>
        <div className="mt-12 space-y-6">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:pr-24">
            {top.map((w, i) => renderCard(w, i))}
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:pl-24">
            {bottom.map((w, i) => renderCard(w, i + 3))}
          </div>
        </div>
      </div>
    </section>
  );
}
