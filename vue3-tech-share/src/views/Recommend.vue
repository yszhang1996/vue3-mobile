<template>
  <div class="recommend-page">
    <!-- 顶部标题 -->
    <div class="header">
      <h2 class="page-title">推荐</h2>
    </div>

    <!-- 瀑布流列表 -->
    <div class="waterfall-container" ref="containerRef">
      <div class="waterfall-column" v-for="(column, colIndex) in columns" :key="colIndex">
        <div
          v-for="article in column"
          :key="article.id"
          class="article-card"
          @click="handleArticleClick(article)"
        >
          <div class="card-image">
            <van-image
              :src="article.cover"
              :alt="article.title"
              loading="lazy"
              fit="cover"
              class="article-cover"
            >
              <template #loading>
                <div class="image-placeholder">
                  <van-loading type="spinner" size="24" />
                </div>
              </template>
              <template #error>
                <div class="image-error">
                  <van-icon name="photo-fail" size="24" />
                </div>
              </template>
            </van-image>
          </div>
          <div class="card-content">
            <h3 class="article-title">{{ article.title }}</h3>
            <div class="article-meta">
              <div class="author">
                <img :src="article.authorAvatar" :alt="article.author" class="author-avatar" />
                <span class="author-name">{{ article.author }}</span>
              </div>
              <div
                class="like-btn"
                :class="{ liked: article.isLiked }"
                @click.stop="handleLike(article)"
              >
                <van-icon :name="article.isLiked ? 'like' : 'like-o'" />
                <span class="like-count">{{ formatLikes(article.likes) }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 加载更多 -->
    <div class="load-more" v-if="loading">
      <van-loading type="spinner" size="24px" />
      <span>加载中...</span>
    </div>

    <div class="no-more" v-else-if="!hasMore">
      <span>没有更多了</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { showToast } from 'vant'
import { getArticles, likeArticle } from '@/api/article'
import type { Article } from '@/types'

const containerRef = ref<HTMLElement>()
const articles = ref<Article[]>([])
const columns = ref<Article[][]>([[], []])
const loading = ref(false)
const hasMore = ref(true)
const page = ref(1)
const pageSize = 10

// 格式化点赞数
const formatLikes = (likes: number): string => {
  if (likes >= 10000) {
    return (likes / 10000).toFixed(1) + 'w'
  }
  if (likes >= 1000) {
    return (likes / 1000).toFixed(1) + 'k'
  }
  return likes.toString()
}

// 分配文章到瀑布流列
const distributeArticles = (newArticles: Article[]) => {
  const colHeights = [0, 0]
  
  newArticles.forEach((article) => {
    // 找到高度最小的列
    const minColIndex = colHeights[0] <= colHeights[1] ? 0 : 1
    columns.value[minColIndex].push(article)
    // 估算高度（图片高度 + 内容高度）
    const imgHeight = 150 + Math.random() * 100
    colHeights[minColIndex] += imgHeight + 100
  })
}

// 加载文章列表
const loadArticles = async () => {
  if (loading.value || !hasMore.value) return
  
  loading.value = true
  try {
    const res = await getArticles(page.value, pageSize)
    if (res.list.length === 0) {
      hasMore.value = false
    } else {
      articles.value.push(...res.list)
      distributeArticles(res.list)
      page.value++
      hasMore.value = res.list.length === pageSize && articles.value.length < res.total
    }
  } catch (error) {
    showToast('加载失败')
  } finally {
    loading.value = false
  }
}

// 点赞
const handleLike = async (article: Article) => {
  try {
    const newIsLiked = !article.isLiked
    const res = await likeArticle(article.id, newIsLiked)
    article.isLiked = res.isLiked
    article.likes = res.likes
    showToast(newIsLiked ? '点赞成功' : '取消点赞')
  } catch (error) {
    showToast('操作失败')
  }
}

// 点击文章
const handleArticleClick = (article: Article) => {
  showToast(`查看文章: ${article.title}`)
}

// 滚动加载
const handleScroll = () => {
  const scrollTop = window.scrollY || document.documentElement.scrollTop
  const windowHeight = window.innerHeight
  const documentHeight = document.documentElement.scrollHeight
  
  if (scrollTop + windowHeight >= documentHeight - 100) {
    loadArticles()
  }
}

onMounted(() => {
  loadArticles()
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped lang="less">
.recommend-page {
  min-height: 100vh;
  background-color: var(--van-background-2);
  padding-bottom: 20px;
}

.header {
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

.waterfall-container {
  display: flex;
  gap: 10px;
  padding: 0 10px;
}

.waterfall-column {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.article-card {
  background-color: var(--van-background-2);
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  cursor: pointer;
  transition: transform 0.2s;

  &:active {
    transform: scale(0.98);
  }

  .card-image {
    width: 100%;
    min-height: 200px;
    background-color: var(--van-gray-2);
    overflow: hidden;
    position: relative;

    .article-cover {
      width: 100%;
      height: auto;
      display: block;
    }

    .image-placeholder,
    .image-error {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      background-color: var(--van-gray-2);
      color: var(--van-text-color-3);
    }

    :deep(.van-image__img) {
      width: 100%;
      height: auto;
      display: block;
    }
  }

  .card-content {
    padding: 12px;

    .article-title {
      font-size: 14px;
      font-weight: 500;
      line-height: 1.5;
      margin: 0 0 10px;
      color: var(--van-text-color);
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .article-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;

      .author {
        display: flex;
        align-items: center;
        gap: 6px;

        .author-avatar {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          object-fit: cover;
        }

        .author-name {
          font-size: 12px;
          color: var(--van-text-color-2);
        }
      }

      .like-btn {
        display: flex;
        align-items: center;
        gap: 4px;
        padding: 4px 8px;
        border-radius: 12px;
        cursor: pointer;
        transition: all 0.2s;

        .van-icon {
          font-size: 16px;
          color: var(--van-text-color-3);
        }

        .like-count {
          font-size: 12px;
          color: var(--van-text-color-3);
        }

        &.liked {
          .van-icon {
            color: #ee0a24;
          }
          .like-count {
            color: #ee0a24;
          }
        }

        &:active {
          background-color: rgba(238, 10, 36, 0.1);
        }
      }
    }
  }
}

.load-more,
.no-more {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 20px;
  color: var(--van-text-color-3);
  font-size: 14px;
}
</style>
