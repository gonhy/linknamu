import { connection } from "next/server";
import { links } from "@/data/profile";
import { clicksCollection } from "@/lib/mongodb";

// GET /api/clicks → 모든 링크의 클릭 수를 한 번에 반환 { [링크 id]: 클릭 수 }
export async function GET() {
  await connection(); // 매 요청마다 최신 값을 읽도록 (빌드 시 고정 X)

  try {
    const ids = links.map((link) => link.id);
    const docs = await (await clicksCollection()).find({ _id: { $in: ids } }).toArray();

    const counts: Record<string, number> = Object.fromEntries(ids.map((id) => [id, 0]));
    for (const doc of docs) counts[doc._id] = doc.count;

    return Response.json(counts, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    console.error("[clicks] 조회 실패", err);
    return Response.json({ error: "클릭 수를 불러오지 못했습니다." }, { status: 500 });
  }
}
