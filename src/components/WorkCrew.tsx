"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { IconArrow, IconArrowLeft } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { people } from "@/lib/data";

function useVisibleCount() {
  const [count, setCount] = useState(4);

  useEffect(() => {
    const update = () => {
      if (window.matchMedia("(max-width: 639px)").matches) setCount(1);
      else if (window.matchMedia("(max-width: 1023px)").matches) setCount(2);
      else setCount(4);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return count;
}

const arrowClass =
  "absolute top-[88px] z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-line-strong bg-white text-ivory shadow-[0_8px_24px_rgba(17,24,39,0.08)] transition hover:border-gold hover:text-gold";

export function WorkCrew() {
  const visible = useVisibleCount();
  const loop = visible;
  const slides = [...people.slice(-loop), ...people, ...people.slice(0, loop)];
  const [index, setIndex] = useState(loop);
  const [animate, setAnimate] = useState(true);
  const locked = useRef(false);

  useEffect(() => {
    setAnimate(false);
    setIndex(loop);
    locked.current = false;
  }, [loop]);

  const go = (dir: 1 | -1) => {
    if (locked.current) return;
    locked.current = true;
    setAnimate(true);
    setIndex((current) => current + dir);
  };

  const handleEnd = () => {
    if (index >= people.length + loop) {
      setAnimate(false);
      setIndex(loop);
    } else if (index < loop) {
      setAnimate(false);
      setIndex(index + people.length);
    }
    locked.current = false;
  };

  return (
    <section className="relative bg-white pb-20 pt-12 md:pb-28 md:pt-20">
      <div className="tech-grid pointer-events-none absolute inset-0 opacity-50" />
      <div className="relative mx-auto max-w-[1320px] px-5 md:px-8">
        <Reveal>
          <div className="flex items-center gap-5">
            <span
              className="hidden h-px min-w-0 flex-1 sm:block"
              style={{
                background:
                  "linear-gradient(90deg, rgba(59,110,255,0.18) 0%, rgba(59,110,255,0.45) 18%, #3b6eff 45%, #3b6eff 100%)",
              }}
            />
            <h2 className="shrink-0 font-serif text-[36px] text-ivory md:text-[48px]">
              팀원소개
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
            각 부서의 팀장을 소개합니다
          </p>
        </Reveal>

        <div className="relative mt-12 px-14 md:px-16">
          <div className="overflow-hidden">
            <div
              className={`flex ${animate ? "transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" : ""}`}
              style={{
                width: `${(slides.length * 100) / visible}%`,
                transform: `translateX(-${(index * 100) / slides.length}%)`,
              }}
              onTransitionEnd={(e) => {
                if (e.target !== e.currentTarget) return;
                handleEnd();
              }}
            >
              {slides.map((p, i) => {
                const mystery = !p.image;
                return (
                  <article
                    key={`${p.name}-${i}`}
                    className="group shrink-0 select-none px-2 text-center"
                    style={{ width: `${100 / slides.length}%` }}
                    onDragStart={(e) => e.preventDefault()}
                  >
                    <div className="relative mx-auto h-44 w-44">
                      {mystery ? (
                        <>
                          <span className="crew-ring crew-ring-always" />
                          <span className="crew-ring crew-ring-delay crew-ring-always" />
                        </>
                      ) : (
                        <>
                          <span className="crew-ring" />
                          <span className="crew-ring crew-ring-delay" />
                        </>
                      )}
                      <span className="absolute inset-[22%] rounded-full bg-gold/10" />
                      {mystery ? (
                        <span className="relative z-10 flex h-full w-full items-center justify-center font-serif text-[88px] leading-none text-gold">
                          ?
                        </span>
                      ) : (
                        <Image
                          src={p.image}
                          alt={p.name}
                          width={400}
                          height={400}
                          unoptimized
                          draggable={false}
                          onDragStart={(e) => e.preventDefault()}
                          className="no-drag relative z-10 h-full w-full object-contain transition duration-500 group-hover:scale-105"
                        />
                      )}
                    </div>
                    <p className="mt-4 font-serif text-[28px] text-ivory">{p.name}</p>
                    {mystery ? null : (
                      <>
                        <p className="mt-1.5 font-mono text-[15px] tracking-tight text-ivory-dim">
                          {p.role}
                        </p>
                        <p className="mt-1 text-[14px] text-stone">{p.team}</p>
                      </>
                    )}
                  </article>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            aria-label="이전 구성원"
            onClick={() => go(-1)}
            className={`${arrowClass} left-0`}
          >
            <IconArrowLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="다음 구성원"
            onClick={() => go(1)}
            className={`${arrowClass} right-0`}
          >
            <IconArrow className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
