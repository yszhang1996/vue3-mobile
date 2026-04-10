import { mockService } from '@/mock'
import type { UserInfo, Article, BannerArticle, LoginParams, LoginResult, PrivacyPolicy } from '@/types'

export const api = {
  async login(params: LoginParams): Promise<LoginResult> {
    const res = mockService.login(params.username, params.password)
    return {
      success: res.code === 200,
      message: res.message,
      token: res.data?.token || '',
      userInfo: res.data?.userInfo || null,
    }
  },

  async getUserInfo(): Promise<UserInfo> {
    const res = mockService.getUserInfo()
    return res.data
  },

  async getArticles(page: number = 1, pageSize: number = 10): Promise<{ list: Article[]; total: number }> {
    const res = mockService.getArticles(page, pageSize)
    return res.data
  },

  async getBannerArticles(): Promise<BannerArticle[]> {
    const res = mockService.getBannerArticles()
    return res.data
  },

  async likeArticle(id: number): Promise<{ id: number; likes: number; isLiked: boolean }> {
    const res = mockService.likeArticle(id)
    if (!res.data) {
      return { id, likes: 0, isLiked: false }
    }
    return res.data
  },

  async getPrivacyPolicy(): Promise<PrivacyPolicy> {
    const res = mockService.getPrivacyPolicy()
    return res.data
  },
}
