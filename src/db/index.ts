import { attachDatabasePool } from "@vercel/functions";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

import * as schema from "./schema";

// 앱의 일반 쿼리는 풀링 접속(DATABASE_URL)을 사용합니다.
// 마이그레이션은 직접 접속(DATABASE_URL_UNPOOLED)을 사용해야 합니다.
if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL 환경 변수가 없습니다. `neon env pull`을 실행하세요.");
}

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

// Neon이 유휴 상태에서 연결을 끊어도 서버가 종료되지 않게 합니다.
pool.on("error", (error) => console.error("Postgres pool error:", error.message));

// Vercel Fluid 환경에서 함수가 멈추기 전에 유휴 연결을 정리합니다.
attachDatabasePool(pool);

export const db = drizzle(pool, { schema });
