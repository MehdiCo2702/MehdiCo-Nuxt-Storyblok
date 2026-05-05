import { defineStore } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

export const useThemeStore = defineStore('theme', {
  state: () => ({
    current: 'corporate'
  }),
  persist: true,
  actions: {
    setTheme(theme: 'corporate' | 'dark') {
      this.current = theme
    },
    toggleTheme() {
      this.current = this.current === 'corporate' ? 'dark' : 'corporate'
    }
  },
  getters: {
    isDark(): boolean {
      return this.current === 'dark' ? true : false
    },
  },
})