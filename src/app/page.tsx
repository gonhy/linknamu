import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="flex flex-1 justify-center bg-zinc-50 px-5 py-14 dark:bg-black">
      <div className="w-full max-w-md">
        <ProfileHeader {...profile} />

        <ul className="mt-10 flex flex-col gap-6">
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
