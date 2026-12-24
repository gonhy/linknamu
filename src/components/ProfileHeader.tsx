import Image from "next/image";
import type { Profile } from "@/data/profile";

export default function ProfileHeader({ name, bio, imageUrl }: Profile) {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="avatar-frame">
        <Image
          src={imageUrl}
          alt={`${name} 프로필 사진`}
          width={144}
          height={144}
          priority
          className="h-28 w-28 rounded-full object-cover sm:h-32 sm:w-32"
        />
      </div>
      <h1 className="mt-6 text-2xl font-semibold tracking-tight text-slate-50">{name}</h1>
      <p className="mt-2.5 max-w-xs text-sm leading-relaxed text-white">{bio}</p>
    </header>
  );
}
