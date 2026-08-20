# 빌드 스테이지 1: 의존성 설치
FROM node:20-alpine AS deps
WORKDIR /app

# 패키지 파일 복사
COPY package.json package-lock.json ./

# 프로덕션 의존성만 설치 (node_modules 최소화)
RUN npm ci --omit=dev

# 빌드 스테이지 2: 애플리케이션 빌드
FROM node:20-alpine AS builder
WORKDIR /app

# 패키지 파일 복사
COPY package.json package-lock.json ./

# 전체 의존성 설치 (devDependencies 포함, 빌드에 필요)
RUN npm ci

# 소스코드 복사
COPY . .

# Next.js 빌드
RUN npm run build

# 최종 스테이지: 프로덕션 런타임
FROM node:20-alpine
WORKDIR /app

# 환경 설정
ENV NODE_ENV=production

# 프로덕션 의존성만 복사
COPY --from=deps /app/node_modules ./node_modules

# 빌드 결과 복사
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/package.json ./package.json

# 포트 노출
EXPOSE 3000

# 헬스체크 (선택사항)
HEALTHCHECK --interval=30s --timeout=3s --start-period=40s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3000', (r) => {if (r.statusCode !== 200) throw new Error(r.statusCode)})"

# 앱 시작
CMD ["npm", "start"]
