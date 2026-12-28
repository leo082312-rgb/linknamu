import type { LinkItem } from "@/data/dummy";

type Props = {
  link: LinkItem;
  count: number;
  onClick?: () => void;
};

export default function LinkCard({ link, count, onClick }: Props) {
  // 메일 링크는 새 탭 없이 바로 메일 앱을 연다
  const external = !link.url.startsWith("mailto:");
  return (
    <a
      href={link.url}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onClick={onClick}
      className="group flex w-full items-center justify-between rounded-3xl border border-white/70 bg-white/35 px-6 py-5 shadow-[0_8px_24px_-12px_rgb(60_110_160_/_0.22)] backdrop-blur-xl backdrop-saturate-150 transition duration-200 ease-out hover:-translate-y-0.5 hover:bg-white/50 hover:shadow-[0_14px_30px_-12px_rgb(60_110_160_/_0.4)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700/40 active:scale-[0.97]"
    >
      <span className="flex items-center gap-3">
        <span aria-hidden className="text-xl leading-none">
          {link.emoji}
        </span>
        <span className="font-semibold text-slate-900">{link.title}</span>
      </span>
      <span className="flex items-center gap-3">
        <span className="text-xs font-medium tabular-nums text-slate-600">{count.toLocaleString("ko-KR")}회</span>
        <span
          aria-hidden
          className="text-slate-600 transition-transform duration-200 ease-out group-hover:translate-x-[3px]"
        >
          →
        </span>
      </span>
    </a>
  );
}
