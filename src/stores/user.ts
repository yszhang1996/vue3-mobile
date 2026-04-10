import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { UserInfo } from '@/types'

export const useUserStore = defineStore('user', () => {
  const isLoggedIn = ref(false)
  const userInfo = ref<UserInfo | null>(null)

  const login = (user: UserInfo) => {
    isLoggedIn.value = true
    userInfo.value = user
    localStorage.setItem('user', JSON.stringify(user))
  }

  const logout = () => {
    isLoggedIn.value = false
    userInfo.value = null
    localStorage.removeItem('user')
  }

  const initUser = () => {
    const saved = localStorage.getItem('user')
    if (saved) {
      userInfo.value = JSON.parse(saved)
      isLoggedIn.value = true
    }
  }

  return {
    isLoggedIn,
    userInfo,
    login,
    logout,
    initUser
  }
})
