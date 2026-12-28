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
      className="group flex w-full items-center justify-between rounded-3xl border border-white/70 bg-white/40 px-6 py-5 shadow-[0_8px_24px_-12px_rgb(150_100_60_/_0.25)] backdrop-blur-xl transition duration-300 ease-out hover:bg-white/55 hover:shadow-[0_12px_28px_-12px_rgb(150_100_60_/_0.32)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700/40 active:scale-[0.99]"
    >
      <span className="font-semibold text-stone-800">{link.title}</span>
      <span className="flex items-center gap-3">
        <span className="text-xs tabular-nums text-stone-400">{count.toLocaleString("ko-KR")}회</span>
        <span
          aria-hidden
          className="text-stone-400 transition-transform duration-300 ease-out group-hover:translate-x-0.5"
        >
          →
        </span>
      </span>
    </a>
  );
}
