<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useThemeStore } from '@/stores/theme'
import { api } from '@/api'
import type { BannerArticle, Article } from '@/types'

const themeStore = useThemeStore()
const bannerList = ref<BannerArticle[]>([])
const hotArticles = ref<Article[]>([])
const loading = ref(true)

const fetchBanner = async () => {
  try {
    bannerList.value = await api.getBannerArticles()
  } catch (error) {
    console.error('获取轮播图失败', error)
  }
}

const fetchHotArticles = async () => {
  try {
    const { list } = await api.getArticles(1, 6)
    hotArticles.value = list
  } catch (error) {
    console.error('获取热门文章失败', error)
  } finally {
    loading.value = false
  }
}

const toggleTheme = () => {
  themeStore.toggleTheme()
}

onMounted(() => {
  fetchBanner()
  fetchHotArticles()
})
</script>

<template>
  <div class="home-page bg-gray-100 dark:bg-gray-900 min-h-screen">
    <div class="header bg-white dark:bg-gray-800 px-4 py-3 flex items-center justify-between shadow-sm">
      <h1 class="text-lg font-bold text-gray-800 dark:text-white">前端技术分享</h1>
      <van-button
        size="small"
        :icon="themeStore.isDark ? 'sun-o' : 'moon-o'"
        @click="toggleTheme"
      >
        {{ themeStore.isDark ? '浅色' : '深色' }}
      </van-button>
    </div>

    <div class="h-5"></div>

    <div class="banner-section px-4">
      <van-swipe
        class="banner-swipe rounded-xl overflow-hidden"
        :autoplay="3000"
        indicator-color="white"
      >
        <van-swipe-item v-for="item in bannerList" :key="item.id">
          <div class="banner-item relative">
            <img :src="item.cover" :alt="item.title" class="w-full h-48 object-cover" />
            <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
              <h3 class="text-white text-sm font-medium line-clamp-2">{{ item.title }}</h3>
              <p class="text-white/70 text-xs mt-1">{{ item.author }}</p>
            </div>
          </div>
        </van-swipe-item>
      </van-swipe>
    </div>

    <div class="content-section mt-6 px-4">
      <div class="flex items-center justify-between mb-4">
        <h2 class="text-base font-bold text-gray-800 dark:text-white">热门文章</h2>
        <router-link to="/recommend" class="text-sm text-blue-500">
          查看更多
        </router-link>
      </div>

      <van-loading v-if="loading" class="py-8" />

      <div v-else class="grid grid-cols-2 gap-3">
        <div
          v-for="article in hotArticles"
          :key="article.id"
          class="article-card bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm"
        >
          <img
            :src="article.cover"
            :alt="article.title"
            class="w-full h-28 object-cover"
          />
          <div class="p-3">
            <h3 class="text-sm font-medium text-gray-800 dark:text-white line-clamp-2 h-10">
              {{ article.title }}
            </h3>
            <div class="flex items-center justify-between mt-2">
              <span class="text-xs text-gray-500 dark:text-gray-400 truncate max-w-20">
                {{ article.author }}
              </span>
              <div class="flex items-center text-xs text-gray-400">
                <van-icon name="like" class="mr-1" />
                {{ article.likes }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="tech-tags mt-6 px-4 pb-4">
      <h2 class="text-base font-bold text-gray-800 dark:text-white mb-4">技术标签</h2>
      <div class="flex flex-wrap gap-2">
        <van-tag
          v-for="tag in ['Vue3', 'React', 'TypeScript', 'Node.js', 'Vite', 'Pinia', 'Tailwind', 'UnoCSS']"
          :key="tag"
          type="primary"
          plain
          round
          size="medium"
        >
          {{ tag }}
        </van-tag>
      </div>
    </div>
  </div>
</template>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.banner-swipe {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.article-card {
  transition: transform 0.2s ease;
}

.article-card:active {
  transform: scale(0.98);
}
</style>
