import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "정윤수 | zero to one, 직접 사업을 굴려 본 사람",
  description:
    "대표로 3년간 사업을 운영하며 마케팅을 기반으로 여러 프로젝트를 세우고 관리해 왔습니다. 게임 5개 기획·개발, 자동화 도구 직접 개발, 한국어·일본어.",
  openGraph: {
    title: "정윤수 | zero to one, 직접 사업을 굴려 본 사람",
    description:
      "대표로 3년 사업 운영 · 마케팅 기반 프로젝트 관리 · 게임 기획·개발 · 한일.",
    locale: "ko_KR",
    images: ["/og-image.png"],
  },
};

export default function KoreanRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
