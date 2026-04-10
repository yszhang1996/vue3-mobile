<template>
  <div class="main-layout">
    <div class="page-content">
      <router-view />
    </div>
    <van-tabbar v-model="active" route>
      <van-tabbar-item icon="home-o" to="/home">首页</van-tabbar-item>
      <van-tabbar-item icon="fire-o" to="/recommend">推荐</van-tabbar-item>
      <van-tabbar-item icon="user-o" to="/profile">我的</van-tabbar-item>
    </van-tabbar>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const active = ref(0)

watch(() => route.path, (path) => {
  if (path === '/home') active.value = 0
  if (path === '/recommend') active.value = 1
  if (path === '/profile') active.value = 2
}, { immediate: true })
</script>

<style scoped lang="less">
.main-layout {
  height: 100vh;
  display: flex;
  flex-direction: column;
}

.page-content {
  flex: 1;
  overflow-y: auto;
  padding-bottom: 50px;
}
</style>
