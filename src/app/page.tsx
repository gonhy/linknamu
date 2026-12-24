import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    // 좌우 여백: 모바일 32px, 태블릿 이상 48px
    <main className="flex flex-1 justify-center px-8 py-16 sm:px-12 sm:py-24">
      <div className="w-full max-w-md">
        <ProfileHeader {...profile} />

        <ul className="mt-12 flex flex-col gap-4">
          {links.map((link) => (
            <li key={link.id}>
              <LinkCard {...link} />
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
