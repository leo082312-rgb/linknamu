import type { LinkItem } from "@/data/dummy";

export default function LinkCard({ link }: { link: LinkItem }) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex w-full items-center justify-between rounded-2xl border border-zinc-200 bg-white px-5 py-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md active:translate-y-0"
    >
      <span className="font-semibold text-zinc-900">{link.title}</span>
      <span aria-hidden className="text-zinc-400">
        →
      </span>
    </a>
  );
}
