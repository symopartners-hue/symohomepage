import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Sans_KR } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { company } from "@/lib/data";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const sansKr = Noto_Sans_KR({
  variable: "--font-sans-kr",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.symopartners.com"),
  title: {
    default: "시모파트너스 | 플랫폼으로 현장을 운영합니다",
    template: "%s | 시모파트너스",
  },
  description:
    "주식회사 시모파트너스. 두르미온·조합원24·편해지니·품이음·붕붕이 등 자체 플랫폼을 기획·개발·운영하고, 종합광고와 영상기획까지 한 회사에서 실행합니다.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "시모파트너스 | 플랫폼으로 현장을 운영합니다",
    description:
      "IT 기술과 현장 실행력을 동시에 갖춘 시모파트너스. 조합·회원 관리 플랫폼, 종합광고, 영상기획.",
    locale: "ko_KR",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} ${sansKr.variable} h-full antialiased`}
    >
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body className="flex min-h-full flex-col overflow-x-clip bg-bg text-ivory">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: company.name,
              telephone: company.phone,
              email: company.email,
              address: {
                "@type": "PostalAddress",
                streetAddress: "상암로4길 23 웰빙타워 203호",
                addressLocality: "강동구",
                addressRegion: "서울특별시",
                addressCountry: "KR",
              },
              founder: company.ceo,
            }),
          }}
        />
      </body>
    </html>
  );
}
