// 기본 카테고리의 표시 순서와 배지 색 (ui.md 3번).
// Tailwind가 스타일을 만들 수 있도록 클래스 이름은 완성된 문자열로 씁니다.
const DEFAULT_BADGES: Record<string, string> = {
  "모델·연구": "bg-violet-100 text-violet-800 dark:bg-violet-950 dark:text-violet-200",
  "제품·서비스": "bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-200",
  "기업·투자": "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200",
  "인프라·반도체": "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200",
  "정책·법률": "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-200",
  "사회·안전": "bg-cyan-100 text-cyan-800 dark:bg-cyan-950 dark:text-cyan-200",
};

const NEUTRAL_BADGE = "bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200";

export function badgeClass(name: string) {
  return DEFAULT_BADGES[name] ?? NEUTRAL_BADGE;
}

// 기본 카테고리, 직접 추가한 카테고리, "기타" 순서
export function categoryRank(name: string) {
  const names = Object.keys(DEFAULT_BADGES);
  const index = names.indexOf(name);
  if (index >= 0) return index;
  return name === "기타" ? names.length + 1 : names.length;
}
