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
        className="h-32 w-32 rounded-full object-cover ring-4 ring-white/80 shadow-[0_10px_30px_-10px_rgb(60_110_160_/_0.35)]"
      />
      <h1 className="mt-5 text-xl font-bold tracking-tight text-slate-900">{profile.name}</h1>
      <p className="mt-1.5 text-sm font-medium text-slate-600">{profile.bio}</p>
    </header>
  );
}
