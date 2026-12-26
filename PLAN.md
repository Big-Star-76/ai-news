# AI 뉴스 카드 앱 구현 계획

## Context
해외 AI 뉴스를 버튼 한 번으로 모아 한국어 카드로 보고, 골라서 Notion에 저장하는 실습 앱입니다.
Next.js 16.5.3 설치와 실행 확인까지 끝났고, 앱 코드는 아직 없습니다. 비용을 쓰지 않는 것이 원칙이고, "시작해"라고 하시기 전에는 코드를 작성하지 않습니다.

## 기술스택
- Next.js App Router, TypeScript, Tailwind CSS
- 로그인: Clerk (`@clerk/nextjs`)
- DB: Neon, Drizzle ORM (`drizzle-orm/node-postgres` + `pg`, Vercel Fluid용 `attachDatabasePool`), drizzle-kit
- RSS: `rss-parser`
- Claude: `@anthropic-ai/sdk`, `claude-haiku-5-5`, 구조화 출력(`zod`)
- Notion: `@modelcontextprotocol/sdk`로 `mcp.notion.com`에 연결
- 테스트: Vitest

## Next.js 16 주의
- 코드 작성 전 `AGENTS.md` 안내대로 `node_modules/next/dist/docs/`의 관련 문서를 확인
- `cacheComponents`가 켜져 있어, 로그인 정보를 읽는 화면은 `Suspense` 처리가 필요한지 1단계에서 확인

## 디렉토리 구조
```
ai-news-collector/
  PRD.md
  .env.example
  drizzle.config.ts
  src/
    proxy.ts                  # Clerk 로그인 보호
    app/
      layout.tsx
      page.tsx                # 카드 목록, 가져오기, 필터
      categories/page.tsx     # 카테고리 관리
      sign-in/[[...sign-in]]/page.tsx
      sign-up/[[...sign-up]]/page.tsx
      api/notion/connect/route.ts
      api/notion/callback/route.ts
    actions/                  # news.ts, categories.ts, notion.ts
    components/               # NewsCard, FetchButton, CategoryFilter, CategoryForm
    db/                       # index.ts, schema.ts, seed.ts
    lib/
      rss/                    # sources.ts, fetch.ts, normalize-url.ts
      ai/                     # index.ts, claude.ts, mock.ts, schema.ts
      notion/                 # oauth.ts, client.ts, crypto.ts
  tests/
```

## 동작 흐름
- 가져오기: TechCrunch AI·The Verge AI RSS → URL 정규화·중복 제거 → 새 기사만 번역·요약·분류 → 저장
- 모드: `AI_MODE=mock`(기본) 또는 `claude`. 실제 모드는 한 번에 최대 10건
- 모의 모드: 원문 제목·발췌를 그대로 보여주고 키워드로 임시 분류
- 처리하지 못한 기사는 원문 상태로 남겨 다음에 다시 시도
- RSS 본문은 HTML을 제거하고, Claude에는 지시가 아닌 데이터로 전달
- Claude 응답이 거절되거나 형식이 맞지 않으면 해당 기사만 실패 처리
- 저장: Notion 연결 확인 → MCP로 페이지 생성 → `notion_saves`에 기록

## 데이터
- `u_categories`: 사용자, 이름, 설명, 삭제 가능 여부
- `u_articles`: 사용자, URL(사용자별 고유), 원제목, 작성자, 발췌, 한국어 제목, 요약, 출처, 발행일, 카테고리, 처리 상태
- `u_notion_connections`: 사용자, 암호화한 토큰, 저장할 데이터베이스
- `u_notion_saves`: 사용자, 기사(중복 불가), Notion 페이지 주소

## 보안
- 모든 서버 액션과 API에서 로그인 사용자를 확인하고 본인 데이터만 조회
- 키는 `.env.local`에만 저장, Notion 토큰은 암호화

## 단계와 확인 방법
1. 로그인(프로젝트 설치는 완료): 비로그인 접속이 로그인 화면으로 이동
2. DB와 기본 카테고리 7개: 첫 로그인 때 한 번만 생성
3. RSS 수집: 두 번 가져와도 중복 없음
4. 모의 모드 분류와 카드 화면: Claude 호출 없이 동작
5. 카테고리 관리: 삭제 시 기사가 "기타"로 이동, "기타"는 삭제 불가, "다시 분류" 동작
6. Notion 연결과 저장: 같은 기사는 한 번만 생성
7. Claude 실제 모드(크레딧이 있을 때): 한국어 품질 확인
8. Vercel 배포: 배포 주소에서 로그인, 수집, Notion 저장이 동작

## 환경 변수 (`.env.local`)
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`
- `DATABASE_URL`
- `AI_MODE`, `ANTHROPIC_API_KEY`(실제 모드일 때만)
- `APP_URL`, `TOKEN_ENCRYPTION_KEY`
- `.gitignore`가 `.env*`를 제외하므로 `.env.example`은 예외로 추가

## 배포 전 확인
- `PRD.md` 11번 주의사항(Clerk 도메인, Vercel 비상업용, callback 주소, 환경 변수)

## 준비할 것
- Node.js, Clerk 개발용 키, Neon 접속 주소, Notion 계정, (선택) Claude API 크레딧

## 기본 가정 (다르면 댓글을 달아 주세요)
- Notion은 사용자별로 연결하고, 연결할 때 저장할 데이터베이스를 지정
- 로컬에서 개발하고 마지막에 Vercel에 배포
