<template>
  <div class="article-card">
    <img class="article-image" :src="article.image" :alt="article.title" />
    <h3 class="article-title">{{ article.title }}</h3>
    <div class="article-footer">
      <span class="author">{{ article.author }}</span>
      <div class="like-section" @click="$emit('like', article.id)">
        <van-icon :name="article.isLiked ? 'heart-fill' : 'heart-o'" :color="article.isLiked ? '#ff4d4f' : '#999'" size="16" />
        <span class="like-count">{{ article.likes }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Article } from '@/types'

defineProps<{
  article: Article
}>()

defineEmits<{
  like: [id: number]
}>()
</script>

<style scoped lang="less">
.article-card {
  background: var(--card-bg);
  border-radius: 12px;
  overflow: hidden;
  padding-bottom: 12px;
}

.article-image {
  width: 100%;
  display: block;
}

.article-title {
  font-size: 14px;
  font-weight: 500;
  line-height: 1.5;
  color: var(--text-color);
  padding: 10px 12px 8px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.article-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 12px;
  font-size: 12px;

  .author {
    color: #999;
  }

  .like-section {
    display: flex;
    align-items: center;
    gap: 4px;
    cursor: pointer;
    user-select: none;

    .like-count {
      color: #999;
    }
  }
}
</style>
