"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { IconArrowUpRight } from "./Icons";
import { Logo } from "./Logo";
import { nav } from "@/lib/data";

const navFont =
  "font-[family-name:var(--font-geist-sans)] text-[18px] font-medium tracking-tight";

function navClass(active: boolean) {
  return `relative flex h-full items-center transition-colors after:absolute after:bottom-0 after:left-1/2 after:h-[2px] after:w-24 after:-translate-x-1/2 after:transition-colors ${
    active
      ? "text-ivory after:bg-gold"
      : "text-ivory-dim after:bg-transparent hover:text-ivory"
  }`;
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const onBusiness = pathname === "/business";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-white ${onBusiness ? "" : "border-b border-line"}`}
    >
      <div className="relative mx-auto flex h-[80px] max-w-[1320px] items-center px-5 md:px-8">
        <div className="relative z-10 flex shrink-0 items-center">
          <Logo />
        </div>

        <nav
          className={`absolute top-0 -bottom-px left-1/2 hidden -translate-x-1/2 items-stretch gap-12 lg:flex ${navFont}`}
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={navClass(
                pathname === item.href ||
                  pathname.startsWith(item.href + "/") ||
                  (item.href === "/business" && pathname.startsWith("/products")),
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="relative z-10 -mb-px ml-auto flex h-[calc(100%+1px)] items-center">
          <a
            href="https://www.jobkorea.co.kr/"
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden gap-1 lg:inline-flex ${navFont} ${navClass(false)}`}
          >
            Career
            <IconArrowUpRight className="h-[18px] w-[18px]" />
          </a>
          <button
            type="button"
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
            aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
            onClick={() => setOpen((v) => !v)}
          >
            <span
              className={`h-px w-5 bg-ivory transition ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
            />
            <span
              className={`h-px w-5 bg-ivory transition ${open ? "opacity-0" : ""}`}
            />
            <span
              className={`h-px w-5 bg-ivory transition ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
            />
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-line bg-white lg:hidden">
          <div className="flex max-h-[calc(100vh-80px)] flex-col overflow-y-auto px-6 py-8">
            {nav.map((item) => (
              <div key={item.href} className="border-b border-line py-4">
                <Link
                  href={item.href}
                  className="block font-[family-name:var(--font-geist-sans)] text-[28px] font-medium tracking-tight text-ivory"
                >
                  {item.label}
                </Link>
              </div>
            ))}
            <div className="border-b border-line py-4">
              <a
                href="https://www.jobkorea.co.kr/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-[family-name:var(--font-geist-sans)] text-[28px] font-medium tracking-tight text-ivory"
              >
                Career
                <IconArrowUpRight className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
