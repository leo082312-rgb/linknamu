import { MongoClient, type Collection } from "mongodb";

// 링크별 클릭 수 문서: { _id: 링크 id, count: 숫자 }
export type ClickDoc = { _id: string; count: number };

// 개발 중 코드가 다시 불려도 연결을 하나만 쓰도록 전역에 보관
const globalForMongo = globalThis as unknown as {
  _mongoClientPromise?: Promise<MongoClient>;
};

function getClient(): Promise<MongoClient> {
  if (!globalForMongo._mongoClientPromise) {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
      throw new Error("MONGODB_URI 환경변수가 없습니다 (.env.local 확인)");
    }
    globalForMongo._mongoClientPromise = new MongoClient(uri).connect();
  }
  return globalForMongo._mongoClientPromise;
}

// DB 이름은 연결 주소의 경로(/linknamu)를 따른다
export async function getClicksCollection(): Promise<Collection<ClickDoc>> {
  const client = await getClient();
  return client.db().collection<ClickDoc>("clicks");
}
