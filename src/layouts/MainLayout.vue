<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const activeTab = computed(() => {
  const path = route.path
  if (path.includes('/home')) return 0
  if (path.includes('/recommend')) return 1
  if (path.includes('/profile')) return 2
  return 0
})

const tabs = [
  { name: '首页', icon: 'wap-home-o', activeIcon: 'wap-home', path: '/home' },
  { name: '推荐', icon: 'apps-o', activeIcon: 'apps', path: '/recommend' },
  { name: '我的', icon: 'user-o', activeIcon: 'user', path: '/profile' },
]

const onChange = (index: number) => {
  router.push(tabs[index].path)
}
</script>

<template>
  <div class="main-layout">
    <div class="content-wrapper">
      <router-view />
    </div>
    <van-tabbar v-model="activeTab" @change="onChange" fixed safe-area-inset-bottom>
      <van-tabbar-item v-for="tab in tabs" :key="tab.path">
        <template #icon="props">
          <van-icon :name="props.active ? tab.activeIcon : tab.icon" />
        </template>
        {{ tab.name }}
      </van-tabbar-item>
    </van-tabbar>
  </div>
</template>

<style scoped>
.main-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.content-wrapper {
  flex: 1;
  padding-bottom: 50px;
  overflow-y: auto;
}
</style>
