<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { api } from '@/api'
import type { Article } from '@/types'
import { showToast } from 'vant'

const articles = ref<Article[]>([])
const loading = ref(false)
const finished = ref(false)
const page = ref(1)
const pageSize = 10

const leftColumn = ref<Article[]>([])
const rightColumn = ref<Article[]>([])

const distributeArticles = (list: Article[]) => {
  list.forEach((article, index) => {
    if (index % 2 === 0) {
      leftColumn.value.push(article)
    } else {
      rightColumn.value.push(article)
    }
  })
}

const onLoad = async () => {
  try {
    const { list, total } = await api.getArticles(page.value, pageSize)
    
    if (list.length > 0) {
      articles.value.push(...list)
      distributeArticles(list)
      page.value++
    }
    
    if (articles.value.length >= total) {
      finished.value = true
    }
  } catch (error) {
    showToast('加载失败')
  } finally {
    loading.value = false
  }
}

const handleLike = async (article: Article) => {
  try {
    const result = await api.likeArticle(article.id)
    article.isLiked = result.isLiked
    article.likes = result.likes
  } catch (error) {
    showToast('操作失败')
  }
}

onMounted(() => {
  onLoad()
})
</script>

<template>
  <div class="recommend-page bg-gray-100 dark:bg-gray-900 min-h-screen">
    <div class="header bg-white dark:bg-gray-800 px-4 py-3 shadow-sm">
      <h1 class="text-lg font-bold text-gray-800 dark:text-white text-center">推荐文章</h1>
    </div>

    <van-list
      v-model:loading="loading"
      :finished="finished"
      finished-text="没有更多了"
      @load="onLoad"
      class="px-3 pt-3"
    >
      <div class="waterfall flex gap-3">
        <div class="column flex-1 flex flex-col gap-3">
          <div
            v-for="article in leftColumn"
            :key="article.id"
            class="article-card bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm"
          >
            <img
              :src="article.cover"
              :alt="article.title"
              class="w-full object-cover"
              style="height: 140px"
            />
            <div class="p-3">
              <h3 class="text-sm font-medium text-gray-800 dark:text-white line-clamp-2 h-10">
                {{ article.title }}
              </h3>
              <div class="flex items-center justify-between mt-3">
                <span class="text-xs text-gray-500 dark:text-gray-400 truncate max-w-24">
                  {{ article.author }}
                </span>
                <div
                  class="flex items-center text-xs cursor-pointer"
                  :class="article.isLiked ? 'text-red-500' : 'text-gray-400'"
                  @click="handleLike(article)"
                >
                  <van-icon
                    :name="article.isLiked ? 'like' : 'like-o'"
                    :color="article.isLiked ? '#ee0a24' : '#9ca3af'"
                    class="mr-1"
                  />
                  {{ article.likes }}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="column flex-1 flex flex-col gap-3">
          <div
            v-for="article in rightColumn"
            :key="article.id"
            class="article-card bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm"
          >
            <img
              :src="article.cover"
              :alt="article.title"
              class="w-full object-cover"
              style="height: 160px"
            />
            <div class="p-3">
              <h3 class="text-sm font-medium text-gray-800 dark:text-white line-clamp-2 h-10">
                {{ article.title }}
              </h3>
              <div class="flex items-center justify-between mt-3">
                <span class="text-xs text-gray-500 dark:text-gray-400 truncate max-w-24">
                  {{ article.author }}
                </span>
                <div
                  class="flex items-center text-xs cursor-pointer"
                  :class="article.isLiked ? 'text-red-500' : 'text-gray-400'"
                  @click="handleLike(article)"
                >
                  <van-icon
                    :name="article.isLiked ? 'like' : 'like-o'"
                    :color="article.isLiked ? '#ee0a24' : '#9ca3af'"
                    class="mr-1"
                  />
                  {{ article.likes }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </van-list>
  </div>
</template>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.article-card {
  transition: transform 0.2s ease;
}

.article-card:active {
  transform: scale(0.98);
}
</style>
