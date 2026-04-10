<template>
  <div class="layout-page">
    <div class="page-content">
      <router-view v-slot="{ Component }">
        <keep-alive>
          <component :is="Component" />
        </keep-alive>
      </router-view>
    </div>
    
    <van-tabbar v-model="active" route class="bottom-nav">
      <van-tabbar-item to="/home" icon="home-o">首页</van-tabbar-item>
      <van-tabbar-item to="/recommend" icon="fire-o">推荐</van-tabbar-item>
      <van-tabbar-item to="/profile" icon="user-o">我的</van-tabbar-item>
    </van-tabbar>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const active = ref(0)

const routeMap: Record<string, number> = {
  '/home': 0,
  '/recommend': 1,
  '/profile': 2,
}

watch(
  () => route.path,
  (path) => {
    active.value = routeMap[path] ?? 0
  },
  { immediate: true }
)
</script>

<style scoped lang="less">
.layout-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: var(--van-background);
}

.page-content {
  flex: 1;
  overflow-y: auto;
  padding-bottom: 50px;
}

.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
}
</style>
