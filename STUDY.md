# 학습 기록

## 1일차 (2026-12-25)

### 오늘의 목표
AI 뉴스 카드 앱을 만들기 위해 요구사항과 계획을 정리하고, Next.js 프로젝트를 설치해 실행해 보기.

### 1. 작업 환경과 플랜 모드
- 작업 폴더: `/Users/handaegyu/Desktop/ai-news-collector`
- Claude Code의 플랜 모드는 터미널에서 `Shift+Tab` 또는 `/plan`으로 켭니다.
- 이번 환경에서는 플랜 모드로 전환되지 않고, 계획이 사이드바에 열렸습니다.
- "말하기 전까지 코드를 작성하지 마"처럼 작업 범위를 먼저 정해 두었습니다.

### 2. 만들 앱
해외 AI 뉴스를 RSS로 가져와 한국어 요약 카드로 보여주는 앱입니다.

1. 로그인
2. "뉴스 가져오기" 버튼 클릭
3. 번역·요약 후 카테고리 자동 분류
4. 카테고리별로 골라 보기
5. 원하는 뉴스를 Notion에 저장

- 뉴스 소스: TechCrunch AI, The Verge AI (두 RSS 주소 모두 응답 확인)

### 3. 기술 스택과 역할

| 기술 | 역할 |
|---|---|
| Next.js | 화면과 서버 기능을 함께 만드는 React 프레임워크 |
| TypeScript | 자바스크립트에 타입을 더한 언어 |
| Clerk | 로그인 |
| Neon | Postgres 데이터베이스 |
| Drizzle ORM | 타입스크립트 코드로 데이터베이스 다루기 |
| Claude API | 번역, 요약, 카테고리 분류 |
| Notion MCP 서버 | Notion에 뉴스 저장 |

### 4. 배운 개념
- **RSS:** 사이트가 새 글 목록을 정해진 형식(XML)으로 제공하는 것
- **React와 Next.js:** React는 화면을 컴포넌트로 만드는 라이브러리, Next.js는 여기에 라우팅·서버 코드·빌드를 더한 프레임워크
- **`.ts`와 `.tsx`:** 둘 다 타입스크립트이며, `.tsx`는 화면을 그리는 JSX 문법이 들어간 파일
- **MCP:** AI나 앱이 외부 서비스의 기능을 정해진 방식으로 호출하는 규약
- **모의(mock) 모드:** 유료 API를 부르지 않고 임시 데이터로 동작을 확인하는 방식

### 5. 비용 원칙
- 실습이므로 비용을 쓰지 않는 것이 원칙입니다.
- Claude API는 유료라서 모의 모드를 기본값으로 정했습니다. 모의 모드에서는 한국어 번역·요약이 나오지 않습니다.
- 실제 모드는 API 크레딧이 있을 때만 사용하고, 모델은 `claude-haiku-5-5`를 씁니다.
- Clerk, Neon, Notion은 무료 요금제를 사용합니다. 로컬에서 개발한 뒤 최종적으로 실제 앱을 배포합니다.

### 6. 카테고리 설계
"기사의 중심 사건"을 기준으로 기사마다 1개만 붙입니다.

| 카테고리 | 분류 기준 |
|---|---|
| 모델·연구 | 새 모델, 성능 평가, 논문 |
| 제품·서비스 | 사용자가 쓰는 앱과 기능 |
| 기업·투자 | 투자, 인수, 실적, 인사, 제휴 |
| 인프라·반도체 | 칩, 데이터센터, 전력 |
| 정책·법률 | 규제, 소송, 저작권 |
| 사회·안전 | 일자리, 교육, 오남용, 보안 |
| 기타 | 위에 해당하지 않는 뉴스 (삭제 불가) |

### 7. 만든 문서
- `PRD.md`: 무엇을 만들지 (요구사항, 완료 기준)
- `PLAN.md`: 어떻게 만들지 (기술 스택, 디렉토리 구조, 단계)
- `STUDY.md`: 학습 기록

### 8. Next.js 설치와 실행
- 버전: Next.js 16.5.3
- 설정: TypeScript, Tailwind CSS, ESLint, App Router, `src/` 폴더, npm
- `create-next-app`으로 임시 폴더에 생성한 뒤 프로젝트 폴더로 복사했습니다.
- 린트(`npm run lint`)와 빌드(`npm run build`)가 통과했습니다.
- 개발 서버를 실행해 http://localhost:3000 에서 기본 시작 화면을 확인했습니다.

자주 쓰는 명령어

```bash
npm run dev     # 개발 서버 실행
npm run build   # 배포용 빌드
npm run lint    # 코드 검사
```

개발 서버를 직접 실행했다면 `Ctrl+C`로 끕니다.

### 9. 다음에 할 일
- [ ] Clerk 가입 후 개발용 키 준비, 로그인 연결
- [x] Neon 데이터베이스 생성, 접속 주소 준비 (2일차)
- [ ] Notion 연결 방식 결정 (사용자별 또는 본인 계정 하나)
- [ ] Claude API 크레딧 보유 여부 확인
- [ ] Next.js의 Cache Components 설정이 로그인 연결과 맞는지 확인

## 2일차 (2026-12-26)

### 오늘의 목표
Neon 데이터베이스를 앱에 연결하기.

### 1. 작업 브랜치
`git switch -c database`로 `database` 브랜치를 만들어 작업했습니다.

### 2. Neon 설정
```bash
npm i -g neon@latest   # Neon CLI 전역 설치 (-g: 컴퓨터 전체에서 사용)
neon init -y --org-id <조직 ID> --project-id <프로젝트 ID> --branch production --services postgres
                       # 폴더를 Neon 프로젝트에 연결 (-y: 질문에 자동 동의)
neon deploy            # neon.ts에 선언한 서비스를 반영하고 환경 변수를 내려받음
```
- `neon.ts`: 사용할 Neon 서비스 선언 (지금은 Postgres만)
- `.neon`: 연결한 프로젝트 정보 (git 제외)
- `.env.local`: `DATABASE_URL`(앱용, 풀링), `DATABASE_URL_UNPOOLED`(마이그레이션용, 직접)

### 3. 앱 연결
- `src/db/index.ts`: `pg` 풀과 Drizzle 클라이언트
- `drizzle.config.ts`: `drizzle-kit`(마이그레이션 도구) 설정. 직접 접속(`DATABASE_URL_UNPOOLED`) 사용
- `src/app/api/health/db/route.ts`: 임시 테이블에 쓰고 읽어 연결을 확인
- 확인: `npm run dev` 실행 후 http://localhost:3000/api/health/db 에서 `{"ok":true}`

### 4. 배운 개념
- **연결 풀:** DB 연결을 미리 만들어 두고 재사용하는 방식
- **드라이버 선택:** 배포할 곳에 따라 다릅니다. Vercel Fluid에서는 Neon 문서가 `pg`를 권장해 `neon-http` 계획을 바꿨습니다.

### 5. 데이터베이스 스키마
이름 규칙: 직접 만드는 것은 `u_`로 시작합니다. 대문자(`U_`)는 SQL에서 큰따옴표가 필요해 소문자로 정했습니다.

| 테이블 | 내용 |
|---|---|
| `u_categories` | 카테고리 이름과 분류 기준 |
| `u_articles` | 수집한 기사 |
| `u_notion_connections` | Notion 연결 정보 |
| `u_notion_saves` | Notion 저장 이력 |

```bash
neon checkout u_dev --create   # 개발용 브랜치를 만들고 전환
npx drizzle-kit generate       # schema.ts를 보고 drizzle/에 SQL 파일 생성
npx drizzle-kit migrate        # 아직 적용하지 않은 SQL을 DB에 실행
```

- **스키마:** 테이블과 컬럼의 구조를 정한 것
- **마이그레이션:** 스키마 변경을 SQL 파일로 남기고 순서대로 적용하는 것
- **외래 키:** 다른 테이블의 행을 가리키며, 없는 행이나 남의 행은 연결할 수 없게 함
- 바탕화면이 iCloud와 동기화되면 `.next/`에 `파일 2.ts` 같은 복사본이 생겨 타입 검사가 실패할 수 있습니다. `.next/`는 지워도 다시 만들어집니다.

### 6. 대시보드 화면
- `/dashboard`: `u_articles`와 `u_categories`를 함께 조회해 최신순 카드로 표시
- `src/db/queries.ts`(조회), `src/components/`(카드, 카테고리 필터), `ui.md`(디자인 기준)
- 확인: `npm run dev` 실행 후 http://localhost:3000/dashboard
- **서버 컴포넌트:** 서버에서 DB를 읽고 화면을 만들어 보내는 컴포넌트
- **Suspense:** 데이터를 읽는 동안 임시 화면을 먼저 보여주는 기능

### 7. 대시보드에 로그인 연결
- `auth` 브랜치의 `src/proxy.ts`, 로그인·회원가입 화면을 가져왔습니다.
- `/dashboard`에서 `await auth.protect()`로 비로그인 사용자를 로그인 화면으로 보냅니다.
- 로그인한 사용자 ID로만 기사를 조회합니다. 예제 데이터(`u_sample_user`)는 보이지 않습니다.

