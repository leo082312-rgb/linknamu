import ProfileHeader from "@/components/ProfileHeader";
import LinkList from "@/components/LinkList";
import { profile, links } from "@/data/dummy";

export default function Home() {
  return (
    <main className="flex flex-1 items-center justify-center px-6 py-16 sm:px-8">
      <div className="w-full max-w-[26rem]">
        <ProfileHeader profile={profile} />
        <LinkList links={links} />
        <p className="mt-12 text-center text-xs tracking-wide text-slate-500">linknamu</p>
      </div>
    </main>
  );
}
