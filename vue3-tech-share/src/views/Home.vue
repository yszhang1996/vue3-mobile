<template>
  <div class="home-page">
    <!-- 顶部主题切换 -->
    <div class="header">
      <div class="header-left">
        <h2 class="page-title">前端技术分享</h2>
      </div>
      <div class="header-right">
        <van-button
          round
          size="small"
          :icon="themeStore.theme === 'dark' ? 'sun-o' : 'moon-o'"
          @click="themeStore.toggleTheme"
        >
          {{ themeStore.theme === 'dark' ? '浅色' : '深色' }}
        </van-button>
      </div>
    </div>

    <!-- 间距 -->
    <div class="spacer"></div>

    <!-- 轮播图 -->
    <div class="carousel-section">
      <van-swipe class="carousel" :autoplay="3000" indicator-color="white">
        <van-swipe-item v-for="article in hotArticles" :key="article.id">
          <div class="carousel-item" @click="handleArticleClick(article)">
            <img :src="article.cover" :alt="article.title" />
            <div class="carousel-overlay">
              <h3 class="carousel-title">{{ article.title }}</h3>
              <p class="carousel-summary">{{ article.summary }}</p>
            </div>
          </div>
        </van-swipe-item>
      </van-swipe>
    </div>

    <!-- 技术分类 -->
    <div class="tech-categories">
      <h3 class="section-title">热门技术</h3>
      <div class="category-grid">
        <div
          v-for="tech in techList"
          :key="tech.name"
          class="category-item"
          :style="{ backgroundColor: tech.color }"
          @click="handleTechClick(tech)"
        >
          <van-icon :name="tech.icon" size="24" />
          <span class="tech-name">{{ tech.name }}</span>
        </div>
      </div>
    </div>

    <!-- 最新动态 -->
    <div class="latest-news">
      <h3 class="section-title">最新动态</h3>
      <van-cell-group inset>
        <van-cell
          v-for="news in latestNews"
          :key="news.id"
          :title="news.title"
          :label="news.time"
          is-link
          @click="handleNewsClick(news)"
        >
          <template #icon>
            <div class="news-icon" :style="{ backgroundColor: news.color }">
              <van-icon :name="news.icon" />
            </div>
          </template>
        </van-cell>
      </van-cell-group>
    </div>

    <!-- 推荐作者 -->
    <div class="recommended-authors">
      <h3 class="section-title">推荐作者</h3>
      <div class="author-list">
        <div
          v-for="author in recommendedAuthors"
          :key="author.id"
          class="author-card"
          @click="handleAuthorClick(author)"
        >
          <van-image
            round
            width="60"
            height="60"
            :src="author.avatar"
          />
          <span class="author-name">{{ author.name }}</span>
          <span class="author-bio">{{ author.bio }}</span>
        </div>
      </div>
    </div>

    <!-- 填充内容 -->
    <div class="more-content">
      <h3 class="section-title">精选专栏</h3>
      <div class="column-list">
        <div
          v-for="column in columns"
          :key="column.id"
          class="column-card"
          @click="handleColumnClick(column)"
        >
          <img :src="column.cover" :alt="column.title" />
          <div class="column-info">
            <h4>{{ column.title }}</h4>
            <p>{{ column.description }}</p>
            <div class="column-meta">
              <span>{{ column.articleCount }}篇文章</span>
              <span>{{ column.followers }}人关注</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { showToast } from 'vant'
import { useThemeStore } from '@/stores/theme'
import { getHotArticles } from '@/api/article'
import type { HotArticle } from '@/types'

const themeStore = useThemeStore()
const hotArticles = ref<HotArticle[]>([])

const techList = [
  { name: 'Vue3', icon: 'circle', color: '#42b883' },
  { name: 'React', icon: 'ellipsis', color: '#61dafb' },
  { name: 'TypeScript', icon: 'label-o', color: '#3178c6' },
  { name: 'Vite', icon: 'lightning-o', color: '#646cff' },
  { name: 'Node.js', icon: 'server-o', color: '#339933' },
  { name: 'CSS3', icon: 'brush-o', color: '#264de4' },
  { name: 'Webpack', icon: 'cluster-o', color: '#8dd6f9' },
  { name: 'Git', icon: 'branch', color: '#f05032' },
]

const latestNews = [
  { id: 1, title: 'Vue 3.5 正式发布，性能提升显著', time: '2小时前', icon: 'bullhorn-o', color: '#42b883' },
  { id: 2, title: 'TypeScript 5.5 新特性解读', time: '5小时前', icon: 'newspaper-o', color: '#3178c6' },
  { id: 3, title: '前端性能优化最佳实践', time: '1天前', icon: 'chart-trending-o', color: '#ff6b6b' },
  { id: 4, title: 'React Server Components 详解', time: '2天前', icon: 'description', color: '#61dafb' },
]

const recommendedAuthors = [
  { id: 1, name: '尤雨溪', bio: 'Vue.js作者', avatar: 'https://picsum.photos/60/60?random=1' },
  { id: 2, name: '技术胖', bio: '全栈开发者', avatar: 'https://picsum.photos/60/60?random=2' },
  { id: 3, name: '阮一峰', bio: '技术博主', avatar: 'https://picsum.photos/60/60?random=3' },
  { id: 4, name: '大漠', bio: 'CSS专家', avatar: 'https://picsum.photos/60/60?random=4' },
  { id: 5, name: '张鑫旭', bio: '前端大牛', avatar: 'https://picsum.photos/60/60?random=5' },
]

const columns = [
  { id: 1, title: 'Vue3源码解析', description: '深入剖析Vue3核心原理', cover: 'https://picsum.photos/300/150?random=col1', articleCount: 24, followers: 3456 },
  { id: 2, title: 'React进阶之路', description: '从入门到精通的React学习指南', cover: 'https://picsum.photos/300/150?random=col2', articleCount: 36, followers: 5678 },
  { id: 3, title: 'TypeScript实战', description: '大型项目TS应用实践', cover: 'https://picsum.photos/300/150?random=col3', articleCount: 18, followers: 2345 },
  { id: 4, title: '前端工程化', description: '现代化前端工具链详解', cover: 'https://picsum.photos/300/150?random=col4', articleCount: 42, followers: 7890 },
]

const loadHotArticles = async () => {
  try {
    hotArticles.value = await getHotArticles()
  } catch (error) {
    console.error('获取热门文章失败', error)
  }
}

const handleArticleClick = (article: HotArticle) => {
  showToast(`查看文章: ${article.title}`)
}

const handleTechClick = (tech: typeof techList[0]) => {
  showToast(`查看${tech.name}相关文章`)
}

const handleNewsClick = (news: typeof latestNews[0]) => {
  showToast(`查看: ${news.title}`)
}

const handleAuthorClick = (author: typeof recommendedAuthors[0]) => {
  showToast(`查看作者: ${author.name}`)
}

const handleColumnClick = (column: typeof columns[0]) => {
  showToast(`查看专栏: ${column.title}`)
}

onMounted(() => {
  loadHotArticles()
})
</script>

<style scoped lang="less">
.home-page {
  min-height: 100vh;
  background-color: var(--van-background-2);
  padding-bottom: 20px;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background-color: var(--van-background-2);
  position: sticky;
  top: 0;
  z-index: 100;

  .page-title {
    font-size: 18px;
    font-weight: bold;
    margin: 0;
    color: var(--van-text-color);
  }
}

.spacer {
  height: 20px;
}

.carousel-section {
  padding: 0 16px;
  margin-bottom: 20px;

  .carousel {
    border-radius: 12px;
    overflow: hidden;
    height: 180px;

    .carousel-item {
      position: relative;
      height: 100%;
      cursor: pointer;

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      .carousel-overlay {
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        padding: 20px 16px 16px;
        background: linear-gradient(transparent, rgba(0, 0, 0, 0.7));
        color: #fff;

        .carousel-title {
          font-size: 16px;
          font-weight: bold;
          margin: 0 0 6px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .carousel-summary {
          font-size: 12px;
          margin: 0;
          opacity: 0.9;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
      }
    }
  }
}

.section-title {
  font-size: 16px;
  font-weight: bold;
  margin: 0 0 12px;
  padding: 0 16px;
  color: var(--van-text-color);
}

.tech-categories {
  margin-bottom: 20px;

  .category-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 12px;
    padding: 0 16px;

    .category-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 16px 8px;
      border-radius: 12px;
      color: #fff;
      cursor: pointer;
      transition: transform 0.2s;

      &:active {
        transform: scale(0.95);
      }

      .tech-name {
        font-size: 12px;
        margin-top: 8px;
      }
    }
  }
}

.latest-news {
  margin-bottom: 20px;

  .news-icon {
    width: 40px;
    height: 40px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    margin-right: 12px;
  }
}

.recommended-authors {
  margin-bottom: 20px;

  .author-list {
    display: flex;
    gap: 16px;
    padding: 0 16px;
    overflow-x: auto;

    .author-card {
      display: flex;
      flex-direction: column;
      align-items: center;
      min-width: 80px;
      cursor: pointer;

      .author-name {
        font-size: 13px;
        font-weight: 500;
        margin-top: 8px;
        color: var(--van-text-color);
      }

      .author-bio {
        font-size: 11px;
        color: var(--van-text-color-2);
        margin-top: 2px;
      }
    }
  }
}

.more-content {
  .column-list {
    padding: 0 16px;

    .column-card {
      background-color: var(--van-background-2);
      border-radius: 12px;
      overflow: hidden;
      margin-bottom: 12px;
      cursor: pointer;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);

      img {
        width: 100%;
        height: 120px;
        object-fit: cover;
      }

      .column-info {
        padding: 12px;

        h4 {
          font-size: 15px;
          font-weight: bold;
          margin: 0 0 6px;
          color: var(--van-text-color);
        }

        p {
          font-size: 13px;
          color: var(--van-text-color-2);
          margin: 0 0 10px;
        }

        .column-meta {
          display: flex;
          gap: 16px;
          font-size: 12px;
          color: var(--van-text-color-3);
        }
      }
    }
  }
}
</style>
