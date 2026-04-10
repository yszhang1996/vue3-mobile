import { MockMethod } from 'vite-plugin-mock'
import { generateUserInfo, generateArticles, generateBannerArticles, generatePrivacyPolicy } from './data'

const articles = generateArticles(100)
const bannerArticles = generateBannerArticles(5)
const userInfo = generateUserInfo()
const privacyPolicy = generatePrivacyPolicy()

export default [
  {
    url: '/api/login',
    method: 'post',
    response: ({ body }: any) => {
      const { username, password } = body
      if (username && password) {
        return {
          code: 200,
          message: '登录成功',
          data: {
            token: 'mock-token-' + Date.now(),
            userInfo: {
              ...userInfo,
              username: username
            }
          }
        }
      }
      return {
        code: 400,
        message: '用户名或密码不能为空',
        data: null
      }
    }
  },
  {
    url: '/api/user/info',
    method: 'get',
    response: () => {
      return {
        code: 200,
        message: '获取成功',
        data: userInfo
      }
    }
  },
  {
    url: '/api/articles',
    method: 'get',
    response: ({ query }: any) => {
      const page = parseInt(query.page) || 1
      const pageSize = parseInt(query.pageSize) || 10
      const start = (page - 1) * pageSize
      const end = start + pageSize
      
      return {
        code: 200,
        message: '获取成功',
        data: {
          list: articles.slice(start, end),
          total: articles.length,
          page,
          pageSize
        }
      }
    }
  },
  {
    url: '/api/articles/banner',
    method: 'get',
    response: () => {
      return {
        code: 200,
        message: '获取成功',
        data: bannerArticles
      }
    }
  },
  {
    url: '/api/article/like',
    method: 'post',
    response: ({ body }: any) => {
      const { id } = body
      const article = articles.find(a => a.id === id)
      if (article) {
        if (!article.isLiked) {
          article.isLiked = true
          article.likes++
        } else {
          article.isLiked = false
          article.likes--
        }
        return {
          code: 200,
          message: '操作成功',
          data: {
            id: article.id,
            likes: article.likes,
            isLiked: article.isLiked
          }
        }
      }
      return {
        code: 404,
        message: '文章不存在',
        data: null
      }
    }
  },
  {
    url: '/api/privacy',
    method: 'get',
    response: () => {
      return {
        code: 200,
        message: '获取成功',
        data: privacyPolicy
      }
    }
  }
] as MockMethod[]
