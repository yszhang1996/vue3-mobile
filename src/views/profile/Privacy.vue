<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { api } from '@/api'
import type { PrivacyPolicy } from '@/types'

const privacyPolicy = ref<PrivacyPolicy | null>(null)
const loading = ref(true)

const fetchPrivacy = async () => {
  try {
    privacyPolicy.value = await api.getPrivacyPolicy()
  } catch (error) {
    console.error('获取隐私政策失败', error)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchPrivacy()
})
</script>

<template>
  <div class="privacy-page bg-gray-100 dark:bg-gray-900 min-h-screen">
    <van-nav-bar
      title="隐私政策"
      left-arrow
      fixed
      placeholder
      @click-left="$router.back()"
    />

    <div class="p-4">
      <van-loading v-if="loading" class="py-8" />

      <div v-else class="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm">
        <h1 class="text-lg font-bold text-gray-800 dark:text-white mb-2">
          {{ privacyPolicy?.title }}
        </h1>
        <p class="text-xs text-gray-400 mb-4">
          更新时间：{{ privacyPolicy?.updateTime }}
        </p>
        <div
          class="privacy-content text-sm text-gray-600 dark:text-gray-300 leading-relaxed"
          v-html="privacyPolicy?.content"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.privacy-content :deep(h3) {
  font-size: 1rem;
  font-weight: 600;
  margin-top: 1rem;
  margin-bottom: 0.5rem;
  color: #1f2937;
}

:global(.dark) .privacy-content :deep(h3) {
  color: #f3f4f6;
}

.privacy-content :deep(p) {
  margin-bottom: 0.75rem;
  text-indent: 2em;
}

.privacy-content :deep(ul) {
  padding-left: 2rem;
  margin-bottom: 0.75rem;
}

.privacy-content :deep(li) {
  margin-bottom: 0.25rem;
  list-style-type: disc;
}
</style>
