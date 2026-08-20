import { notFound } from 'next/navigation'
import { Container } from '@/components/layout/container'
import { Badge } from '@/components/ui/badge'
import { getIdeaBySlug, getIdeas } from '@/lib/notion'

export const revalidate = 60

interface IdeaDetailPageProps {
  params: {
    slug: string
  }
}

// 정적 생성을 위한 경로 미리 생성
export async function generateStaticParams() {
  const ideas = await getIdeas()
  return ideas.map((idea) => ({
    slug: idea.slug,
  }))
}

export async function generateMetadata({ params }: IdeaDetailPageProps) {
  const idea = await getIdeaBySlug(params.slug)

  if (!idea) {
    return {
      title: '아이디어를 찾을 수 없습니다',
    }
  }

  return {
    title: idea.title,
    description: idea.summary,
  }
}

export default async function IdeaDetailPage({
  params,
}: IdeaDetailPageProps) {
  const idea = await getIdeaBySlug(params.slug)

  if (!idea) {
    notFound()
  }

  return (
    <Container className="py-8 md:py-12 max-w-3xl">
      {/* 헤더 */}
      <article className="space-y-6">
        {/* 카테고리 */}
        <div className="flex flex-wrap gap-2">
          {idea.category.map((cat) => (
            <Badge key={cat} variant="secondary">
              {cat}
            </Badge>
          ))}
        </div>

        {/* 제목 */}
        <div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            {idea.title}
          </h1>
          <p className="text-lg text-foreground/70 mt-4">
            {idea.summary}
          </p>
        </div>

        {/* 메타데이터 */}
        <div className="flex items-center justify-between text-sm text-foreground/60 pb-6 border-b">
          <div>
            게시일: {new Date(idea.createdAt).toLocaleDateString('ko-KR')}
          </div>
        </div>

        {/* 본문 (샘플 텍스트) */}
        <div className="prose dark:prose-invert max-w-none">
          <p>
            {idea.summary}
          </p>
          <p className="text-foreground/70 mt-6">
            이 아이디어에 대해 어떻게 생각하시나요? 아래에서 투표하고 피드백을 남겨주세요.
          </p>
        </div>

        {/* 투표 섹션 (나중에 추가) */}
        <div className="mt-8 p-6 bg-secondary/50 rounded-lg">
          <h2 className="font-semibold mb-4">이 아이디어, 어떻게 생각하시나요?</h2>
          <p className="text-sm text-foreground/70 mb-4">
            현재 투표 기능은 Supabase 연동 후 활성화됩니다.
          </p>
          <div className="space-y-2 text-xs text-foreground/60">
            <p>✓ Supabase 프로젝트 생성 후 SQL 스키마 실행</p>
            <p>✓ .env.local에 Supabase 인증정보 입력</p>
          </div>
        </div>

        {/* 피드백 섹션 (나중에 추가) */}
        <div className="mt-8 p-6 bg-secondary/50 rounded-lg">
          <h2 className="font-semibold mb-4">피드백 남기기</h2>
          <p className="text-sm text-foreground/70">
            피드백 기능도 Supabase 연동 후 활성화됩니다.
          </p>
        </div>
      </article>
    </Container>
  )
}
