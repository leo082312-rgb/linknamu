import type { LinkItem } from "@/data/dummy";

export default function LinkCard({ link }: { link: LinkItem }) {
  // 메일 링크는 새 탭 없이 바로 메일 앱을 연다
  const external = !link.url.startsWith("mailto:");
  return (
    <a
      href={link.url}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="flex w-full items-center justify-between rounded-2xl border border-zinc-200 bg-white px-5 py-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md active:translate-y-0"
    >
      <span className="font-semibold text-zinc-900">{link.title}</span>
      <span aria-hidden className="text-zinc-400">
        →
      </span>
    </a>
  );
}
