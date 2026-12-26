// 직접 만드는 이름(테이블, 컬럼, 타입, 제약조건)은 모두 u_ 로 시작합니다.
import {
  boolean,
  foreignKey,
  index,
  pgEnum,
  pgTable,
  text,
  timestamp,
  unique,
  uuid,
} from "drizzle-orm/pg-core";

// 기사 처리 상태: 처리 전, 완료, 실패
export const u_article_status = pgEnum("u_article_status", ["pending", "done", "failed"]);

// 모든 테이블에 공통으로 넣는 컬럼 (u_user_id는 Clerk 사용자 ID)
const u_common = () => ({
  u_id: uuid("u_id").primaryKey().defaultRandom(),
  u_user_id: text("u_user_id").notNull(),
  u_created_at: timestamp("u_created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const u_categories = pgTable(
  "u_categories",
  {
    ...u_common(),
    u_name: text("u_name").notNull(),
    u_description: text("u_description").notNull(), // Claude에게 주는 분류 기준
    u_deletable: boolean("u_deletable").notNull().default(true), // "기타"는 false
  },
  (t) => [
    unique("u_categories_user_name_unique").on(t.u_user_id, t.u_name),
    // 아래 u_articles의 외래 키가 참조합니다.
    unique("u_categories_id_user_unique").on(t.u_id, t.u_user_id),
  ],
);

export const u_articles = pgTable(
  "u_articles",
  {
    ...u_common(),
    u_url: text("u_url").notNull(), // 정규화한 URL
    u_original_title: text("u_original_title").notNull(),
    u_excerpt: text("u_excerpt").notNull().default(""),
    u_author: text("u_author"), // 원문 작성자 (RSS에 없으면 비움)
    u_korean_title: text("u_korean_title"),
    u_summary: text("u_summary"),
    u_source: text("u_source").notNull(),
    u_published_at: timestamp("u_published_at", { withTimezone: true }),
    u_category_id: uuid("u_category_id").notNull(),
    u_status: u_article_status("u_status").notNull().default("pending"),
  },
  (t) => [
    unique("u_articles_user_url_unique").on(t.u_user_id, t.u_url),
    // 아래 u_notion_saves의 외래 키가 참조합니다.
    unique("u_articles_id_user_unique").on(t.u_id, t.u_user_id),
    // 본인의 카테고리만 연결할 수 있고, 기사가 남은 카테고리는 삭제할 수 없습니다.
    foreignKey({
      name: "u_articles_category_fk",
      columns: [t.u_category_id, t.u_user_id],
      foreignColumns: [u_categories.u_id, u_categories.u_user_id],
    }),
    index("u_articles_user_published_index").on(t.u_user_id, t.u_published_at),
    index("u_articles_category_index").on(t.u_category_id, t.u_user_id),
  ],
);

export const u_notion_connections = pgTable(
  "u_notion_connections",
  {
    ...u_common(),
    u_encrypted_token: text("u_encrypted_token").notNull(), // 암호화한 값만 저장
    u_database_id: text("u_database_id").notNull(), // 저장할 Notion 데이터베이스
  },
  (t) => [unique("u_notion_connections_user_unique").on(t.u_user_id)],
);

export const u_notion_saves = pgTable(
  "u_notion_saves",
  {
    ...u_common(),
    u_article_id: uuid("u_article_id").notNull(),
    u_page_url: text("u_page_url").notNull(),
  },
  (t) => [
    unique("u_notion_saves_article_unique").on(t.u_article_id),
    foreignKey({
      name: "u_notion_saves_article_fk",
      columns: [t.u_article_id, t.u_user_id],
      foreignColumns: [u_articles.u_id, u_articles.u_user_id],
    }).onDelete("cascade"),
  ],
);
