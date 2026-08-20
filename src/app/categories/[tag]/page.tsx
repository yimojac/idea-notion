import { Container } from '@/components/layout/container'
import { IdeaCard } from '@/components/ideas/idea-card'
import { getIdeasByCategory, getIdeas } from '@/lib/notion'

export const revalidate = 60

interface CategoryPageProps {
  params: {
    tag: string
  }
}

// 정적 생성을 위해 모든 가능한 카테고리 추출
export async function generateStaticParams() {
  const ideas = await getIdeas()
  const tags = new Set<string>()

  ideas.forEach((idea) => {
    idea.category.forEach((cat) => {
      tags.add(cat)
    })
  })

  return Array.from(tags).map((tag) => ({
    tag: encodeURIComponent(tag),
  }))
}

export async function generateMetadata({ params }: CategoryPageProps) {
  const decodedTag = decodeURIComponent(params.tag)
  return {
    title: `${decodedTag} - 아이디어랩`,
    description: `${decodedTag} 분야의 아이디어 목록`,
  }
}

export default async function CategoryPage({
  params,
}: CategoryPageProps) {
  const decodedTag = decodeURIComponent(params.tag)
  const ideas = await getIdeasByCategory(decodedTag)

  return (
    <>
      {/* 헤더 */}
      <section className="py-8 md:py-12 border-b">
        <Container>
          <h1 className="text-4xl font-bold">
            {decodedTag}
          </h1>
          <p className="text-foreground/70 mt-2">
            {ideas.length}개의 아이디어
          </p>
        </Container>
      </section>

      {/* 아이디어 목록 */}
      <section className="py-12 md:py-16">
        <Container>
          {ideas.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-foreground/60">
                이 카테고리의 아이디어가 없습니다.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {ideas.map((idea) => (
                <IdeaCard key={idea.id} idea={idea} />
              ))}
            </div>
          )}
        </Container>
      </section>
    </>
  )
}
