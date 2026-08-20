# StarterKit — 모던 웹 개발을 위한 완벽한 시작점

**Next.js 16** + **TypeScript** + **Tailwind CSS** + **shadcn/ui** 로 구성된 프로덕션 준비 완료 웹 스타터킷입니다.

검증된 라이브러리와 업계 표준 패턴만 사용하며, 바로 시작할 수 있는 완성도 높은 구조를 제공합니다.

## 🚀 빠른 시작

### 1. 개발 서버 실행
```bash
npm run dev
# http://localhost:3000 에서 확인
```

### 2. 빌드 & 프로덕션
```bash
npm run build
npm run start
```

### 3. 코드 린트 검사
```bash
npm run lint
```

## 📦 기술 스택

### 핵심 프레임워크
| 기술 | 버전 | 설명 |
|---|---|---|
| **Next.js** | 16.2.12 | App Router 기반 풀스택 프레임워크 |
| **React** | 19.2.4 | Server/Client Components 지원 |
| **TypeScript** | ^5 | 완벽한 타입 안전성 |

### 스타일링 & UI
| 기술 | 설명 |
|---|---|
| **Tailwind CSS v4** | 최신 CSS 기반 스타일 시스템 |
| **shadcn/ui** | `base-nova` 스타일 (oklch 색상) |
| **@base-ui/react** | 접근성 완비한 헤드리스 컴포넌트 |
| **lucide-react** | 현대적인 아이콘 라이브러리 |

### 검증된 유틸리티
| 기술 | 용도 |
|---|---|
| **next-themes** | 다크모드 전환 (localStorage 동기화) |
| **react-hook-form** | 폼 상태 관리 |
| **zod** | 폼 검증 스키마 |
| **sonner** | 토스트 알림 UI |
| **class-variance-authority** | Variant 스타일 분기 |

## 🗂️ 폴더 구조

```
src/
├── components/
│   ├── ui/              # shadcn CLI 생성 primitive 컴포넌트
│   ├── providers/       # next-themes ThemeProvider
│   ├── layout/          # Header, Footer, Container, MobileNav
│   ├── common/          # ThemeToggle, Logo (재사용 컴포넌트)
│   └── sections/        # 홈페이지 섹션 (Hero, Showcase, Form 등)
├── app/                 # Next.js App Router (layout, page, loading, error)
├── lib/
│   ├── utils.ts         # cn() 클래스 병합 헬퍼
│   └── validations/     # zod 검증 스키마
└── public/              # 정적 자산
```

## 🎨 포함된 shadcn 컴포넌트

### Tier 1 (레이아웃)
`button` `card` `input` `label` `separator` `badge` `avatar` `dropdown-menu` `tooltip` `sonner`

### Tier 2 (인터랙션)
`sheet` `dialog` `alert-dialog` `select` `checkbox` `switch` `tabs` `accordion` `alert` `skeleton` `textarea` `radio-group` `form`

### Tier 3 (온디맨드)
필요시 아래 명령어로 추가하세요:
```bash
npx shadcn@latest add table
npx shadcn@latest add navigation-menu
npx shadcn@latest add breadcrumb
npx shadcn@latest add pagination
# ... 기타 필요한 컴포넌트
```

## 🔧 핵심 개발 패턴

### 폼 구현 (react-hook-form + zod)
```tsx
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { contactFormSchema } from '@/lib/validations/contact'

const form = useForm({
  resolver: zodResolver(contactFormSchema),
})
```

### 다크모드 토글
```tsx
import { useTheme } from 'next-themes'

function Component() {
  const { theme, setTheme } = useTheme()
  // setTheme('light' | 'dark' | 'system')
}
```

### 토스트 알림
```tsx
import { toast } from 'sonner'

toast.success('성공!')
toast.error('오류 발생')
```

## 📋 라우트 특수 파일

| 파일 | 용도 |
|---|---|
| `loading.tsx` | 로딩 UI (Skeleton 기반) |
| `error.tsx` | 에러 바운더리 |
| `not-found.tsx` | 404 페이지 |
| `robots.ts` | SEO robots.txt 생성 |
| `sitemap.ts` | XML sitemap 생성 |

## 🌙 다크모드

`next-themes`로 라이트/다크/시스템 자동 모드를 지원합니다.
`globals.css`의 `.dark` 클래스와 oklch 색상 토큰이 자동 연동됩니다.

## 🎯 라이브러리 우선 원칙

"바퀴를 재발명하지 않는다" 원칙 아래 모든 유틸리티는 검증된 라이브러리를 사용합니다:
- ✅ 폼 → react-hook-form + zod
- ✅ 다크모드 → next-themes
- ✅ 토스트 → sonner
- ✅ 오버레이 → @base-ui/react
- ✅ 아이콘 → lucide-react
- ✅ 스타일 variant → class-variance-authority
- ✅ 에러 처리 → Next.js 내장 error.tsx / not-found.tsx

## 🚀 배포

### 전제 조건
1. `.env.local` 파일 생성 (`.env.local.example` 참고)
2. 필수 환경변수 설정 (최소: `NEXT_PUBLIC_APP_URL`)

### Vercel (권장 - 가장 간단)
Next.js 제작사의 플랫폼이라 최적화가 뛰어납니다.

```bash
# 1. vercel CLI 설치 (이미 설치되어 있다면 생략)
npm i -g vercel

# 2. 배포
vercel

# 3. 프로덕션 배포
vercel --prod
```

**장점:**
- ✅ 자동 빌드 & 배포
- ✅ 환경변수 자동 관리
- ✅ CDN 포함
- ✅ 무료 플랜 제공

### Docker (자유도 높음)
AWS, Google Cloud, Heroku 등 어디든 배포 가능합니다.

```bash
# 1. 이미지 빌드
docker build -t starterkit .

# 2. 로컬에서 테스트
docker run -p 3000:3000 starterkit

# 3. 레지스트리에 푸시 (선택)
docker tag starterkit myregistry/starterkit:latest
docker push myregistry/starterkit:latest
```

**Docker 플랫폼 가이드:**
- **AWS ECS**: ECR에 푸시 → ECS Task 생성
- **Google Cloud Run**: `gcloud run deploy` 
- **Heroku**: `heroku container:push web` → `heroku container:release web`
- **DigitalOcean**: App Platform에 Dockerfile 지정

### 환경 변수 설정

`.env.local.example`을 참고하여 `.env.local` 파일을 생성하세요:

```bash
# 개발 환경
NEXT_PUBLIC_APP_URL=http://localhost:3000

# 프로덕션 환경 (배포 시)
NEXT_PUBLIC_APP_URL=https://yourdomain.com
```

### 배포 체크리스트

- [ ] `.env.local` 파일 생성 및 필수 변수 설정
- [ ] `npm run build` 로컬 빌드 테스트
- [ ] `npm start` 프로덕션 모드 테스트
- [ ] ESLint 검사 통과: `npm run lint`
- [ ] 타입 오류 없음: `npx tsc --noEmit`
- [ ] Vercel 또는 Docker 배포 선택
- [ ] 프로덕션 환경변수 설정
- [ ] 헬스 체크 (Vercel: 자동, Docker: /healthcheck 엔드포인트)

## 📚 추천 자료

- [Next.js 공식 문서](https://nextjs.org/docs)
- [shadcn/ui 컴포넌트](https://ui.shadcn.com)
- [Tailwind CSS](https://tailwindcss.com)
- [react-hook-form](https://react-hook-form.com)

## 📝 라이선스

MIT 라이선스 — 자유롭게 사용, 수정, 배포할 수 있습니다.

## 🤝 기여

버그 리포트, 기능 요청, PR은 언제나 환영합니다!

---

**Happy Coding! 🎉**
