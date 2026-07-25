"use client";

import Link from "next/link";

interface LanguageToggleProps {
  current: "ja" | "ko";
}

const activeClass =
  "px-3 py-1 rounded-full bg-accent3 text-primary font-bold transition-colors";
const inactiveClass =
  "px-3 py-1 rounded-full text-accent2 hover:text-accent3 transition-colors";

export default function LanguageToggle({ current }: LanguageToggleProps) {
  // 한국어(마케터) 페이지에서는 일본어(풀스택 개발자) 버전으로 넘어가는 JP 버튼을 숨긴다.
  if (current === "ko") return null;

  return (
    <nav
      aria-label="Language"
      className="fixed top-4 right-4 sm:top-6 sm:right-6 z-[60] flex items-center gap-1 rounded-full border border-accent1/30 bg-primary/70 backdrop-blur-sm px-1 py-1 text-xs sm:text-sm"
    >
      <Link
        href="/"
        hrefLang="ja"
        className={inactiveClass}
      >
        JP
      </Link>
      <Link
        href="/ko"
        hrefLang="ko"
        className={current === "ja" ? activeClass : inactiveClass}
      >
        KO
      </Link>
    </nav>
  );
}
