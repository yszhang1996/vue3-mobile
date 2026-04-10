export interface User {
  id: string
  username: string
  nickname: string
  avatar: string
  bio: string
  email: string
  phone: string
  createTime: string
}

export interface Article {
  id: string
  title: string
  cover: string
  author: string
  authorAvatar: string
  likes: number
  isLiked: boolean
  createTime: string
}

export interface HotArticle {
  id: string
  title: string
  cover: string
  summary: string
}

export interface LoginParams {
  username: string
  password: string
}

export interface ApiResponse<T = unknown> {
  code: number
  message: string
  data: T
}
