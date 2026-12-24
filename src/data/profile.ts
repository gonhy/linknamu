export type Profile = {
  name: string;
  bio: string;
  imageUrl: string;
};

export type LinkTheme = "default" | "instagram" | "kakao" | "github";

export type LinkIcon = "instagram" | "kakaotalk" | "github";

export type LinkItem = {
  id: string;
  title: string;
  theme?: LinkTheme;
  icon?: LinkIcon; // 카드 왼쪽에 표시할 로고
} & (
  | { url: string; copyText?: never } // 클릭하면 새 탭으로 이동
  | { copyText: string; url?: never } // 클릭하면 텍스트를 클립보드에 복사
);

export const profile: Profile = {
  name: "박지원",
  bio: "반도체 METAL 엔지니어입니다. 클로드 코딩을 공부하고 있어요.",
  // 사진 등록 전까지 파란 단색 이미지 사용
  imageUrl: "/profile-blue.svg",
};

export const links: LinkItem[] = [
  {
    id: "instagram",
    title: "Instagram @gonhy_",
    url: "https://www.instagram.com/gonhy_/",
    theme: "instagram",
    icon: "instagram",
  },
  {
    id: "kakaotalk",
    title: "KakaoTalk ID: dlwksp12",
    copyText: "dlwksp12",
    theme: "kakao",
    icon: "kakaotalk",
  },
  {
    id: "github",
    title: "GitHub · linknamu",
    url: "https://github.com/gonhy/linknamu",
    theme: "github",
    icon: "github",
  },
];
