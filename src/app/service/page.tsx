import type { Metadata } from "next";
import { ServiceBanner } from "@/components/ServiceBanner";
import { ServiceView } from "@/components/ServiceView";

export const metadata: Metadata = {
  title: "Service",
  description:
    "시모파트너스 서비스 — 종합광고, 영상기획·편집·제작, 외주 실행 예시.",
};

export default function ServicePage() {
  return (
    <>
      <ServiceBanner />
      <ServiceView />
    </>
  );
}
