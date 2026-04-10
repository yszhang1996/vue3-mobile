import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

type Theme = 'light' | 'dark'

export const useThemeStore = defineStore('theme', () => {
  // State
  const theme = ref<Theme>((localStorage.getItem('theme') as Theme) || 'light')

  // 监听主题变化并应用到文档
  watch(
    theme,
    (newTheme) => {
      localStorage.setItem('theme', newTheme)
      const html = document.documentElement
      if (newTheme === 'dark') {
        html.classList.add('dark')
      } else {
        html.classList.remove('dark')
      }
    },
    { immediate: true }
  )

  // Actions
  const toggleTheme = () => {
    theme.value = theme.value === 'light' ? 'dark' : 'light'
  }

  const setTheme = (newTheme: Theme) => {
    theme.value = newTheme
  }

  return {
    theme,
    toggleTheme,
    setTheme,
  }
})
