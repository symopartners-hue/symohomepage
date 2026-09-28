import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ContactCta } from "@/components/ContactCta";
import { Reveal } from "@/components/Reveal";
import { products } from "@/lib/data";

const thumbs = [
  "/placeholder.jpg",
  "/placeholder.jpg",
  "/placeholder.jpg",
  "/placeholder.jpg",
  "/placeholder.jpg",
] as const;

export const metadata: Metadata = {
  title: "제품",
  description:
    "두르미온, 조합원24, 분양배, 품이음, 편해지니 — 시모파트너스의 자체 제품 라인업.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        kicker="Products"
        title="현장에서 쓰는 소프트웨어를"
        titleAccent="우리가 직접 만듭니다."
        desc="외주 툴을 모아 쓰지 않습니다. 조합·분양·회원 운영의 실제 통증을 제품으로 바꿨습니다."
      />

      <section className="mx-auto max-w-[1320px] px-5 py-20 md:px-8">
        <div className="space-y-6">
          {products.map((p, i) => (
            <Reveal key={p.slug} delay={(Math.min(i, 4) as 0 | 1 | 2 | 3 | 4)}>
              <Link
                href={`/products/${p.slug}`}
                className="group grid gap-8 border border-line bg-bg-2 p-8 transition hover:border-gold/40 hover:bg-bg-3 md:grid-cols-12 md:p-12"
              >
                <div className="relative h-40 overflow-hidden rounded-2xl md:col-span-3 md:h-auto md:min-h-[160px]">
                  <Image
                    src={thumbs[i] ?? "/placeholder.jpg"}
                    alt={p.name}
                    fill
                    sizes="(min-width: 768px) 240px, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="md:col-span-3">
                  <p className="font-mono text-[11px] tracking-[0.22em] text-gold">
                    {p.index}  /  {p.tag}
                  </p>
                  <h2 className="mt-4 font-serif text-[40px] text-ivory md:text-[48px]">
                    {p.name}
                  </h2>
                  <p className="mt-1 font-mono text-[11px] tracking-[0.2em] text-stone">
                    {p.nameEn}
                  </p>
                </div>
                <div className="md:col-span-5">
                  <p className="text-[18px] leading-8 text-ivory">{p.oneLiner}</p>
                  <p className="mt-4 text-[15px] leading-7 text-stone">{p.summary}</p>
                </div>
                <div className="flex items-end justify-end md:col-span-1">
                  <span className="font-mono text-gold transition group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <ContactCta />
    </>
  );
}
