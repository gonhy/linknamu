import type { IconType } from "react-icons";
import { SiGithub, SiInstagram, SiKakaotalk } from "react-icons/si";
import type { LinkIcon, LinkItem, LinkTheme } from "@/data/profile";
import CopyCard from "@/components/CopyCard";

// 공통 글래스 카드 + 레이아웃 (스타일 상세는 globals.css)
const base =
  "glass-card flex w-full items-center justify-center rounded-2xl px-16 py-4 text-center text-[15px] font-medium tracking-tight";

const themes: Record<LinkTheme, string> = {
  default: "glass-default",
  instagram: "glass-neon", // 반짝이는 분홍 + 파란 네온
  kakao: "glass-kakao", // 갈색 테두리 + 노란 배경
  github: "glass-github", // 하얀 테두리 + 검은 배경
};

const icons: Record<LinkIcon, IconType> = {
  instagram: SiInstagram,
  kakaotalk: SiKakaotalk,
  github: SiGithub,
};

type Props = LinkItem & {
  count: number;
  onClick: () => void;
};

export default function LinkCard({
  title,
  url,
  copyText,
  theme = "default",
  icon,
  count,
  onClick,
}: Props) {
  const className = `${base} ${themes[theme]}`;
  const Icon = icon ? icons[icon] : null;

  // 로고는 왼쪽, 클릭 수는 오른쪽에 고정, 제목은 가운데 정렬 유지
  const iconNode = Icon ? (
    <Icon aria-hidden className="absolute left-5 h-5 w-5 shrink-0" />
  ) : null;
  const countNode = (
    <span className="absolute right-5 text-xs font-normal tabular-nums opacity-70">
      <span className="sr-only">클릭 수 </span>
      {count.toLocaleString("ko-KR")}회
    </span>
  );

  if (copyText !== undefined) {
    return (
      <CopyCard
        title={title}
        copyText={copyText}
        className={className}
        icon={iconNode}
        extra={countNode}
        onClick={onClick}
      />
    );
  }

  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className={className} onClick={onClick}>
      {iconNode}
      <span className="relative">{title}</span>
      {countNode}
    </a>
  );
}
