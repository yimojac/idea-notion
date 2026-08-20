import { createClient } from '@supabase/supabase-js'
import { Feedback, VoteStats } from './types'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY

// Supabase 연동 상태
export const isSupabaseConfigured = !!(supabaseUrl && supabaseServiceKey)

// 서버 사이드 클라이언트 (쓰기 권한)
let supabaseServer: ReturnType<typeof createClient> | null = null
if (isSupabaseConfigured) {
  supabaseServer = createClient(supabaseUrl!, supabaseServiceKey!)
}

/**
 * 특정 아이디어의 투표 통계 조회
 */
export async function getVoteCounts(ideaId: string): Promise<VoteStats> {
  if (!isSupabaseConfigured) {
    return { yes: 0, no: 0 }
  }

  try {
    const { data, error } = await supabaseServer!
      .from('votes')
      .select('vote_type')
      .eq('idea_id', ideaId)

    if (error) throw error

    const stats: VoteStats = { yes: 0, no: 0 }
    data?.forEach((vote: any) => {
      if (vote.vote_type === 'yes') stats.yes++
      else if (vote.vote_type === 'no') stats.no++
    })

    return stats
  } catch (error) {
    console.error(`Failed to fetch vote counts for ${ideaId}:`, error)
    return { yes: 0, no: 0 }
  }
}

/**
 * 투표 제출 (쿠키 기반 중복 방지)
 */
export async function submitVote(
  ideaId: string,
  voteType: 'yes' | 'no'
): Promise<boolean> {
  if (!isSupabaseConfigured) {
    throw new Error('Supabase not configured')
  }

  try {
    const { error } = await supabaseServer!
      .from('votes')
      .insert({
        idea_id: ideaId,
        vote_type: voteType,
        created_at: new Date().toISOString(),
      })

    if (error) throw error

    return true
  } catch (error) {
    console.error(`Failed to submit vote for ${ideaId}:`, error)
    throw error
  }
}

/**
 * 특정 아이디어의 피드백 목록 조회
 */
export async function getFeedbackList(
  ideaId: string
): Promise<Feedback[]> {
  if (!isSupabaseConfigured) {
    return []
  }

  try {
    const { data, error } = await supabaseServer!
      .from('feedback')
      .select('*')
      .eq('idea_id', ideaId)
      .order('created_at', { ascending: false })

    if (error) throw error

    return (data || []).map((fb: any) => ({
      id: fb.id,
      ideaId: fb.idea_id,
      content: fb.content,
      authorName: fb.author_name,
      createdAt: new Date(fb.created_at),
    }))
  } catch (error) {
    console.error(`Failed to fetch feedback for ${ideaId}:`, error)
    return []
  }
}

/**
 * 피드백 제출
 */
export async function submitFeedback(
  ideaId: string,
  content: string,
  authorName?: string
): Promise<boolean> {
  if (!isSupabaseConfigured) {
    throw new Error('Supabase not configured')
  }

  try {
    const { error } = await supabaseServer!
      .from('feedback')
      .insert({
        idea_id: ideaId,
        content,
        author_name: authorName || null,
        created_at: new Date().toISOString(),
      })

    if (error) throw error

    return true
  } catch (error) {
    console.error(`Failed to submit feedback for ${ideaId}:`, error)
    throw error
  }
}
