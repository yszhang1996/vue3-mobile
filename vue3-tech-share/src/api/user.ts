import request from '@/utils/request'
import type { User } from '@/types'

export const getUserInfo = (): Promise<User> => {
  return request.get('/api/user/info')
}

export const getPrivacyPolicy = (): Promise<string> => {
  return request.get('/api/privacy')
}
