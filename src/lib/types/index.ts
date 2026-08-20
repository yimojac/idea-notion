// Notion 아이디어 타입
export interface Idea {
  id: string // Notion 페이지 ID
  slug: string
  title: string
  summary: string
  category: string[]
  coverImage?: {
    url: string
  }
  status: 'draft' | 'published' | 'archived'
  createdAt: Date
  // 본문은 렌더링 시점에 별도 fetch (Notion Block 배열)
  content?: any
}

// 투표 타입
export interface Vote {
  id: string
  ideaId: string
  voteType: 'yes' | 'no'
  createdAt: Date
}

// 피드백 타입
export interface Feedback {
  id: string
  ideaId: string
  content: string
  authorName?: string
  createdAt: Date
}

// 투표 통계
export interface VoteStats {
  yes: number
  no: number
}
