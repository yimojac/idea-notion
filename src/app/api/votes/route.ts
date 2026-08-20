import { NextRequest, NextResponse } from 'next/server'
import { submitVote, isSupabaseConfigured } from '@/lib/supabase'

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
    const { ideaId, voteType } = body

    if (!ideaId || !voteType) {
      return NextResponse.json(
        { error: '필수 필드가 누락되었습니다.' },
        { status: 400 }
      )
    }

    if (!['yes', 'no'].includes(voteType)) {
      return NextResponse.json(
        { error: '유효하지 않은 투표 유형입니다.' },
        { status: 400 }
      )
    }

    await submitVote(ideaId, voteType)

    return NextResponse.json({ success: true }, { status: 201 })
  } catch (error) {
    console.error('Vote submission error:', error)
    return NextResponse.json(
      { error: '투표 저장에 실패했습니다.' },
      { status: 500 }
    )
  }
}
