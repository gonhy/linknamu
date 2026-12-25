import { links } from "@/data/profile";
import { clicksCollection } from "@/lib/mongodb";

const validIds = new Set(links.map((link) => link.id));

// POST /api/clicks/[id] → 해당 링크 클릭 수 +1, 갱신된 값 반환 { id, count }
export async function POST(_req: Request, ctx: RouteContext<"/api/clicks/[id]">) {
  const { id } = await ctx.params;

  // 등록된 링크만 집계 (아무 id나 DB에 쌓이지 않도록)
  if (!validIds.has(id)) {
    return Response.json({ error: "존재하지 않는 링크입니다." }, { status: 404 });
  }

  try {
    const doc = await (await clicksCollection()).findOneAndUpdate(
      { _id: id },
      { $inc: { count: 1 } },
      { upsert: true, returnDocument: "after" },
    );
    return Response.json({ id, count: doc?.count ?? 1 });
  } catch (err) {
    console.error("[clicks] 증가 실패", err);
    return Response.json({ error: "클릭 수를 저장하지 못했습니다." }, { status: 500 });
  }
}
