import Link from "next/link";

const BASE =
  "rounded-full border px-3 py-1.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2";
const SELECTED =
  "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900";
const IDLE = "border-zinc-200 hover:bg-zinc-100 dark:border-zinc-800 dark:hover:bg-zinc-800";

export function CategoryFilter({
  categories,
  selectedId,
}: {
  categories: { id: string; name: string }[];
  selectedId?: string;
}) {
  const items = [{ id: undefined, name: "전체" }, ...categories];

  return (
    <nav aria-label="카테고리" className="flex flex-wrap gap-2">
      {items.map((item) => {
        const selected = item.id === selectedId;
        return (
          <Link
            key={item.id ?? "all"}
            href={item.id ? `/dashboard?category=${item.id}` : "/dashboard"}
            aria-current={selected ? "page" : undefined}
            className={`${BASE} ${selected ? SELECTED : IDLE}`}
          >
            {item.name}
          </Link>
        );
      })}
      <button
        type="button"
        disabled
        title="준비 중인 기능입니다"
        className="rounded-full border border-dashed border-zinc-300 px-3 py-1.5 text-sm text-zinc-600 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-700 dark:text-zinc-400"
      >
        + 카테고리 추가
      </button>
    </nav>
  );
}
