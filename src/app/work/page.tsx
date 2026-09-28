import type { Metadata } from "next";
import { WorkBenefits } from "@/components/WorkBenefits";
import { WorkCardNews } from "@/components/WorkCardNews";
import { WorkCrew } from "@/components/WorkCrew";

export const metadata: Metadata = {
  title: "Work",
  description:
    "SYMO work culture and benefits: leadership, goals, challenge, passion, collaboration.",
};

export default function WorkPage() {
  return (
    <>
      <div className="work-ways-bg">
        <WorkCardNews />
        <WorkBenefits />
      </div>
      <WorkCrew />
    </>
  );
}
