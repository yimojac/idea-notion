import { Idea } from './types'

// Notion 미연동 시 보여줄 샘플 아이디어 데이터
export const SAMPLE_IDEAS: Idea[] = [
  {
    id: 'sample-1',
    slug: 'ai-note-assistant',
    title: 'AI 노트 비서 - 음성 자동 기록',
    summary: '회의나 강의 중 음성을 자동으로 기록하고 핵심을 정리해주는 AI 비서',
    category: ['AI', '생산성', '교육'],
    status: 'published',
    createdAt: new Date('2024-08-15'),
    coverImage: {
      url: 'https://images.unsplash.com/photo-1488190211105-8342881b7ee7?w=500&h=300&fit=crop',
    },
  },
  {
    id: 'sample-2',
    slug: 'local-marketplace',
    title: '동네 물물교환 마켓 - 지역 기반 공유경제',
    summary: '사는 물건을 쉽게 나눌 수 있는 지역 기반 마켓플레이스. 금전 거래 없이 물물교환으로 소비 비용 절감',
    category: ['마켓플레이스', '공유경제', '커뮤니티'],
    status: 'published',
    createdAt: new Date('2024-08-10'),
    coverImage: {
      url: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=300&fit=crop',
    },
  },
  {
    id: 'sample-3',
    slug: 'wellness-tracker',
    title: '개인 웰니스 추적 앱 - 건강한 습관 형성',
    summary: '수면, 운동, 식습관을 한눈에 추적하고 AI 코칭으로 건강한 생활을 돕는 앱',
    category: ['건강', '모바일', '라이프스타일'],
    status: 'published',
    createdAt: new Date('2024-08-05'),
    coverImage: {
      url: 'https://images.unsplash.com/photo-1526628653108-0125cecad713?w=500&h=300&fit=crop',
    },
  },
]
