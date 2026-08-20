import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/layout/container'

export default function NotFound() {
  return (
    <div className="min-h-[calc(100vh-16rem)] flex items-center py-20">
      <Container>
        <div className="max-w-md mx-auto text-center">
          <div className="mb-6">
            <p className="text-6xl font-bold text-primary mb-2">404</p>
            <h1 className="text-3xl font-bold mb-2">페이지를 찾을 수 없습니다</h1>
            <p className="text-foreground/60">
              죄송합니다. 요청하신 페이지가 존재하지 않습니다.
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-sm text-foreground/50">
              홈페이지로 돌아가서 콘텐츠를 둘러보세요.
            </p>
            <Button asChild className="w-full">
              <Link href="/">홈으로 돌아가기</Link>
            </Button>
          </div>
        </div>
      </Container>
    </div>
  )
}
