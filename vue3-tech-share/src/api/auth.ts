import request from '@/utils/request'
import type { LoginParams, User } from '@/types'

interface LoginResponse {
  token: string
  user: User
}

export const login = (params: LoginParams): Promise<LoginResponse> => {
  return request.post('/api/login', params)
}

export const getUserInfo = (): Promise<User> => {
  return request.get('/api/user/info')
}
