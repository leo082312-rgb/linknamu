import Image from "next/image";
import type { Profile } from "@/data/dummy";

export default function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={profile.imageUrl}
        alt={`${profile.name} 프로필 사진`}
        width={128}
        height={128}
        priority
        className="h-32 w-32 rounded-full object-cover ring-4 ring-white shadow-md"
      />
      <h1 className="mt-4 text-xl font-bold text-zinc-900">{profile.name}</h1>
      <p className="mt-1 text-sm text-zinc-500">{profile.bio}</p>
    </header>
  );
}
