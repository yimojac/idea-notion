'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/layout/container'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'

interface ErrorProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error('에러 발생:', error)
  }, [error])

  return (
    <div className="min-h-[calc(100vh-16rem)] flex items-center py-20">
      <Container>
        <div className="max-w-md mx-auto text-center">
          <Alert variant="destructive" className="mb-6 text-left">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>오류가 발생했습니다</AlertTitle>
            <AlertDescription>
              페이지를 불러오는 중에 예기치 않은 오류가 발생했습니다.
            </AlertDescription>
          </Alert>

          <div className="bg-muted p-6 rounded-lg mb-6">
            <p className="text-sm font-mono text-foreground/60 mb-4">
              에러 메시지: {error.message || '알 수 없는 오류'}
            </p>
            {error.digest && (
              <p className="text-xs text-foreground/40">
                ID: {error.digest}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-3">
            <Button onClick={() => reset()} className="w-full">
              다시 시도
            </Button>
            <Button variant="outline" asChild className="w-full">
              <Link href="/">홈으로</Link>
            </Button>
          </div>
        </div>
      </Container>
    </div>
  )
}
