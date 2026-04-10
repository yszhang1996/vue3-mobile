import { defineStore } from 'pinia'

type ThemeType = 'light' | 'dark'

interface ThemeState {
  theme: ThemeType
}

export const useThemeStore = defineStore('theme', {
  state: (): ThemeState => ({
    theme: (localStorage.getItem('theme') as ThemeType) || 'light',
  }),

  actions: {
    toggleTheme() {
      this.theme = this.theme === 'light' ? 'dark' : 'light'
      this.applyTheme()
      localStorage.setItem('theme', this.theme)
    },

    initTheme() {
      this.applyTheme()
    },

    applyTheme() {
      if (this.theme === 'dark') {
        document.documentElement.classList.add('dark')
      } else {
        document.documentElement.classList.remove('dark')
      }
    },
  },

  getters: {
    isDark: (state) => state.theme === 'dark',
  },
})
