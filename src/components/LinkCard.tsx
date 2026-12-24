import type { LinkItem, LinkTheme } from "@/data/profile";
import CopyCard from "@/components/CopyCard";

// 공통 글래스 카드 + 레이아웃 (스타일 상세는 globals.css)
const base =
  "glass-card block w-full rounded-2xl px-6 py-4 text-center text-[15px] font-medium tracking-tight";

const themes: Record<LinkTheme, string> = {
  default: "glass-default",
  instagram: "glass-neon", // 반짝이는 분홍 + 파란 네온
  kakao: "glass-kakao", // 갈색 테두리 + 노란 배경
  github: "glass-github", // 하얀 테두리 + 검은 배경
};

export default function LinkCard({ title, url, copyText, theme = "default" }: LinkItem) {
  const className = `${base} ${themes[theme]}`;

  if (copyText !== undefined) {
    return <CopyCard title={title} copyText={copyText} className={className} />;
  }

  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className={className}>
      <span className="relative">{title}</span>
    </a>
  );
}
