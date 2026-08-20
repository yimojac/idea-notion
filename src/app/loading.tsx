import { Skeleton } from '@/components/ui/skeleton'
import { Container } from '@/components/layout/container'

export default function Loading() {
  return (
    <div className="min-h-screen py-20">
      <Container>
        <div className="space-y-8">
          <Skeleton className="h-12 w-3/4" />
          <Skeleton className="h-6 w-full" />
          <Skeleton className="h-6 w-5/6" />
          <div className="grid md:grid-cols-3 gap-6 pt-8">
            <Skeleton className="h-48" />
            <Skeleton className="h-48" />
            <Skeleton className="h-48" />
          </div>
        </div>
      </Container>
    </div>
  )
}
