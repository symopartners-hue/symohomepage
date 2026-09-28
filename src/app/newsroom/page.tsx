import type { Metadata } from "next";
import { NewsroomView } from "@/components/NewsroomView";

export const metadata: Metadata = {
  title: "Newsroom",
  description: "시모파트너스 뉴스룸. 보도자료와 블로그로 성장의 기록을 남깁니다.",
};

export default function NewsroomPage() {
  return <NewsroomView />;
}
