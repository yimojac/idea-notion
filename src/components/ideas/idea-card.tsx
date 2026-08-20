import Link from 'next/link'
import Image from 'next/image'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Idea } from '@/lib/types'
import { isNotionConnected } from '@/lib/notion'

interface IdeaCardProps {
  idea: Idea
}

export function IdeaCard({ idea }: IdeaCardProps) {
  const isNotionData = isNotionConnected()

  return (
    <Link href={`/ideas/${idea.slug}`}>
      <Card className="overflow-hidden hover:shadow-lg transition-shadow h-full">
        {/* 썸네일 */}
        <div className="relative h-40 w-full bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900">
          {idea.coverImage ? (
            <Image
              src={idea.coverImage.url}
              alt={idea.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-3xl">
              💡
            </div>
          )}

          {/* 샘플 데이터 배지 */}
          {!isNotionData && (
            <div className="absolute top-2 right-2">
              <Badge variant="secondary" className="text-xs">
                샘플
              </Badge>
            </div>
          )}
        </div>

        {/* 콘텐츠 */}
        <CardContent className="p-4 space-y-3">
          {/* 카테고리 배지 */}
          <div className="flex flex-wrap gap-2">
            {idea.category.map((cat) => (
              <Link key={cat} href={`/categories/${encodeURIComponent(cat)}`}>
                <Badge variant="outline" className="text-xs cursor-pointer hover:bg-secondary">
                  {cat}
                </Badge>
              </Link>
            ))}
          </div>

          {/* 제목 */}
          <div>
            <h3 className="font-semibold text-base line-clamp-2 group-hover:text-primary">
              {idea.title}
            </h3>
          </div>

          {/* 요약 */}
          <p className="text-sm text-foreground/70 line-clamp-2">
            {idea.summary}
          </p>

          {/* 날짜 */}
          <div className="text-xs text-foreground/50 pt-2 border-t border-border">
            {new Date(idea.createdAt).toLocaleDateString('ko-KR')}
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
