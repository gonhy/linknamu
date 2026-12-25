import { MongoClient, type Collection } from "mongodb";

const uri = process.env.MONGODB_URL;
const DB_NAME = "linknamu";

// 링크 하나당 문서 하나: { _id: 링크 id, count: 클릭 수 }
export type ClickDoc = { _id: string; count: number };

// 개발 중 핫 리로드 때마다 새 연결이 생기지 않도록 전역에 보관
const globalForMongo = globalThis as unknown as { _mongoClient?: Promise<MongoClient> };

function getClient(): Promise<MongoClient> {
  if (!uri) {
    throw new Error("MONGODB_URL 환경 변수가 없습니다. .env.local을 확인하세요.");
  }
  if (!globalForMongo._mongoClient) {
    globalForMongo._mongoClient = new MongoClient(uri).connect().catch((err) => {
      // 연결 실패 시 다음 요청에서 다시 시도할 수 있게 비움
      globalForMongo._mongoClient = undefined;
      throw err;
    });
  }
  return globalForMongo._mongoClient;
}

export async function clicksCollection(): Promise<Collection<ClickDoc>> {
  const client = await getClient();
  return client.db(DB_NAME).collection<ClickDoc>("clicks");
}
