<template>
  <div class="recommend-page">
    <van-pull-refresh v-model="refreshing" @refresh="onRefresh">
      <div class="waterfall-container">
        <div class="waterfall-column">
          <ArticleCard
            v-for="article in leftArticles"
            :key="article.id"
            :article="article"
            @like="handleLike"
          />
        </div>
        <div class="waterfall-column">
          <ArticleCard
            v-for="article in rightArticles"
            :key="article.id"
            :article="article"
            @like="handleLike"
          />
        </div>
      </div>
      <van-list
        v-model:loading="loading"
        :finished="finished"
        finished-text="没有更多了"
        @load="onLoad"
      />
    </van-pull-refresh>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import type { Article } from '@/types'
import ArticleCard from './ArticleCard.vue'

const articles = ref<Article[]>([])
const loading = ref(false)
const refreshing = ref(false)
const finished = ref(false)
const page = ref(1)

const leftArticles = computed(() => 
  articles.value.filter((_, i) => i % 2 === 0)
)
const rightArticles = computed(() => 
  articles.value.filter((_, i) => i % 2 === 1)
)

const fetchArticles = async () => {
  const res = await fetch(`/api/articles?page=${page.value}&pageSize=20`)
  const data = await res.json()
  return data.data.list
}

const onLoad = async () => {
  const newArticles = await fetchArticles()
  articles.value = [...articles.value, ...newArticles]
  loading.value = false
  page.value++
  if (articles.value.length >= 120) {
    finished.value = true
  }
}

const onRefresh = async () => {
  page.value = 1
  finished.value = false
  const newArticles = await fetchArticles()
  articles.value = newArticles
  refreshing.value = false
  page.value++
}

const handleLike = (id: number) => {
  const article = articles.value.find(a => a.id === id)
  if (article) {
    article.isLiked = !article.isLiked
    article.likes += article.isLiked ? 1 : -1
  }
}

onMounted(() => {
  onLoad()
})
</script>

<style scoped lang="less">
.recommend-page {
  padding: 12px;
  background-color: var(--bg-color);
  min-height: 100%;
}

.waterfall-container {
  display: flex;
  gap: 12px;
}

.waterfall-column {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
