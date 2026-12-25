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

### 9. 개발 서버에 대해 알게 된 것
- Next.js에는 웹 서버가 들어 있어 로컬 실습에 Nginx가 필요 없습니다.
- 서버를 끄지 않으면 3000번 포트를 계속 사용합니다. `lsof -i :3000`으로 확인합니다.
- 같은 네트워크의 다른 기기에서도 접속할 수 있으므로 공용 와이파이에서는 끕니다.
- macOS의 VS Code 터미널에서는 `⌘+클릭`으로 주소를 엽니다.

### 10. AI 안내 파일
- `CLAUDE.md`: Claude Code용 안내 (`/init`으로 생성한 뒤 한글로 작성)
- `AGENTS.md`: 여러 AI 도구가 함께 쓰는 안내. `CLAUDE.md`에서 `@AGENTS.md`로 불러옵니다.
- 교재: 『바이브코딩 + 클로드 코드』(고경희 지음, 이지스퍼블리싱)

### 11. Git 기초
- Git은 내 컴퓨터에서 이력을 기록하고, GitHub은 그 이력을 올려 두는 서비스입니다. 커밋은 GitHub 없이 됩니다.
- 흐름: 수정 → 저장 → `git add`(고르기) → `git commit`(기록) → `git push`(원격에 올리기)
- 파일 저장은 덮어쓰기, 커밋은 그 시점을 남기기입니다.
- 커밋에는 그 시점의 파일 내용 전체가 보관됩니다. 그래서 비밀 키는 커밋하면 안 됩니다.

예: `a` 파일에 1,2,3을 저장·커밋한 뒤 4,5를 저장만 한 경우
- 파일은 1~5, 마지막 커밋은 1,2,3
- 4,5를 남기려면 `git add a` 후 `git commit`
- 버리려면 `git restore a` (버린 내용은 되살릴 수 없음)

```bash
git status              # 바뀐 파일 확인
git diff                # 바뀐 내용 보기
git log --oneline       # 커밋 이력
git switch -c 브랜치명   # 새 브랜치 만들고 이동
```

### 12. 첫 커밋과 브랜치
- `main`에 첫 커밋: `fa00d4c 프로젝트 초기 설정과 요구사항 문서 추가`
- 로그인 작업용 `auth` 브랜치를 만들고 전환했습니다. 원격 저장소에는 아직 올리지 않았습니다.

### 13. Next.js와 Clerk의 관계 (복습)
**Next.js는 앱을 만드는 틀이고, Clerk는 그 안에 끼워 넣는 로그인 담당 서비스**입니다. 건물(Next.js)의 출입을 외부 보안업체(Clerk)가 관리하는 것과 같습니다.

Clerk가 없으면 회원가입 화면, 비밀번호 암호화 저장, 로그인 유지, 비밀번호 찾기를 직접 만들어야 합니다.

```
사용자 ─▶ Next.js 앱 ─▶ "로그인했나?" 확인
                          ├─ 아니오 ─▶ 로그인 화면 (Clerk가 제공)
                          │               └─ Clerk 서버가 본인 확인
                          └─ 예 ─────▶ 뉴스 화면
```

| Next.js의 위치 | Clerk가 하는 일 |
|---|---|
| `src/proxy.ts` | 모든 요청에서 로그인 정보를 읽을 수 있게 준비 |
| 보호할 페이지 | `await auth.protect()`로 로그인 안 한 사용자를 로그인 화면으로 보냄 |
| `layout.tsx` | `ClerkProvider`로 앱 전체에 로그인 정보 제공 |
| 로그인·회원가입 페이지 | 만들어진 화면(`<SignIn />`, `<SignUp />`) 표시 |
| 서버 코드 | 지금 사용자가 누구인지 확인(`auth()`) |

역할 나누기
- Clerk: 사용자가 **누구인지** (계정, 비밀번호)
- Neon DB: 그 사용자의 **데이터** (기사, 카테고리)
- Next.js: 둘을 연결해 화면을 보여줌

#### Clerk 키 두 개
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` (`pk_test_...`): 공개 키. 어느 Clerk 앱인지 알려주며 브라우저에도 전달됩니다.
- `CLERK_SECRET_KEY` (`sk_test_...`): 비밀 키. 서버에서만 쓰며 노출되면 안 됩니다.
- 두 값은 `.env.local`에 넣습니다. 채팅, 코드, 문서에는 적지 않습니다.
- Clerk 대시보드의 "Enable API keys"는 앱 사용자에게 API 키를 발급하는 별도 기능으로, 이 키와는 다릅니다.

### 14. Clerk 로그인 구현
1. `npx -y clerk@latest auth login`: 터미널(CLI)에서 Clerk에 로그인
2. `npx -y clerk@latest init --app <앱 ID> -y`: 패키지 설치, `.env.local` 생성, 로그인 화면 생성
3. `page.tsx`에 `await auth.protect()` 추가, 상단에 로그인·사용자 버튼 추가
4. `doctor`, 린트, 빌드 확인 후 비로그인 접속이 로그인 화면으로 가는 것을 확인

명령어 읽는 법
- `npx`: 패키지를 미리 설치하지 않고 받아서 실행
- `-y`: 확인 질문에 자동으로 "예" (`npx` 뒤에 쓰면 내려받기 확인, `init` 뒤에 쓰면 설정 변경 확인)
- `clerk@latest`: Clerk 도구의 최신 버전
- `--app <앱 ID>`: 연결할 Clerk 애플리케이션 지정

주의: 예전 자료는 `proxy.ts`(또는 `middleware.ts`)에서 `createRouteMatcher`로 막기도 합니다. 지금 버전에서는 폐기 예정인 방식입니다.

### 15. GitHub 연결과 푸시 (직접 실행)
저장소: https://github.com/Big-Star-76/ai-news

```bash
git remote add origin <저장소주소>   # 원격 저장소를 origin이라는 별명으로 연결
git remote -v                        # 연결 확인
git fetch origin                     # 원격 이력을 받아 오기만 함
git switch main
git merge origin/main --allow-unrelated-histories -X ours -m "GitHub README 병합"
git push -u origin main              # -u: 다음부터 git push만 입력
git push -u origin auth
git switch auth
```

겪은 오류
- `'origin' does not appear to be a git repository`: 별명을 `grigin`으로 잘못 입력. `git remote rename grigin origin`으로 해결
- `rejected (fetch first)`: GitHub에 README 커밋이 먼저 있었음. `--force`를 쓰지 않고 `fetch` 후 `merge`로 해결
- `unrecognized argument: --online`: 올바른 옵션은 `--oneline`

알게 된 것
- 새 저장소를 만들 때 README를 추가하지 않으면 첫 푸시가 거절되지 않습니다.
- `-X ours`는 내용이 겹칠 때 내 쪽 것을 남깁니다.
- 브랜치를 바꾸면 파일도 그 브랜치의 내용으로 바뀝니다.

### 16. 환경 변수와 비밀 키
- `.env.local`의 Clerk 키는 `clerk init`이 로그인한 계정의 권한으로 받아 와 자동으로 넣었습니다.
- `.gitignore`의 `.env*` 때문에 GitHub에 올라가지 않습니다. 확인: `git check-ignore -v .env.local`
- 서버에는 키를 따로 넣습니다. EC2는 파일이나 AWS Parameter Store, Vercel은 Environment Variables 화면을 씁니다.
- `NEXT_PUBLIC_` 값은 빌드할 때 코드에 들어가므로, 바꾸면 다시 빌드합니다.
- 비밀 키가 한 번이라도 커밋되었다면 새로 발급합니다.

### 17. 서버 이해하기
서버는 기계가 아니라 **포트에서 요청을 기다리는 프로그램**입니다. Next.js에는 웹 서버가 들어 있습니다.

```
물리 서버(또는 Mac, EC2) → 운영체제 → (선택) Docker → Node.js → Next.js 서버 → 우리 코드
```

- 켜기: `npm run dev` / 끄기: 그 터미널에서 `Control+C`
- 어디서 켰는지 모를 때: `lsof -i :3000`으로 PID 확인 후 `kill <PID>`
- 데몬과의 차이: `npm run dev`는 터미널에 붙어 실행됩니다. EC2에서는 `npm run start`를 systemd나 pm2로 데몬처럼 돌립니다.
- `localhost`는 내 컴퓨터 자신입니다. 지금 구성은 연습용이고, 배포하면 실행 위치와 설정이 바뀝니다.

### 18. 배포 때의 앞단 구성
```
사용자 → DNS → Nginx 또는 ALB (80, 443 / SSL / 도메인 분기) → Next.js (3000)
```
- Nginx 없이도 Next.js는 응답하지만, 직접 운영할 때는 앞에 리버스 프록시를 두는 것이 권장됩니다.
- `aaa.test.com`, `bbb.test.com` 분기는 DNS 등록과 Nginx의 `server_name` 설정으로 합니다.
- SSL은 설정해야 적용됩니다(`certbot` 등). Vercel은 도메인을 연결하면 자동 적용합니다.
- 와일드카드(`*.test.com`)는 와일드카드 인증서가 필요합니다.

### 19. 다음에 할 일
- [x] Clerk 개발용 키를 `.env.local`에 넣기
- [x] `auth` 브랜치에서 로그인 화면과 첫 화면 보호 구현
- [x] 첫 테스트 사용자로 가입해 로그인 확인 (오른쪽 위 프로필 아이콘)
- [x] `auth` 브랜치에 커밋 (`Clerk 연동`)
- [ ] `auth`를 `main`에 병합
- [ ] Neon 데이터베이스 생성, 접속 주소 준비
- [ ] Notion 연결 방식 결정 (사용자별 또는 본인 계정 하나)
- [ ] Claude API 크레딧 보유 여부 확인
- [ ] Next.js의 Cache Components 설정이 로그인 연결과 맞는지 확인
