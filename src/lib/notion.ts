import { Client } from '@notionhq/client'
import { Idea } from './types'
import { SAMPLE_IDEAS } from './notion-fallback'

const apiKey = process.env.NOTION_API_KEY
const databaseId = process.env.NOTION_DATABASE_ID

// Notion 미연동 상태 판단
const isNotionConfigured = !!(apiKey && databaseId)

let notionClient: Client | null = null
if (isNotionConfigured) {
  notionClient = new Client({ auth: apiKey })
}

/**
 * Notion 응답 객체를 Idea 타입으로 매핑
 */
function mapNotionToIdea(page: any): Idea | null {
  if (!page.properties) return null

  const properties = page.properties

  // 필드 추출
  const title =
    properties.Name?.title?.[0]?.plain_text || '제목 없음'
  const slug =
    properties.Slug?.rich_text?.[0]?.plain_text || ''
  const summary =
    properties['한줄 요약']?.rich_text?.[0]?.plain_text || ''
  const status =
    properties['상태']?.select?.name || 'draft'
  const category =
    properties.카테고리?.multi_select?.map((cat: any) => cat.name) || []

  // 커버 이미지
  let coverImage = undefined
  if (page.cover?.external?.url) {
    coverImage = { url: page.cover.external.url }
  } else if (page.cover?.file?.url) {
    coverImage = { url: page.cover.file.url }
  }

  return {
    id: page.id,
    slug,
    title,
    summary,
    category,
    status: status as 'draft' | 'published' | 'archived',
    coverImage,
    createdAt: new Date(page.created_time),
  }
}

/**
 * 게시된 모든 아이디어 조회 (최신순)
 */
export async function getIdeas(): Promise<Idea[]> {
  // Notion 미연동 시 샘플 데이터 반환
  if (!isNotionConfigured) {
    return SAMPLE_IDEAS
  }

  try {
    const response = await notionClient!.databases.query({
      database_id: databaseId!,
      filter: {
        property: '상태',
        select: {
          equals: 'published',
        },
      },
      sorts: [
        {
          property: '작성일',
          direction: 'descending',
        },
      ],
    })

    return response.results
      .map(mapNotionToIdea)
      .filter((idea): idea is Idea => idea !== null)
  } catch (error) {
    console.error('Failed to fetch ideas from Notion:', error)
    // 에러 시에도 샘플 데이터로 fallback
    return SAMPLE_IDEAS
  }
}

/**
 * Slug로 특정 아이디어 조회
 */
export async function getIdeaBySlug(slug: string): Promise<Idea | null> {
  // Notion 미연동 시 샘플 데이터에서 찾기
  if (!isNotionConfigured) {
    return SAMPLE_IDEAS.find((idea) => idea.slug === slug) || null
  }

  try {
    const response = await notionClient!.databases.query({
      database_id: databaseId!,
      filter: {
        and: [
          {
            property: 'Slug',
            rich_text: {
              equals: slug,
            },
          },
          {
            property: '상태',
            select: {
              equals: 'published',
            },
          },
        ],
      },
    })

    if (response.results.length === 0) return null

    return mapNotionToIdea(response.results[0])
  } catch (error) {
    console.error(`Failed to fetch idea ${slug} from Notion:`, error)
    // 에러 시 샘플에서 찾기
    return SAMPLE_IDEAS.find((idea) => idea.slug === slug) || null
  }
}

/**
 * 카테고리별 아이디어 조회
 */
export async function getIdeasByCategory(
  category: string
): Promise<Idea[]> {
  // Notion 미연동 시 샘플 데이터에서 필터
  if (!isNotionConfigured) {
    return SAMPLE_IDEAS.filter((idea) =>
      idea.category.includes(category)
    )
  }

  try {
    const response = await notionClient!.databases.query({
      database_id: databaseId!,
      filter: {
        and: [
          {
            property: '카테고리',
            multi_select: {
              contains: category,
            },
          },
          {
            property: '상태',
            select: {
              equals: 'published',
            },
          },
        ],
      },
      sorts: [
        {
          property: '작성일',
          direction: 'descending',
        },
      ],
    })

    return response.results
      .map(mapNotionToIdea)
      .filter((idea): idea is Idea => idea !== null)
  } catch (error) {
    console.error(
      `Failed to fetch ideas for category ${category} from Notion:`,
      error
    )
    // 에러 시 샘플에서 필터
    return SAMPLE_IDEAS.filter((idea) =>
      idea.category.includes(category)
    )
  }
}

/**
 * Notion 연동 상태 확인
 */
export function isNotionConnected(): boolean {
  return isNotionConfigured
}
