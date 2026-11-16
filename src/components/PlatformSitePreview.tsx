"use client";

import { useLayoutEffect, useRef, useState } from "react";

const DESKTOP_VIEWPORT_WIDTH = 1280;

type PlatformSitePreviewProps = {
  src: string;
  url: string;
  title: string;
  eager?: boolean;
  className?: string;
};

export function PlatformSitePreview({
  src,
  url,
  title,
  eager = false,
  className = "",
}: PlatformSitePreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ width: 742, height: 460 });

  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const update = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setBox({ width: rect.width, height: rect.height });
      }
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const scale = box.width / DESKTOP_VIEWPORT_WIDTH;
  const iframeHeight = scale > 0 ? Math.ceil(box.height / scale) : 800;

  return (
    <div
      ref={containerRef}
      className={`group relative min-h-[240px] w-full overflow-hidden bg-white sm:min-h-[320px] lg:min-h-[460px] ${className}`}
    >
      <iframe
        src={src}
        title={`${title} 웹사이트 미리보기`}
        loading={eager ? "eager" : "lazy"}
        style={{
          width: `${DESKTOP_VIEWPORT_WIDTH}px`,
          height: `${iframeHeight}px`,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
        }}
        className="absolute top-0 left-0 block border-0 bg-white"
      />
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto absolute right-3 bottom-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-[#0b1220]/80 px-3 py-1.5 text-[12px] font-medium text-white opacity-0 backdrop-blur-sm transition duration-200 group-hover:opacity-100 hover:bg-[#0b1220]"
      >
        사이트 열기 ↗
      </a>
    </div>
  );
}
