import type { Metadata } from "next";
import { ServiceBanner } from "@/components/ServiceBanner";
import { ServiceView } from "@/components/ServiceView";

export const metadata: Metadata = {
  title: "Service",
  description:
    "시모파트너스 서비스 — 개발, 영상, 마케팅, 디자인, CS 아웃소싱 및 진행 프로세스.",
};

export default function ServicePage() {
  return (
    <>
      <ServiceBanner />
      <ServiceView />
    </>
  );
}
