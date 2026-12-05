"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { IconChevron, IconSearch } from "@/components/Icons";
import { news } from "@/lib/data";

const press = news.filter((n) => n.kind === "press");

const filters = ["전체", "기업", "성장", "연구"] as const;

export function NewsroomView() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<(typeof filters)[number]>("전체");
  const [open, setOpen] = useState(false);
  const filterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: MouseEvent) => {
      if (!filterRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    return () => document.removeEventListener("mousedown", onPointer);
  }, [open]);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return press.filter((n) => {
      if (filter !== "전체" && n.category !== filter) return false;
      if (!q) return true;
      return (
        n.title.toLowerCase().includes(q) ||
        n.excerpt.toLowerCase().includes(q) ||
        n.category.toLowerCase().includes(q) ||
        n.date.includes(q)
      );
    });
  }, [query, filter]);

  return (
    <div className="bg-white">
      <section className="mx-auto max-w-[1320px] px-5 pt-28 pb-3 md:px-8 md:pt-32">
        <p className="text-[13px] text-stone">주식회사 시모파트너스</p>
        <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="font-serif text-[32px] leading-none text-ivory sm:text-[36px] md:text-[52px]">
            보도자료
          </h1>
          <div className="flex items-center gap-2">
            <div ref={filterRef} className="relative">
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                className="flex h-10 min-w-[112px] items-center justify-between gap-6 border border-ivory px-3.5 text-[14px] text-ivory"
              >
                {filter}
                <IconChevron className="h-4 w-4 text-ivory" />
              </button>
              {open ? (
                <div className="absolute top-full right-0 z-20 mt-1 min-w-full border border-ivory bg-white py-1">
                  {filters.map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => {
                        setFilter(f);
                        setOpen(false);
                      }}
                      className={`block w-full px-3.5 py-2 text-left text-[14px] ${
                        filter === f
                          ? "bg-bg-2 text-ivory"
                          : "text-ivory hover:bg-bg-2"
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
            <label className="flex h-10 min-w-0 flex-1 items-center justify-between gap-3 border border-ivory px-3.5 sm:w-[220px] sm:flex-none">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search"
                className="w-full border-0 bg-transparent text-[14px] text-ivory shadow-none outline-none ring-0 placeholder:text-stone focus:border-0 focus:outline-none focus:ring-0 focus:shadow-none"
                style={{ boxShadow: "none" }}
              />
              <IconSearch className="h-4 w-4 shrink-0 text-ivory" />
            </label>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-5 pb-20 md:px-8 md:pb-28">
        <div className="mt-8 divide-y divide-line border-y border-line">
          {list.length === 0 ? (
            <p className="py-16 text-center text-[15px] text-stone">
              검색 결과가 없습니다
            </p>
          ) : (
            list.map((n) => (
              <article
                key={n.slug}
                className="grid gap-6 md:grid-cols-12 md:items-start md:gap-10"
              >
                <div className="py-8 md:col-span-8">
                  <span className="inline-block bg-ivory px-2 py-0.5 text-[11px] font-medium tracking-wide text-white">
                    {n.category}
                  </span>
                  <h2 className="mt-3 flex items-center gap-3 text-[20px] font-semibold leading-snug text-ivory md:text-[22px]">
                    <span>{n.title}</span>
                  </h2>
                  <p className="mt-2 text-[13px] text-stone">{n.date}</p>
                  <p className="mt-3 max-w-2xl whitespace-pre-line text-[14px] leading-6 text-stone">
                    {n.excerpt}
                  </p>
                </div>
                <div className="flex items-center justify-end py-3 md:col-span-4 md:py-4">
                  <div className="news-badge relative aspect-[4/3] w-full max-w-[280px] overflow-hidden">
                    <div className="galaxy-dust-far" aria-hidden />
                    <div className="galaxy-dust" aria-hidden />
                    <div className="news-badge-plate absolute inset-x-6 inset-y-6 z-10">
                      <Image
                        src={n.image}
                        alt=""
                        fill
                        sizes="240px"
                        className="object-contain p-4"
                      />
                    </div>
                    <div className="light-sweep z-20" aria-hidden />
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
