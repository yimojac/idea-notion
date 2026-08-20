import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: '아이디어랩',
    short_name: '아이디어랩',
    description: '창업 아이디어 검증 플랫폼',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait-primary',
    background_color: '#ffffff',
    theme_color: '#000000',
    icons: [],
    categories: ['productivity', 'business'],
    prefer_related_applications: false,
  }
}
