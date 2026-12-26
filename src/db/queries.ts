import { and, desc, eq, sql } from "drizzle-orm";

import { db } from "@/db";
import { u_articles, u_categories } from "@/db/schema";
import { categoryRank } from "@/lib/categories";

// 모든 조회는 사용자 ID로 제한합니다.
export async function getCategories(userId: string) {
  const rows = await db
    .select({ id: u_categories.u_id, name: u_categories.u_name })
    .from(u_categories)
    .where(eq(u_categories.u_user_id, userId));

  return rows.sort((a, b) => categoryRank(a.name) - categoryRank(b.name));
}

export async function getArticles(userId: string, categoryId?: string) {
  return db
    .select({
      id: u_articles.u_id,
      url: u_articles.u_url,
      originalTitle: u_articles.u_original_title,
      koreanTitle: u_articles.u_korean_title,
      excerpt: u_articles.u_excerpt,
      summary: u_articles.u_summary,
      author: u_articles.u_author,
      source: u_articles.u_source,
      publishedAt: u_articles.u_published_at,
      status: u_articles.u_status,
      category: u_categories.u_name,
    })
    .from(u_articles)
    .innerJoin(u_categories, eq(u_articles.u_category_id, u_categories.u_id))
    .where(
      and(
        eq(u_articles.u_user_id, userId),
        categoryId ? eq(u_articles.u_category_id, categoryId) : undefined,
      ),
    )
    // 발행일이 없는 기사는 뒤에 둡니다.
    .orderBy(sql`${u_articles.u_published_at} desc nulls last`, desc(u_articles.u_created_at));
}

export type Article = Awaited<ReturnType<typeof getArticles>>[number];
