@AGENTS.md

# 학급 청소도구 수요조사 웹앱

20개 학반이 필요한 청소 도구를 조사·수집하는 웹앱. Next.js(App Router, TypeScript, Tailwind) + Supabase + Vercel.

## 연결된 서비스
- GitHub: https://github.com/j19830818/cleaning-supplies (`main` 브랜치에 push하면 Vercel이 자동 배포)
- Vercel: 프로젝트 `chamcham2/cleaning-supplies`
- Supabase: 프로젝트 ref `rnijxpzmqokdsiawqsub` (region ap-southeast-1), `supabase link` 완료
- 환경변수: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` — 로컬 `.env.local`, Vercel(production/preview/development)에 등록됨

## 이 PC의 환경 주의사항
- **학교 웹필터가 `api.github.com`을 차단**한다. 그래서 `gh` CLI는 쓸 수 없다. `git push`/`fetch`는 github.com으로 직접 가므로 정상 동작(자격 증명은 Windows 자격 증명 관리자에 저장됨). PR·이슈 등은 GitHub 웹에서 처리.
- **컴퓨터 이름이 한글**이라 Vercel CLI가 헤더 오류를 낸다. Vercel CLI는 반드시 `scripts\vercel.cmd ...`로 실행 (호스트명을 영문으로 바꿔주는 `scripts/ascii-hostname.cjs`를 로드함).
- **Vercel 환경변수를 PowerShell 파이프로 넣지 말 것**: 값 앞에 BOM(U+FEFF)이 붙어 런타임 오류가 남. bash에서 `printf '%s' "$val" | node --require ./scripts/ascii-hostname.cjs "C:/Users/user/AppData/Roaming/npm/node_modules/vercel/dist/vc.js" env add NAME production --force` 형태로 등록.
- PowerShell 실행 정책 때문에 사용자 터미널에서 `npx`가 막힘 → `npx.cmd` 사용.
- Supabase CLI는 devDependency: `npx supabase ...` (DB 변경은 `supabase/migrations/`에 마이그레이션 작성 후 `npx supabase db push`).

## 명령어
- 개발 서버: `npm run dev` (http://localhost:3000)
- 빌드: `npm run build`
- 배포: `git push` (자동) 또는 `scripts\vercel.cmd --prod`

## 코드 구조
- `src/lib/supabase/client.ts` — 클라이언트 컴포넌트용 Supabase 클라이언트
- `src/lib/supabase/server.ts` — 서버 컴포넌트/서버 액션용 Supabase 클라이언트

## 앱 구성
- `/` 학반 목록·제출 현황, `/class/[name]` 학반별 신청 폼, `/admin` 관리자(비밀번호: `ADMIN_PASSWORD`), `/admin/export` CSV 다운로드
- DB 접근은 전부 서버에서 `SUPABASE_SECRET_KEY`(service_role)로 함 (`src/lib/supabase/admin.ts`). 테이블은 RLS on + 공개 정책 없음.
- 새 테이블을 만들면 `service_role`에 GRANT 필요 (이 프로젝트는 자동 권한 부여가 꺼져 있음)
- 학반·청소도구 목록 변경은 `classes`/`items` 테이블 수정 (items.active=false로 숨김)
