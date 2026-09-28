import type { Metadata } from "next";
import { AboutView } from "@/components/AboutView";

export const metadata: Metadata = {
  title: "회사소개",
  description:
    "주식회사 시모파트너스 — IT 플랫폼과 현장 실행력을 동시에 갖춘 조합·회원 관리 기업.",
};

export default function AboutPage() {
  return <AboutView />;
}
