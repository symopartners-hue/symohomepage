import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[80svh] max-w-[1320px] flex-col justify-center px-5 md:px-8">
      <p className="font-mono text-[11px] tracking-[0.28em] text-gold uppercase">
        404
      </p>
      <h1 className="mt-4 font-serif text-[48px] text-ivory">없는 페이지입니다.</h1>
      <Link
        href="/about"
        className="mt-8 inline-block text-[14px] text-gold link-line"
      >
        회사 소개로
      </Link>
    </section>
  );
}
