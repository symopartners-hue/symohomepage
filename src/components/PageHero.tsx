export function PageHero({
  kicker,
  title,
  titleAccent,
  desc,
}: {
  kicker: string;
  title: string;
  titleAccent?: string;
  desc?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line mesh">
      <div className="aurora" aria-hidden />
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-50" />
      <div className="orb orb-a" aria-hidden />
      <div className="mx-auto max-w-[1320px] px-5 pt-36 pb-20 md:px-8 md:pt-44 md:pb-28">
        <p className="text-[15px] font-semibold text-gold">{kicker}</p>
        <h1 className="mt-4 max-w-4xl font-serif text-[32px] leading-[1.2] text-ivory sm:text-[40px] md:text-[64px]">
          {title}
          {titleAccent ? (
            <>
              <br />
              <span className="text-gold">{titleAccent}</span>
            </>
          ) : null}
        </h1>
        {desc ? (
          <p className="mt-7 max-w-xl text-[16px] leading-8 text-ivory-dim md:text-[18px]">
            {desc}
          </p>
        ) : null}
      </div>
    </section>
  );
}
