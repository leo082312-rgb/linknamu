import ProfileHeader from "@/components/ProfileHeader";
import LinkList from "@/components/LinkList";
import { profile, links } from "@/data/dummy";

export default function Home() {
  return (
    <main className="flex flex-1 items-center justify-center bg-zinc-100 px-4 py-12">
      <div className="w-full max-w-md">
        <ProfileHeader profile={profile} />
        <LinkList links={links} />
        <p className="mt-10 text-center text-xs text-zinc-400">linknamu</p>
      </div>
    </main>
  );
}
