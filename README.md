# MOAI

유튜브의 AI 무료 강의를 카테고리별로 모아 보여 주는 웹사이트입니다. 설계 문서는 `../소프트웨어공학_과제5/`에 있습니다.

- Next.js(App Router, Cache Components) + React + Tailwind CSS
- Supabase PostgreSQL (개발: 로컬 Docker, 운영: Supabase Free 서울)
- 배포: GitHub → Vercel Hobby (함수 리전 `icn1`)

## 로컬 실행

Docker Desktop을 켠 상태에서 실행합니다.

```bash
npm install
supabase start                 # 로컬 DB (API :54321, DB :54322, Studio :54323)
cp .env.local.example .env.local
# supabase status 에 나오는 API URL과 anon key를 .env.local에 넣는다
npm run dev                    # http://localhost:3000
```

스키마나 예시 데이터를 바꾼 뒤에는 `supabase db reset`으로 다시 적용합니다.

## 폴더 구조

| 폴더 | 계층 | 내용 |
|---|---|---|
| `app/` | 프레젠테이션 | 라우트(`/dashboard`, `/dashboard/[main]`, `/dashboard/[main]/[sub]`, `/lectures/[lectureId]`, `/search`, `/api/search`) |
| `features/` | 기능 | category, lecture, search, player 모듈 (각각 `components/`, `server/`) |
| `data/` | 데이터 접근 | Category·Lecture·Video Repository (`'use cache'` + `cacheLife('hours')`) |
| `shared/` | 공통 | 도메인 타입, Supabase 클라이언트, YouTube 유틸, 공용 UI |
| `supabase/` | DB | `migrations/0001_init.sql`, `seed.sql` |

위 계층은 아래 계층만 import합니다.

## 강의 데이터

`supabase/seed.sql`은 **자리 표시용 예시 데이터**입니다. `EXAMPLE`로 시작하는 영상 ID는 실제 영상이 아니며, 화면에는 "예시 영상입니다"로 표시됩니다. 실제 강의 목록으로 바꿀 때는 영상마다 퍼가기(Embed)가 허용되어 있는지 확인합니다.

## 운영 배포

1. Supabase Free 프로젝트 생성(리전 서울) → `supabase link` → `supabase db push` → 강의 데이터 입력
2. GitHub 저장소를 Vercel에 연결하고 환경 변수 `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`를 넣는다
3. main에 push하면 자동 배포된다
4. GitHub Secrets에 `SUPABASE_URL`, `SUPABASE_ANON_KEY`를 넣으면 `keepalive.yml`이 하루 한 번 운영 DB를 깨운다
