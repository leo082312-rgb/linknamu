import { connection } from "next/server";
import { getClicksCollection } from "@/lib/mongodb";
import { links } from "@/data/dummy";

// 모든 링크의 현재 클릭 수를 한 번에 돌려준다: { "1": 10, "2": 3, ... }
export async function GET() {
  await connection(); // 빌드 때 미리 만들지 않고 요청마다 DB에서 읽는다

  try {
    const col = await getClicksCollection();
    const ids = links.map((l) => l.id);
    const docs = await col.find({ _id: { $in: ids } }).toArray();

    const counts: Record<string, number> = Object.fromEntries(ids.map((id) => [id, 0]));
    for (const d of docs) counts[d._id] = d.count;

    return Response.json(counts, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    console.error("클릭 수 조회 실패", err);
    return Response.json({ error: "클릭 수를 불러오지 못했어요" }, { status: 500 });
  }
}
