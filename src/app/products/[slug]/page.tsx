import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactCta } from "@/components/ContactCta";
import { Reveal } from "@/components/Reveal";
import { products, type ProductSlug } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) return { title: "제품" };
  return {
    title: `${product.name} ${product.nameEn}`,
    description: product.summary,
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === (slug as ProductSlug));
  if (!product) notFound();

  const others = products.filter((p) => p.slug !== product.slug);

  return (
    <>
      <section className="relative overflow-hidden border-b border-line mesh">
        <div className="mx-auto max-w-[1320px] px-5 pt-36 pb-20 md:px-8 md:pt-44 md:pb-24">
          <p className="font-mono text-[11px] tracking-[0.28em] text-gold uppercase">
            {product.index}  /  {product.tag}
          </p>
          <h1 className="mt-5 font-serif text-[36px] leading-tight text-ivory sm:text-[48px] sm:leading-none md:text-[80px]">
            {product.name}
          </h1>
          <p className="mt-3 font-mono text-[12px] tracking-[0.28em] text-stone">
            {product.nameEn}
          </p>
          <p className="mt-8 max-w-2xl font-serif text-[24px] leading-snug text-gold md:text-[32px]">
            {product.oneLiner}
          </p>
          <p className="mt-6 max-w-2xl text-[16px] leading-8 text-ivory-dim">
            {product.summary}
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1320px] gap-12 px-5 py-24 md:px-8 lg:grid-cols-2">
        <Reveal>
          <p className="font-mono text-[11px] tracking-[0.28em] text-gold uppercase">
            Problem
          </p>
          <h2 className="mt-4 font-serif text-[32px] text-ivory">현장의 통증</h2>
          <p className="mt-6 text-[16px] leading-8 text-ivory-dim">{product.problem}</p>
        </Reveal>
        <Reveal delay={1}>
          <p className="font-mono text-[11px] tracking-[0.28em] text-gold uppercase">
            Solution
          </p>
          <h2 className="mt-4 font-serif text-[32px] text-ivory">제품의 답</h2>
          <p className="mt-6 text-[16px] leading-8 text-ivory-dim">{product.solution}</p>
        </Reveal>
      </section>

      <section className="border-y border-line bg-bg-2">
        <div className="mx-auto max-w-[1320px] px-5 py-24 md:px-8">
          <Reveal>
            <p className="font-mono text-[11px] tracking-[0.28em] text-gold uppercase">
              Capabilities
            </p>
            <h2 className="mt-4 font-serif text-[32px] text-ivory">핵심 기능</h2>
          </Reveal>
          <div className="mt-14 grid gap-4 md:grid-cols-2">
            {product.features.map((f, i) => (
              <Reveal key={f.title} delay={(Math.min(i, 3) as 0 | 1 | 2 | 3)}>
                <article className="h-full border border-line bg-bg p-8">
                  <p className="font-mono text-[11px] text-gold">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-4 font-serif text-[24px] text-ivory">{f.title}</h3>
                  <p className="mt-3 text-[14px] leading-7 text-stone">{f.desc}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-5 py-24 md:px-8">
        <p className="font-mono text-[11px] tracking-[0.28em] text-gold uppercase">
          Other products
        </p>
        <div className="mt-8 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          {others.map((p) => (
            <Link
              key={p.slug}
              href={`/products/${p.slug}`}
              className="border border-line p-6 transition hover:border-gold/40"
            >
              <p className="font-mono text-[11px] text-gold">{p.index}</p>
              <p className="mt-3 font-serif text-[22px] text-ivory">{p.name}</p>
              <p className="mt-2 text-[13px] text-stone">{p.oneLiner}</p>
            </Link>
          ))}
        </div>
      </section>

      <ContactCta />
    </>
  );
}
