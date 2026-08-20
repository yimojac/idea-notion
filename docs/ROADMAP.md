# 아이디어랩 개발 로드맵

Notion CMS 기반 창업 아이디어 검증 플랫폼을 단계적으로 구축합니다.

## 개요

아이디어랩은 예비 창업가와 1인 개발자를 위한 **빠른 아이디어 검증 플랫폼**입니다. Notion에 글을 쓰면 자동으로 웹사이트에 게시되고, 방문자들의 투표와 피드백으로 아이디어의 가능성을 검증할 수 있습니다.

### 핵심 기능

- **Notion 기반 콘텐츠 관리**: Notion에만 글을 쓰면 자동으로 사이트에 반영
- **아이디어 피드**: 최신순 또는 인기순으로 아이디어 목록 표시
- **투표 & 피드백**: 방문자가 "될 것 같다/아니다" 투표 + 텍스트 피드백
- **자동 반영**: ISR 기반 60초 내 Notion 변경사항 반영

---

## 개발 단계

### Phase 1: 프로젝트 기반 재구성 ✅

**목표**: 스타터킷을 Notion CMS 프로젝트로 전환하고, 샘플 데이터로 홈/상세/카테고리 페이지 미리보기

#### Task 001: 프로젝트 구조 정리 및 데이터 계층 신설 ✅ - 완료
- 스타터킷 잔재 삭제 (showcase 예제, examples 폴더)
- Notion/Supabase 클라이언트 구현
- 샘플 아이디어 3개 생성 (폴백 데이터)
- 타입 정의 (Idea, Vote, Feedback)
- 환경변수 템플릿 작성

**완료 항목**:
- ✅ `src/lib/types/index.ts` — 핵심 타입 정의
- ✅ `src/lib/notion.ts` — Notion 클라이언트 (샘플 데이터 폴백)
- ✅ `src/lib/notion-fallback.ts` — 샘플 아이디어 3개
- ✅ `src/lib/supabase.ts` — Supabase 클라이언트
- ✅ `src/lib/validations/feedback.ts` — 피드백 폼 검증 스키마
- ✅ `.env.local.example` — Notion/Supabase 환경변수

#### Task 002: 브랜딩 & 페이지 구현 ✅ - 완료
- "StarterKit" → "아이디어랩" 브랜딩 변경
- 홈페이지 (아이디어 피드)
- 상세 페이지 (`/ideas/[slug]`)
- 카테고리 페이지 (`/categories/[tag]`)
- Sitemap 동적 생성

**완료 항목**:
- ✅ `src/components/common/logo.tsx` — "아이디어랩" 로고
- ✅ `src/app/layout.tsx` — 메타데이터 업데이트
- ✅ `src/components/layout/header.tsx`, `mobile-nav.tsx`, `footer.tsx` — 네비게이션/푸터
- ✅ `src/app/page.tsx` — 홈페이지 (샘플 데이터 표시)
- ✅ `src/app/ideas/[slug]/page.tsx` — 상세 페이지
- ✅ `src/app/categories/[tag]/page.tsx` — 카테고리 필터
- ✅ `src/app/sitemap.ts` — 동적 sitemap 생성

#### Task 003: 컴포넌트 & API Routes 구현 ✅ - 완료
- IdeaCard 컴포넌트 (목록용 카드)
- 투표/피드백 API Routes
- 이미지 호스트 설정

**완료 항목**:
- ✅ `src/components/ideas/idea-card.tsx` — 아이디어 카드 컴포넌트
- ✅ `src/app/api/votes/route.ts` — POST 투표 제출
- ✅ `src/app/api/feedback/route.ts` — POST 피드백 제출
- ✅ `next.config.ts` — 이미지 호스트 설정 (Unsplash, Notion)
- ✅ `npm install @notionhq/client @supabase/supabase-js` — 의존성 설치
- ✅ 프로덕션 빌드 성공

**결과**: 개발 서버에서 샘플 아이디어 3개가 "아이디어랩" 브랜딩으로 표시됨 ✅

---

### Phase 2: Notion 연동 준비

**목표**: Notion 데이터베이스 연동 및 샘플 데이터 → 실제 Notion 데이터로 전환

#### Task 004: Notion Integration 설정 - 우선순위
- Notion Integration 생성 및 API 토큰 발급
- Notion 데이터베이스 스키마 구성
  - Ideas DB: 제목(Name) / Slug / 상태(Select) / 카테고리(Multi-select) / 한줄요약 / 본문(Page) / 커버이미지(Files) / 작성일
- 테스트 아이디어 5~10개 생성
- `.env.local` 파일에 키 입력 및 검증
- **테스트 체크리스트** (Playwright MCP로 수행)
  - [ ] 정상 케이스: Notion DB에서 데이터 조회 시 성공 응답 확인
  - [ ] 실패 케이스: 잘못된 API Key/Database ID로 호출 시 적절한 에러 확인
  - [ ] 데이터 반영: 홈페이지에서 실제 Notion 데이터 5개 이상 표시 확인
  - [ ] 필터링: 카테고리 태그 클릭으로 필터링 정상 작동 확인

**수락 기준**:
- Notion DB에서 `npm run dev` 실행 시 실제 아이디어 5개 이상 표시
- 샘플 데이터 배지가 사라짐
- 카테고리 태그 클릭으로 필터링 정상 작동
- 모든 테스트 체크리스트 Pass

#### Task 005: Supabase 설정 및 투표/피드백 API 연동
- Supabase 프로젝트 생성
- `docs/supabase-schema.sql` 실행 (Votes/Feedback 테이블 생성)
- 투표 중복 방지 (쿠키 기반)
- API Routes 구현 및 테스트
  - `/api/votes` POST 엔드포인트 (투표 제출)
  - `/api/feedback` POST 엔드포인트 (피드백 제출)
- **테스트 체크리스트** (Playwright MCP로 수행)
  - [ ] 정상 케이스: 유효한 데이터로 투표/피드백 제출 시 Supabase에 저장됨 확인
  - [ ] 실패 케이스: 누락된 필드/잘못된 데이터로 제출 시 적절한 에러 응답 확인
  - [ ] 엣지 케이스: 중복 투표 시도, 빈 피드백, 최대 길이 초과 등 처리 확인
  - [ ] 중복 방지: 쿠키 기반 중복 투표 방지 정상 작동 확인

**수락 기준**:
- 투표/피드백 API가 정상 작동하고 Supabase에 저장됨
- 중복 투표 쿠키 감지로 버튼 비활성화 또는 경고 메시지 표시
- 유효성 검사 실패 시 명확한 에러 메시지 표시
- 모든 테스트 체크리스트 Pass

---

### Phase 3: 핵심 기능 완성

**목표**: 투표/피드백 UI 구현 및 실시간 반영

#### Task 006: 투표 UI 및 클라이언트 로직 구현
- VoteButton 컴포넌트 (클라이언트)
  - "될 것 같다 / 아니다" 버튼 2개
  - 투표 완료 시 토스트 알림
  - 중복 투표 방지 (쿠키)
- 투표 통계 표시 (yes/no 카운트)
- 상세 페이지에 투표 위젯 통합
- **테스트 체크리스트** (Playwright MCP로 수행)
  - [ ] 정상 케이스: 투표 버튼 클릭 시 `/api/votes` 호출 및 카운트 업데이트 확인
  - [ ] 실패 케이스: Supabase 미연동 상태에서 "DB 연동 전" 메시지 표시 확인
  - [ ] 엣지 케이스: 중복 투표 시도 시 버튼 비활성화 또는 경고 메시지 확인
  - [ ] UI 반영: 투표 후 토스트 알림 표시 및 카운트 실시간 업데이트 확인

**수락 기준**:
- 투표 버튼이 상세 페이지에 정상 표시됨
- 클릭 시 `/api/votes` POST 호출 및 Supabase 저장 확인
- Supabase 미연동 상태: "DB 연동 전" 안내 메시지 정상 표시
- 투표 후 바로 카운트 업데이트 및 토스트 알림 표시
- 모든 테스트 체크리스트 Pass

#### Task 007: 피드백 폼 & 목록 구현
- FeedbackForm 컴포넌트 (클라이언트)
  - content (10~500자)
  - authorName (선택, 최대 30자)
  - 유효성 검사 (zod)
  - 제출 시 `/api/feedback` POST 호출
- FeedbackList 컴포넌트 (서버)
  - 피드백 목록 조회 및 표시 (최신순)
  - 작성자 이름 + 작성 시각 + 내용
- 상세 페이지에 통합
- **테스트 체크리스트** (Playwright MCP로 수행)
  - [ ] 정상 케이스: 유효한 피드백 입력 후 제출 시 목록에 추가됨 확인
  - [ ] 실패 케이스: 10자 미만/500자 초과 등 유효성 검사 실패 시 에러 메시지 표시 확인
  - [ ] 엣지 케이스: 빈 피드백, 특수문자, 스페이스만 입력 등 처리 확인
  - [ ] UI 반영: 새 피드백이 목록 맨 위에 실시간 추가되고 작성 시각 정상 표시 확인

**수락 기준**:
- 피드백 폼이 상세 페이지 하단에 정상 표시됨
- 유효한 입력 후 제출 시 `/api/feedback` 호출 및 Supabase 저장 확인
- 검증 실패 시 명확한 에러 메시지 표시 (예: "피드백은 최소 10자 이상이어야 합니다")
- 새 피드백이 목록 상단에 실시간으로 추가됨
- 작성자 이름은 선택사항이며 익명 허용
- 모든 테스트 체크리스트 Pass

#### Task 008: ISR 및 성능 최적화
- 모든 페이지에 `revalidate = 60` 설정 (ISR)
- Notion 변경 → 60초 내 사이트 반영
- 정적 생성 최적화 (`generateStaticParams`)
- 캐싱 전략 검토 및 구현
- **테스트 체크리스트** (Playwright MCP로 수행)
  - [ ] ISR 검증: Notion에서 아이디어 수정 후 60초 내 사이트에 반영됨 확인
  - [ ] 캐싱: 동일 페이지 재방문 시 빠른 로드 확인 (캐시 활용)
  - [ ] 정적 생성: 빌드 시간 측정 및 페이지 개수별 생성 시간 검증
  - [ ] 성능: Lighthouse 스코어 확인 (LCP, FID, CLS 등 Core Web Vitals)

**수락 기준**:
- Notion에서 아이디어 수정 → 60초 내 사이트에 반영 확인
- 빌드 시간이 합리적 수준 (1분 이내)
- 정적 생성으로 초기 로드 성능 최적화 확인
- Lighthouse 성능 점수 75 이상 달성
- 모든 테스트 체크리스트 Pass

---

### Phase 4: 고급 기능 & 배포 준비

**목표**: P1 기능 추가 및 프로덕션 배포 준비

#### Task 009: 카테고리 필터 & 정렬 기능
- 홈페이지에 카테고리 필터 UI
- 인기순 정렬 옵션 (투표수 기준)
- URL 쿼리 파라미터로 상태 유지
- **테스트 체크리스트** (Playwright MCP로 수행)
  - [ ] 필터링: 카테고리 선택 시 해당 카테고리 아이디어만 표시 확인
  - [ ] 정렬: 인기순 선택 시 투표수 기준으로 내림차순 정렬 확인
  - [ ] URL 상태: 필터/정렬 선택 후 URL에 파라미터 반영 확인
  - [ ] 페이지 새로고침: URL 파라미터로 접속 시 동일한 필터/정렬 상태 유지 확인

**수락 기준**:
- 카테고리 선택 시 필터링 정상 작동
- 인기순 정렬 시 투표수 기준 내림차순 정렬 확인
- 필터/정렬 상태가 URL에 반영되고 페이지 새로고침 후에도 유지
- 모든 테스트 체크리스트 Pass

#### Task 010: SNS 공유 기능
- 각 아이디어 페이지에 공유 버튼
- Twitter, Facebook, LinkedIn 공유 링크
- 카카오톡 공유 (한국 사용자 대상)
- og:title, og:description 메타데이터 설정
- **테스트 체크리스트** (Playwright MCP로 수행)
  - [ ] SNS 공유: 각 SNS 공유 버튼 클릭 시 올바른 공유 링크 생성 확인
  - [ ] 메타데이터: 브라우저 개발자도구에서 og:title, og:description 메타데이터 확인
  - [ ] 공유 내용: SNS별로 아이디어 제목과 요약이 정확히 공유됨 확인 (소셜 미디어 시뮬레이터 사용)
  - [ ] 반응형: 모바일에서도 공유 버튼이 정상 작동 확인

**수락 기준**:
- 모든 SNS 공유 버튼이 정상 작동
- og:title, og:description 메타데이터가 올바르게 설정됨
- 공유된 내용이 정확함 (제목, 요약, 이미지)
- 모든 테스트 체크리스트 Pass

#### Task 011: 배포 & 모니터링
- Vercel 배포 설정
- 환경변수 관리 (Notion API KEY, Supabase 인증정보)
- 모니터링 대시보드 (선택: Sentry, Datadog)
- 문서화 (배포 가이드, 운영 매뉴얼)
- **테스트 체크리스트** (Playwright MCP로 수행, 스테이징 환경)
  - [ ] 배포 성공: Vercel 배포 성공 및 프로덕션 URL 접속 가능 확인
  - [ ] 기능 검증: 프로덕션 환경에서 모든 주요 기능(홈, 상세, 투표, 피드백) 정상 작동 확인
  - [ ] 환경변수: 프로덕션 환경변수가 올바르게 적용되어 Notion/Supabase 연동 확인
  - [ ] 모니터링: Sentry/Datadog 에러 로깅 및 성능 메트릭 수집 확인

**수락 기준**:
- `vercel deploy` 명령어로 배포 가능하고 성공
- 프로덕션 환경에서 모든 기능 정상 작동 확인
- 환경변수 안전하게 관리됨 (민감정보 노출 없음)
- 에러 로깅 및 성능 모니터링 활성화됨
- 배포 및 운영 문서화 완료
- 모든 테스트 체크리스트 Pass

#### Task 012: 출시 & 사용자 피드백
- 베타 사용자 테스트 (10~20명 규모)
- 피드백 수집 및 분석
- 주요 이슈 개선 및 최적화
- 공식 출시 및 공고
- **테스트 체크리스트** (사용자 테스트 기반)
  - [ ] 사용성: 베타 사용자가 직관적으로 서비스 이용 가능한지 확인
  - [ ] 기능: 아이디어 조회, 투표, 피드백 제출 등 모든 주요 기능 정상 작동 확인
  - [ ] 피드백: 사용자 의견 수집 및 우선순위별 개선 사항 정리
  - [ ] 성능: 실제 사용자 트래픽 환경에서 서버 안정성 및 성능 검증

**수락 기준**:
- 베타 사용자 테스트 완료 및 피드백 수집
- 주요 버그 및 UX 이슈 해결
- 모든 기능 최종 검증 완료
- 공식 출시 공고 및 마케팅 준비 완료

---

## 기술 스택

| 영역 | 기술 | 버전 |
|-----|------|------|
| **프레임워크** | Next.js (App Router) | 16.2.12 |
| **언어** | TypeScript | ^5 |
| **스타일링** | Tailwind CSS + shadcn/ui | v4 |
| **폼** | react-hook-form + zod | ^7.85 + ^4.4 |
| **CMS** | Notion SDK | ^1.0 |
| **데이터베이스** | Supabase (PostgreSQL) | - |
| **배포** | Vercel | - |
| **자동 반영** | ISR (revalidate) | 60초 |

---

## 진행 상황

### 완료됨 ✅
- Phase 1: 프로젝트 기본 구조 완성
- 홈페이지, 상세 페이지, 카테고리 페이지 레이아웃
- 샘플 데이터로 전체 플로우 미리보기

### 진행 중 🔄
- Phase 2: Notion/Supabase 연동 준비

### 대기 중 ⏳
- Phase 3: 핵심 기능 (투표/피드백 UI, 실시간 업데이트)
- Phase 4: 고급 기능 (필터, 정렬, SNS 공유) 및 배포

---

## 다음 단계

1. **Notion Integration 발급** (10분)
   - notion.so → "My integrations" → "New integration" 생성
   - Database ID 및 API Key 복사
   - `.env.local`에 입력

2. **Notion 데이터베이스 생성** (15분)
   - Ideas 테이블 생성 (PRD 4장 스키마 참고)
   - 테스트 아이디어 5개 이상 생성
   - 상태를 "published"로 설정

3. **Supabase 프로젝트 생성** (10분)
   - supabase.com → 프로젝트 생성
   - `docs/supabase-schema.sql` 실행
   - API URL, Service Key 복사
   - `.env.local`에 입력

4. **로컬 테스트**
   - `npm run dev`로 실제 Notion 데이터 확인
   - 투표/피드백 기능 테스트

5. **Vercel 배포**
   - 환경변수 설정
   - `vercel deploy` 실행

---

## 예상 일정

| Phase | 예상 기간 | 시작 | 완료 |
|-------|----------|------|------|
| Phase 1 | 1일 | ✅ | ✅ |
| Phase 2 | 1일 | - | - |
| Phase 3 | 2일 | - | - |
| Phase 4 | 3일 | - | - |
| **총합** | **1주** | | |

---

## 주의사항

- **Notion 연동 전**: 샘플 데이터가 자동으로 표시됨 (배지로 표시)
- **Supabase 미연동**: 투표/피드백 버튼이 "연동 전" 안내 메시지 표시
- **환경변수**: `.env.local`이 없으면 폴백 데이터 사용 (공개 저장소에 올리지 말 것)
- **ISR 캐싱**: 배포 후 첫 요청은 정적 생성, 이후 60초마다 재검증

---

## 문의 & 지원

- **기술 질문**: 팀 Slack #dev-support
- **배포 이슈**: Vercel 대시보드 확인
- **성능 모니터링**: Sentry 에러 로그 확인
