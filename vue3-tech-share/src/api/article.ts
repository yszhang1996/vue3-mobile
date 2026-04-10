import request from '@/utils/request'
import type { Article, HotArticle } from '@/types'

interface ArticleListResponse {
  list: Article[]
  total: number
  page: number
  size: number
}

export const getHotArticles = (): Promise<HotArticle[]> => {
  return request.get('/api/articles/hot')
}

export const getArticles = (page = 1, size = 10): Promise<ArticleListResponse> => {
  return request.get(`/api/articles?page=${page}&size=${size}`)
}

export const likeArticle = (id: string, isLiked: boolean): Promise<{ isLiked: boolean; likes: number }> => {
  return request.post('/api/articles/like', { id, isLiked })
}
