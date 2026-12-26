# CLAUDE.md

이 파일은 이 저장소의 코드를 다루는 Claude Code(claude.ai/code)에게 안내를 제공합니다.

@AGENTS.md

## 학습 교재

이 프로젝트는 이지스퍼블리싱이 출판한 『바이브코딩 + 클로드 코드』(고경희 지음)를 기반으로, 책 내용 그대로 따라 하며 공부하고 있습니다.

## 작업 약속

- 학습 프로젝트입니다. 사용자가 요청하기 전까지 앱 코드를 작성하지 않습니다.
- 답변과 프로젝트 문서는 한국어로 작성합니다.
- 화면(UI)을 만들거나 고칠 때는 먼저 `ui.md`를 읽고 따릅니다.
- 진행한 내용은 `STUDY.md`에 날짜별 `## N일차` 제목 아래 기록합니다.
- 비용이 드는 것은 먼저 확인받지 않고 추가하지 않습니다.

## 명령어

```bash
npm run dev                          # 개발 서버 http://localhost:3000
npm run build                        # 배포용 빌드 (타입 검사 포함)
npm run lint                         # ESLint
npx next typegen && npx tsc --noEmit # 타입 검사만 실행
```

아직 테스트 도구는 설치하지 않았습니다. `PLAN.md`에서 Vitest를 선택했으며, 추가한 뒤에는 `npx vitest run <경로> -t "<이름>"`으로 테스트 하나를 실행합니다.

## 현재 상태

`/`는 아직 `create-next-app` 기본 화면이고, `/dashboard`는 로그인한 사용자의 기사를 카드로 보여줍니다(Clerk, 비로그인은 `/sign-in`으로 이동). 보호는 `src/proxy.ts`가 아니라 페이지에서 `await auth.protect()`로 합니다. Neon 연결(`src/db/`, 확인용 `/api/health/db`)과 테이블 4개(`src/db/schema.ts`)를 추가했습니다. 테이블은 Neon의 `u_dev` 브랜치에만 적용했고 `production`은 비어 있습니다. 만들 앱은 `PRD.md`(요구사항과 주의사항)와 `PLAN.md`(계획한 구조와 개발 순서)에 정리되어 있고, 문서에 적힌 라이브러리 중 Clerk, Drizzle ORM, drizzle-kit만 설치했습니다(설정은 `drizzle.config.ts`). 요구사항이 바뀌면 두 문서를 함께 수정합니다.

## 계획한 아키텍처

한국어 AI 뉴스 카드 앱: Clerk 로그인 → 사용자가 버튼 클릭 → TechCrunch AI와 The Verge AI의 RSS 수집 → 정규화한 URL로 중복 제거 → Claude로 번역·요약·분류 → Drizzle로 Neon에 저장 → 카드로 표시 → 선택한 카드를 Notion에 저장

여러 모듈에 걸치는 규칙:

- **이름.** 직접 만드는 DB 이름(테이블, 컬럼, 타입, 제약조건, Neon 브랜치)과 코드의 테이블 변수는 `u_`로 시작합니다.
- **두 가지 AI 모드.** 기본값은 `AI_MODE=mock`이며 Claude API를 호출하지 않아야 합니다. `claude` 모드는 `claude-haiku-5-5`를 사용하고, 한 번에 최대 10건을 처리하며, 새 기사만 보냅니다.
- **사용자별 데이터.** 모든 서버 액션과 라우트 핸들러에서 로그인 사용자를 확인하고 본인 데이터만 조회합니다.
- **카테고리.** 기사마다 정확히 1개입니다. 카테고리 설명은 Claude에게 분류 기준으로 전달합니다. `기타`는 삭제할 수 없고, 삭제한 카테고리의 기사는 `기타`로 이동합니다.
- **RSS 내용은 신뢰하지 않습니다.** HTML을 제거하고, 피드 본문만 사용하며(크롤링 없음), Claude에게는 지시가 아닌 데이터로 전달합니다.
- **부분 실패.** 피드나 기사 하나가 실패해도 나머지는 계속 처리하고, 처리하지 못한 기사는 나중에 다시 시도합니다.
- **Notion.** Next.js 서버가 호스팅 MCP 서버 `mcp.notion.com`의 클라이언트로 동작하며, 사용자별 OAuth 토큰은 암호화해 저장합니다. 기사는 한 번만 저장합니다.

## 기술 참고

- Next.js 16에서 `cacheComponents`와 `partialPrefetching`이 켜져 있습니다(`next.config.ts`). 세션처럼 요청 데이터를 읽는 페이지의 작성 방식에 영향을 줍니다.
- 요청 가로채기(Clerk 보호)는 `src/proxy.ts`에 둡니다.
- `.gitignore`가 `.env*`를 제외하므로 `.env.example`은 예외 설정이 필요합니다.
- 배포 대상은 Vercel Hobby입니다. `PRD.md` 11번의 배포 주의사항을 확인합니다.
