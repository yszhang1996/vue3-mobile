export interface UserInfo {
  id: number
  username: string
  avatar: string
  signature: string
  email: string
  phone: string
  location: string
  company: string
  position: string
  github: string
  createTime: string
}

export interface Article {
  id: number
  title: string
  cover: string
  author: string
  authorId: number
  likes: number
  isLiked: boolean
  createTime: string
}

export interface BannerArticle {
  id: number
  title: string
  cover: string
  author: string
}

export interface LoginParams {
  username: string
  password: string
}

export interface LoginResult {
  success: boolean
  message: string
  token: string
  userInfo: UserInfo | null
}

export interface PrivacyPolicy {
  title: string
  content: string
  updateTime: string
}
