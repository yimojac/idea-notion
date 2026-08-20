import { Container } from '@/components/layout/container'
import { IdeaCard } from '@/components/ideas/idea-card'
import { getIdeas } from '@/lib/notion'

export const revalidate = 60 // ISR: 60초마다 재검증

export default async function Home() {
  const ideas = await getIdeas()

  return (
    <>
      {/* 히어로 섹션 */}
      <section className="py-12 md:py-20 border-b">
        <Container>
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              좋은 아이디어를 검증하세요
            </h1>
            <p className="text-lg text-foreground/70">
              당신의 창업 아이디어를 공유하고 사람들의 투표와 피드백으로
              <br className="hidden sm:inline" /> 가능성을 검증해보세요.
            </p>
          </div>
        </Container>
      </section>

      {/* 아이디어 목록 */}
      <section className="py-12 md:py-16">
        <Container>
          {ideas.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-foreground/60">
                아직 공개된 아이디어가 없습니다.
              </p>
            </div>
          ) : (
            <>
              <h2 className="text-2xl font-bold mb-8">
                모든 아이디어 ({ideas.length})
              </h2>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {ideas.map((idea) => (
                  <IdeaCard key={idea.id} idea={idea} />
                ))}
              </div>
            </>
          )}
        </Container>
      </section>
    </>
  )
}
