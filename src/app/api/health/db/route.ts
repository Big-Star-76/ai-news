import { sql } from "drizzle-orm";
import { connection } from "next/server";

import { db } from "@/db";

// DB 연결 확인용. 임시 테이블에 쓰고 읽으며, 커밋 시 테이블은 삭제됩니다.
export async function GET() {
  // 빌드 중이 아니라 요청이 올 때만 실행합니다.
  await connection();

  try {
    const value = crypto.randomUUID();
    const result = await db.transaction(async (tx) => {
      await tx.execute(sql`create temp table u_health_check (u_value text) on commit drop`);
      await tx.execute(sql`insert into u_health_check (u_value) values (${value})`);
      return tx.execute<{ u_value: string }>(sql`select u_value from u_health_check`);
    });

    const ok = result.rows[0]?.u_value === value;
    return Response.json({ ok }, { status: ok ? 200 : 500 });
  } catch (error) {
    console.error("DB health check failed:", error);
    return Response.json({ ok: false }, { status: 500 });
  }
}
