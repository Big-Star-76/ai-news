import type { Article } from "@/db/queries";
import { badgeClass } from "@/lib/categories";

const dateFormat = new Intl.DateTimeFormat("ko-KR", {
  dateStyle: "medium",
  timeZone: "Asia/Seoul",
});

const STATUS_LABELS = { pending: "번역 대기", done: null, failed: "번역 실패" };

export function NewsCard({ article }: { article: Article }) {
  const status = STATUS_LABELS[article.status];
  const meta = [
    article.source,
    article.author,
    article.publishedAt && dateFormat.format(article.publishedAt),
  ].filter(Boolean);
  // http, https 주소만 연결합니다.
  const safeUrl = /^https?:\/\//i.test(article.url) ? article.url : null;

  return (
    <article className="flex flex-col gap-3 rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex items-center gap-2 text-xs">
        <span className={`rounded-full px-2.5 py-1 font-medium ${badgeClass(article.category)}`}>
          {article.category}
        </span>
        {status && <span className="text-zinc-600 dark:text-zinc-400">{status}</span>}
      </div>
      <h2 className="text-lg font-semibold leading-snug break-keep">
        {article.koreanTitle ?? article.originalTitle}
      </h2>
      <p className="line-clamp-4 text-sm leading-6 break-keep">
        {article.summary ?? article.excerpt}
      </p>
      <p className="text-xs text-zinc-600 dark:text-zinc-400">{meta.join(" · ")}</p>
      <div className="mt-auto flex items-center justify-between gap-3 pt-2">
        {safeUrl ? (
          <a
            href={safeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium underline underline-offset-4"
          >
            원문 보기
          </a>
        ) : (
          <span />
        )}
        <button
          type="button"
          disabled
          title="준비 중인 기능입니다"
          className="inline-flex h-10 items-center justify-center rounded-lg border border-zinc-200 px-4 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-800"
        >
          Notion 저장
        </button>
      </div>
    </article>
  );
}
