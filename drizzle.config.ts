import { config } from "dotenv";
import { defineConfig } from "drizzle-kit";

// drizzle-kit은 .env.local을 자동으로 읽지 않으므로 직접 불러옵니다.
config({ path: ".env.local", quiet: true });

if (!process.env.DATABASE_URL_UNPOOLED) {
  throw new Error("DATABASE_URL_UNPOOLED 환경 변수가 없습니다. `neon env pull`을 실행하세요.");
}

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/db/schema.ts", // 테이블 정의
  out: "./drizzle", // 마이그레이션 파일이 만들어지는 폴더
  dbCredentials: {
    // 마이그레이션은 풀링을 거치지 않는 직접 접속을 사용합니다.
    url: process.env.DATABASE_URL_UNPOOLED,
  },
});
