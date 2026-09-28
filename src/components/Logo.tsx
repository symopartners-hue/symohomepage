import Image from "next/image";
import Link from "next/link";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/about" className={`flex items-center ${className}`} aria-label="시모파트너스 소개">
      <Image
        src="/logo.png"
        alt="SYMO PARTNERS"
        width={912}
        height={330}
        className="h-10 w-auto md:h-12"
        priority
      />
    </Link>
  );
}
