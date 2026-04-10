export interface UserInfo {
  id: string
  username: string
  avatar: string
  signature: string
  email?: string
  phone?: string
  joinDate?: string
  articles?: number
  followers?: number
  following?: number
}

export interface Article {
  id: number
  title: string
  image: string
  author: string
  likes: number
  isLiked: boolean
}

export interface Banner {
  id: number
  title: string
  image: string
}
