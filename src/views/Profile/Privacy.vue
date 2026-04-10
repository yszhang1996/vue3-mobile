<template>
  <div class="privacy-page">
    <van-nav-bar title="隐私政策" left-arrow @click-back="$router.back()" />
    <div class="privacy-content" v-html="privacyContent" />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

const privacyContent = ref('')

const fetchPrivacy = async () => {
  const res = await fetch('/api/privacy')
  const data = await res.json()
  privacyContent.value = data.data.content
}

onMounted(() => {
  fetchPrivacy()
})
</script>

<style scoped lang="less">
.privacy-page {
  background-color: var(--bg-color);
  min-height: 100vh;
}

.privacy-content {
  padding: 16px;
  color: var(--text-color);
  line-height: 1.8;

  h2 {
    font-size: 18px;
    margin: 16px 0 8px;
  }

  h3 {
    font-size: 16px;
    margin: 12px 0 6px;
  }

  p {
    margin: 8px 0;
    font-size: 14px;
  }
}
</style>
