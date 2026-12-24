"use client";

import { useState, type ReactNode } from "react";

type Props = {
  title: string;
  copyText: string;
  className: string;
  icon?: ReactNode;
};

export default function CopyCard({ title, copyText, className, icon }: Props) {
  const [copied, setCopied] = useState(false);

  async function handleClick() {
    try {
      await navigator.clipboard.writeText(copyText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // 클립보드 접근이 막힌 환경에서는 직접 복사할 수 있게 보여줌
      window.prompt("아이디를 복사하세요", copyText);
    }
  }

  return (
    <button type="button" onClick={handleClick} className={`${className} cursor-pointer`}>
      {icon}
      <span aria-live="polite">{copied ? "복사됐어요! ✓" : title}</span>
    </button>
  );
}
