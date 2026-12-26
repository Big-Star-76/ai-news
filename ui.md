# UI 가이드

**AI 뉴스 수집기**의 화면을 만들 때 따르는 기준입니다. 요구사항은 `PRD.md`, 데이터 구조는 `src/db/schema.ts`를 따릅니다.

> **현재 상태:** `/dashboard`에 카드 목록과 카테고리 필터를 만들었습니다. 뉴스 가져오기, 카테고리 추가, Notion 저장 버튼은 비활성 상태이고, `/dashboard`는 로그인해야 볼 수 있고, `/`는 아직 기본 화면입니다.

## 1. 원칙
- 읽기가 우선입니다. 장식보다 제목과 요약이 잘 보이게 합니다.
- 깔끔하게 만듭니다. 여백을 넉넉히 두고, 색은 배지와 상태에만 쓰며, 그림자와 그라데이션은 쓰지 않습니다.
- 앱 이름은 "AI 뉴스 수집기"이며 헤더와 브라우저 탭 제목에 씁니다.
- 화면 문구는 한국어로 씁니다.
- 모바일 화면을 먼저 만들고 `sm:`, `lg:`로 넓힙니다.
- 색만으로 뜻을 전달하지 않고 글자를 함께 표시합니다.

## 2. Tailwind CSS 사용 규칙
- 버전은 Tailwind CSS 4입니다. `tailwind.config` 파일 없이 `src/app/globals.css`의 `@theme`에서 토큰을 정합니다.
- 스타일은 `className`의 유틸리티 클래스로 작성합니다. 별도 CSS 파일은 만들지 않습니다.
- 클래스 이름은 완성된 문자열로 씁니다. `` `bg-${color}-100` ``처럼 조합하면 스타일이 만들어지지 않습니다.
- `w-[158px]` 같은 임의 값 대신 기본 간격(`w-40`)을 사용합니다.
- 다크 모드는 시스템 설정을 따르며, 색을 지정할 때 `dark:` 클래스를 함께 씁니다.

## 3. 색상

| 용도 | 밝은 화면 | 어두운 화면 |
|---|---|---|
| 페이지 배경 | `bg-zinc-50` | `dark:bg-black` |
| 카드 배경 | `bg-white` | `dark:bg-zinc-900` |
| 테두리 | `border-zinc-200` | `dark:border-zinc-800` |
| 기본 글자 | `text-zinc-900` | `dark:text-zinc-50` |
| 보조 글자 | `text-zinc-600` | `dark:text-zinc-400` |
| 주요 버튼 | `bg-zinc-900 text-white` | `dark:bg-zinc-100 dark:text-zinc-900` |
| 성공 | `text-green-700` | `dark:text-green-400` |
| 오류 | `text-red-700` | `dark:text-red-400` |

### 카테고리 배지

| 카테고리 | 클래스 |
|---|---|
| 모델·연구 | `bg-violet-100 text-violet-800 dark:bg-violet-950 dark:text-violet-200` |
| 제품·서비스 | `bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-200` |
| 기업·투자 | `bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200` |
| 인프라·반도체 | `bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200` |
| 정책·법률 | `bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-200` |
| 사회·안전 | `bg-cyan-100 text-cyan-800 dark:bg-cyan-950 dark:text-cyan-200` |
| 기타, 직접 추가한 카테고리 | `bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200` |

## 4. 글자
- 글꼴: 영문은 Geist(`font-sans`), 한글은 시스템 글꼴을 사용합니다.
- `body`의 글꼴은 `var(--font-geist-sans)`이고, `layout.tsx`의 언어는 `ko`입니다.
- 한글이 단어 중간에서 줄바꿈되지 않게 `break-keep`을 씁니다.

| 용도 | 클래스 |
|---|---|
| 페이지 제목 | `text-2xl font-bold tracking-tight` |
| 카드 제목 | `text-lg font-semibold leading-snug break-keep` |
| 요약 | `text-sm leading-6 break-keep` |
| 출처, 작성자, 날짜 | `text-xs` + 보조 글자색 |

## 5. 레이아웃

메인 화면(`/dashboard`)은 뉴스를 카드로 보여주는 **대시보드**입니다.

```
┌──────────────────────────────────────────────────────────┐
│ AI 뉴스 수집기                                    사용자 │
├──────────────────────────────────────────────────────────┤
│ 대시보드                                 [뉴스 가져오기] │
│                                                          │
│ (전체) (모델·연구) (제품·서비스) ... (기타) (+ 카테고리 추가) │
│                                                          │
│ ┌ 카드 ──┐   ┌ 카드 ──┐   ┌ 카드 ──┐                     │
│ └────────┘   └────────┘   └────────┘                     │
└──────────────────────────────────────────────────────────┘
```

위에서부터 헤더, 제목 줄, 카테고리 줄, 카드 목록 순서입니다.

- 헤더: `border-b` 아래 선, 안쪽 폭은 본문과 동일
- 본문 폭: `mx-auto w-full max-w-6xl px-4 py-8 sm:px-6`
- 구역 사이 간격: `flex flex-col gap-6`
- 카드 목록: `grid gap-5 sm:grid-cols-2 lg:grid-cols-3`
- 정렬: 발행일 최신순

## 6. 컴포넌트

### 뉴스 카드 (`NewsCard`)
위에서부터 다음 순서로 배치합니다.

1. 카테고리 배지
2. 한국어 제목 (없으면 원제목)
3. 요약 (없으면 발췌), `line-clamp-4`
4. 출처 · 작성자 · 발행일 (값이 없는 항목은 구분점까지 생략)
5. "원문 보기" 링크와 "Notion 저장" 버튼

```tsx
<article className="flex flex-col gap-3 rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
```

- 처리 상태가 `pending`이면 "번역 대기", `failed`이면 "번역 실패"를 배지 옆에 표시합니다.
- 버튼 줄은 `mt-auto`로 카드 아래에 맞춥니다.
- 원문 링크는 새 창으로 열고 `rel="noopener noreferrer"`를 붙입니다.

### 버튼

| 종류 | 클래스 |
|---|---|
| 공통 | `inline-flex h-10 items-center justify-center rounded-lg px-4 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50` |
| 주요 | 색상 표의 "주요 버튼" |
| 보조 | `border border-zinc-200 hover:bg-zinc-100 dark:border-zinc-800 dark:hover:bg-zinc-800` |
| 삭제 | `text-red-700 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950` |

| 버튼 | 기본 | 진행 중 | 완료 |
|---|---|---|---|
| 뉴스 가져오기 (`FetchButton`) | 뉴스 가져오기 | 가져오는 중… | 기본으로 돌아감 |
| Notion 저장 | Notion 저장 | 저장 중… | 저장됨 (비활성) |

### 카테고리 필터 (`CategoryFilter`)
- 알약 모양: `rounded-full border px-3 py-1.5 text-sm`
- 첫 항목은 "전체"이고, 선택한 항목은 주요 버튼 색을 씁니다. 필터는 주소가 바뀌는 링크이므로 `aria-current="page"`로 표시합니다.
- 카드 목록 바로 위에 두고, `flex flex-wrap gap-2`로 줄바꿈합니다.
- 줄의 **마지막**에는 항상 "+ 카테고리 추가" 버튼을 둡니다. 필터와 구분되게 점선 테두리를 씁니다: `rounded-full border border-dashed border-zinc-300 px-3 py-1.5 text-sm text-zinc-600 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800`
- 이 버튼을 누르면 `<dialog>` 창에 `CategoryForm`을 엽니다. 저장하면 창을 닫고 새 카테고리를 줄에 추가합니다. 수정과 삭제는 카테고리 관리 화면(`/categories`)에서 합니다.
- 카테고리 관리 화면으로 가는 링크는 헤더의 사용자 버튼 왼쪽에 둡니다.

### 입력 폼 (`CategoryForm`)
- 모든 입력에 `label`을 둡니다. 이름과 설명(분류 기준)은 필수입니다.
- 입력칸: `w-full rounded-lg border border-zinc-200 bg-transparent px-3 py-2 text-sm dark:border-zinc-800`
- "기타"에는 삭제 버튼을 보여주지 않습니다.
- 삭제 전에 "이 카테고리의 기사는 기타로 이동합니다."라고 확인합니다.

## 7. 상태 표시

| 상황 | 문구 | 표시 |
|---|---|---|
| 저장된 기사 없음 | 아직 뉴스가 없습니다. 뉴스 가져오기를 눌러 주세요. | 목록 자리 가운데 |
| 필터 결과 없음 | 이 카테고리에는 뉴스가 없습니다. | 목록 자리 가운데 |
| 불러오는 중 | (문구 없음) | 카드 모양 `animate-pulse` |
| 새 뉴스 없음 | 새 뉴스가 없습니다. | 버튼 아래 |
| 일부 소스 실패 | The Verge AI를 가져오지 못했습니다. | 버튼 아래, 성공한 결과는 유지 |
| Notion 저장 실패 | 저장하지 못했습니다. 다시 시도해 주세요. | 해당 카드 안 |

결과와 오류 문구 영역에는 `aria-live="polite"`를 붙입니다.

## 8. 접근성과 보안
- 누를 수 있는 것은 `button`, 이동은 `a`(`Link`)를 씁니다.
- 키보드로 이동할 때 초점 표시가 보여야 합니다.
- RSS에서 온 글은 일반 텍스트로만 표시하고 `dangerouslySetInnerHTML`을 쓰지 않습니다.
- 원문 링크는 `http`, `https` 주소만 연결합니다.
