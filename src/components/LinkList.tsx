"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/data/dummy";

export default function LinkList({ links }: { links: LinkItem[] }) {
  // 데이터를 받기 전에는 모두 0회
  const [counts, setCounts] = useState<Record<string, number>>(() =>
    Object.fromEntries(links.map((l) => [l.id, 0])),
  );

  // 페이지가 열릴 때 모든 링크의 클릭 수를 한 번에 가져온다
  useEffect(() => {
    let cancelled = false;
    fetch("/api/clicks", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: Record<string, number> | null) => {
        // 받는 사이에 누른 클릭이 있으면 서버 값보다 작아지지 않게 큰 값을 쓴다
        if (data && !cancelled) {
          setCounts((prev) => {
            const next = { ...prev };
            for (const [id, n] of Object.entries(data)) next[id] = Math.max(n, prev[id] ?? 0);
            return next;
          });
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  // 카드를 누르면 화면에서 바로 +1, 서버에도 +1 요청
  function handleClick(id: string) {
    setCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
    fetch(`/api/clicks/${id}`, { method: "POST", keepalive: true })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { count?: number } | null) => {
        if (typeof data?.count === "number") {
          const count = data.count;
          setCounts((prev) => ({ ...prev, [id]: Math.max(count, prev[id] ?? 0) }));
        }
      })
      .catch(() => {});
  }

  return (
    <ul className="mt-12 flex flex-col gap-5 sm:gap-6">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard link={link} count={counts[link.id] ?? 0} onClick={() => handleClick(link.id)} />
        </li>
      ))}
    </ul>
  );
}
