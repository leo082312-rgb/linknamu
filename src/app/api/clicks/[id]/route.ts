import { getClicksCollection } from "@/lib/mongodb";
import { links } from "@/data/dummy";

// 링크 하나의 클릭 수를 1 올리고, 올라간 값을 돌려준다: { id, count }
export async function POST(_req: Request, ctx: RouteContext<"/api/clicks/[id]">) {
  const { id } = await ctx.params;

  // 등록된 링크 id만 허용 (아무 값이나 DB에 쌓이지 않게)
  if (!links.some((l) => l.id === id)) {
    return Response.json({ error: "없는 링크예요" }, { status: 404 });
  }

  try {
    const col = await getClicksCollection();
    const doc = await col.findOneAndUpdate(
      { _id: id },
      { $inc: { count: 1 } },
      { upsert: true, returnDocument: "after" },
    );
    return Response.json({ id, count: doc?.count ?? 1 });
  } catch (err) {
    console.error("클릭 수 저장 실패", err);
    return Response.json({ error: "클릭 수를 저장하지 못했어요" }, { status: 500 });
  }
}
