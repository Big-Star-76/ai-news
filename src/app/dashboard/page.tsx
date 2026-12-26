import { UserButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import type { Metadata } from "next";
import { Suspense } from "react";

import { CategoryFilter } from "@/components/CategoryFilter";
import { NewsCard } from "@/components/NewsCard";
import { getArticles, getCategories } from "@/db/queries";

export const metadata: Metadata = { title: "대시보드 | AI 뉴스 수집기" };

const GRID = "grid gap-5 sm:grid-cols-2 lg:grid-cols-3";
const CONTAINER = "mx-auto w-full max-w-6xl px-4 sm:px-6";

export default function DashboardPage({ searchParams }: PageProps<"/dashboard">) {
  return (
    <div className="flex flex-1 flex-col bg-zinc-50 text-zinc-900 dark:bg-black dark:text-zinc-50">
      <header className="border-b border-zinc-200 dark:border-zinc-800">
        <div className={`${CONTAINER} flex h-15 items-center justify-between`}>
          <p className="font-semibold">AI 뉴스 수집기</p>
          <Suspense>
            <UserButton />
          </Suspense>
        </div>
      </header>
      <main className={`${CONTAINER} flex flex-col gap-6 py-8`}>
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-2xl font-bold tracking-tight">대시보드</h1>
          <button
            type="button"
            disabled
            title="준비 중인 기능입니다"
            className="inline-flex h-10 items-center justify-center rounded-lg bg-zinc-900 px-4 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900"
          >
            뉴스 가져오기
          </button>
        </div>
        <Suspense fallback={<Skeleton />}>
          <News searchParams={searchParams} />
        </Suspense>
      </main>
    </div>
  );
}

async function News({ searchParams }: Pick<PageProps<"/dashboard">, "searchParams">) {
  // 로그인하지 않은 사용자는 로그인 화면으로 보냅니다.
  // 로그인 정보는 요청이 올 때만 알 수 있으므로, 아래 DB 조회도 요청 때 실행됩니다.
  const { userId } = await auth.protect();

  const { category } = await searchParams;
  const categories = await getCategories(userId);
  // 본인의 카테고리 ID일 때만 필터에 사용합니다.
  const selectedId = categories.find((item) => item.id === category)?.id;
  const articles = await getArticles(userId, selectedId);

  return (
    <>
      <CategoryFilter categories={categories} selectedId={selectedId} />
      {articles.length === 0 ? (
        <p className="py-16 text-center text-sm text-zinc-600 dark:text-zinc-400">
          {selectedId
            ? "이 카테고리에는 뉴스가 없습니다."
            : "아직 뉴스가 없습니다. 뉴스 가져오기를 눌러 주세요."}
        </p>
      ) : (
        <div className={GRID}>
          {articles.map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>
      )}
    </>
  );
}

function Skeleton() {
  return (
    <div className={GRID} aria-hidden>
      {[0, 1, 2].map((key) => (
        <div key={key} className="h-64 animate-pulse rounded-xl bg-zinc-200 dark:bg-zinc-800" />
      ))}
    </div>
  );
}
