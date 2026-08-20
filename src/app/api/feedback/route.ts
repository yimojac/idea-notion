import { NextRequest, NextResponse } from 'next/server'
import { submitFeedback, isSupabaseConfigured } from '@/lib/supabase'
import { feedbackSchema } from '@/lib/validations/feedback'

export async function POST(request: NextRequest) {
  try {
    if (!isSupabaseConfigured) {
      return NextResponse.json(
        {
          error: 'Supabase 연동 전입니다. 관리자에게 문의하세요.',
        },
        { status: 503 }
      )
    }

    const body = await request.json()
    const { ideaId, content, authorName } = body

    // 검증
    if (!ideaId) {
      return NextResponse.json(
        { error: '아이디어 ID가 필요합니다.' },
        { status: 400 }
      )
    }

    const validationResult = feedbackSchema.safeParse({
      content,
      authorName,
    })

    if (!validationResult.success) {
      return NextResponse.json(
        { errors: validationResult.error.flatten() },
        { status: 400 }
      )
    }

    await submitFeedback(
      ideaId,
      validationResult.data.content,
      validationResult.data.authorName || undefined
    )

    return NextResponse.json({ success: true }, { status: 201 })
  } catch (error) {
    console.error('Feedback submission error:', error)
    return NextResponse.json(
      { error: '피드백 저장에 실패했습니다.' },
      { status: 500 }
    )
  }
}
