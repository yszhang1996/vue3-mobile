<template>
  <div class="home-page">
    <div class="theme-switch">
      <span class="switch-label">{{ isDark ? '深色' : '浅色' }}模式</span>
      <van-switch v-model="isDark" size="24" @change="toggleTheme" />
    </div>
    <div class="spacer"></div>
    <van-swipe class="banner" :autoplay="3000" indicator-color="#fff">
      <van-swipe-item v-for="item in banners" :key="item.id">
        <img :src="item.image" :alt="item.title" />
      </van-swipe-item>
    </van-swipe>
    <div class="section-title">热门分类</div>
    <div class="category-grid">
      <div class="category-item" v-for="cat in categories" :key="cat.name">
        <div class="cat-icon" :style="{ background: cat.color }">
          <span>{{ cat.icon }}</span>
        </div>
        <span>{{ cat.name }}</span>
      </div>
    </div>
    <div class="section-title">精选文章</div>
    <div class="article-list">
      <div class="article-card" v-for="i in 6" :key="i">
        <div class="article-image" :style="{ background: colors[i % 5] }">
          <span>技术</span>
        </div>
        <div class="article-info">
          <h3>{{ articles[(i - 1) % articles.length] }}</h3>
          <div class="article-meta">
            <span>{{ authors[i % authors.length] }}</span>
            <span class="likes">❤ {{ 100 + i * 50 }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useThemeStore } from '@/stores/theme'
import type { Banner } from '@/types'

const themeStore = useThemeStore()
const isDark = ref(themeStore.isDark)
const banners = ref<Banner[]>([])
const toggleTheme = () => themeStore.toggleTheme()

const categories = [
  { name: 'Vue', icon: 'V', color: '#4FC08D' },
  { name: 'React', icon: 'R', color: '#61DAFB' },
  { name: 'TS', icon: 'T', color: '#3178C6' },
  { name: '工程化', icon: '⚙', color: '#FF6384' },
  { name: '性能', icon: '⚡', color: '#FFCE56' },
  { name: '面试', icon: '📝', color: '#36A2EB' },
  { name: 'Node', icon: 'N', color: '#68A063' },
  { name: '更多', icon: '+', color: '#9966FF' }
]

const colors = ['#4FC08D', '#61DAFB', '#3178C6', '#FF6384', '#FFCE56']

const articles = [
  'Vue3组合式API最佳实践',
  'TypeScript类型系统深度解析',
  'Webpack5模块联邦实战',
  '前端性能优化完全指南',
  'React Hooks工作原理',
  '微前端架构落地经验'
]

const authors = ['尤雨溪', 'Dan Abramov', '阮一峰', '张鑫旭', 'winter', '贺师俊']

const fetchBanners = async () => {
  const res = await fetch('/api/banners')
  const data = await res.json()
  banners.value = data.data
}

onMounted(() => {
  fetchBanners()
})
</script>

<style scoped lang="less">
.home-page {
  padding: 16px;
  background-color: var(--bg-color);
  min-height: 100%;
}

.theme-switch {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;

  .switch-label {
    font-size: 14px;
    color: var(--text-color);
  }
}

.spacer {
  height: 20px;
}

.banner {
  border-radius: 12px;
  overflow: hidden;
  margin-bottom: 24px;

  img {
    width: 100%;
    height: 200px;
    object-fit: cover;
  }
}

.section-title {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 16px;
  color: var(--text-color);
}

.category-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 24px;

  .category-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    font-size: 12px;
    color: var(--text-color);

    .cat-icon {
      width: 48px;
      height: 48px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #fff;
      font-size: 20px;
      font-weight: 600;
    }
  }
}

.article-list {
  display: flex;
  flex-direction: column;
  gap: 12px;

  .article-card {
    display: flex;
    gap: 12px;
    padding: 12px;
    background: var(--card-bg);
    border-radius: 12px;

    .article-image {
      width: 80px;
      height: 80px;
      border-radius: 8px;
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #fff;
      font-size: 14px;
    }

    .article-info {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: space-between;

      h3 {
        font-size: 14px;
        font-weight: 500;
        color: var(--text-color);
        line-height: 1.4;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }

      .article-meta {
        display: flex;
        justify-content: space-between;
        font-size: 12px;
        color: #999;

        .likes {
          color: #f44;
        }
      }
    }
  }
}
</style>
