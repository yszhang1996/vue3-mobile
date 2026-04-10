<template>
  <div class="privacy-page">
    <!-- 导航栏 -->
    <van-nav-bar
      title="隐私政策"
      left-arrow
      @click-left="goBack"
      fixed
      placeholder
    />

    <!-- 隐私政策内容 -->
    <div class="privacy-content">
      <div class="markdown-body" v-html="renderedContent"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { getPrivacyPolicy } from '@/api/user'

const router = useRouter()
const content = ref('')

// 简单的Markdown渲染
const renderedContent = computed(() => {
  if (!content.value) return ''
  
  return content.value
    .replace(/^# (.*$)/gim, '<h1>$1</h1>')
    .replace(/^## (.*$)/gim, '<h2>$1</h2>')
    .replace(/^### (.*$)/gim, '<h3>$1</h3>')
    .replace(/\*\*(.*)\*\*/gim, '<strong>$1</strong>')
    .replace(/\*(.*)\*/gim, '<em>$1</em>')
    .replace(/- (.*$)/gim, '<li>$1</li>')
    .replace(/\n/gim, '<br>')
}
)

const loadPrivacyPolicy = async () => {
  try {
    content.value = await getPrivacyPolicy()
  } catch (error) {
    content.value = '# 隐私政策\n\n加载失败，请稍后重试。'
  }
}

const goBack = () => {
  router.back()
}

onMounted(() => {
  loadPrivacyPolicy()
})
</script>

<style scoped lang="less">
.privacy-page {
  min-height: 100vh;
  background-color: var(--van-background-2);
}

.privacy-content {
  padding: 16px;

  .markdown-body {
    line-height: 1.8;
    color: var(--van-text-color);

    h1 {
      font-size: 22px;
      font-weight: bold;
      margin: 0 0 20px;
      color: var(--van-text-color);
    }

    h2 {
      font-size: 18px;
      font-weight: bold;
      margin: 24px 0 12px;
      color: var(--van-text-color);
    }

    h3 {
      font-size: 16px;
      font-weight: bold;
      margin: 16px 0 8px;
      color: var(--van-text-color);
    }

    strong {
      font-weight: bold;
    }

    em {
      font-style: italic;
    }

    li {
      margin: 8px 0;
      padding-left: 20px;
      position: relative;

      &::before {
        content: '•';
        position: absolute;
        left: 0;
        color: var(--van-text-color-2);
      }
    }

    br {
      display: block;
      margin: 8px 0;
    }
  }
}
</style>
