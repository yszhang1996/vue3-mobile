<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { showConfirmDialog, showToast } from 'vant'

const router = useRouter()
const userStore = useUserStore()

const handleLogout = () => {
  showConfirmDialog({
    title: '提示',
    message: '确定要退出登录吗？',
  })
    .then(() => {
      userStore.logout()
      showToast('已退出登录')
      router.replace('/login')
    })
    .catch(() => {
      // 取消退出
    })
}

const menuItems = [
  { icon: 'user-o', title: '个人信息', path: '/user-info' },
  { icon: 'description-o', title: '隐私政策', path: '/privacy' },
  { icon: 'revoke', title: '退出登录', action: 'logout' },
]
</script>

<template>
  <div class="profile-page bg-gray-100 dark:bg-gray-900 min-h-screen">
    <div class="pt-150px flex flex-col items-center">
      <div class="avatar-wrapper">
        <van-image
          round
          width="80"
          height="80"
          :src="userStore.userInfo?.avatar"
          fit="cover"
        />
      </div>
      <h2 class="mt-4 text-lg font-bold text-gray-800 dark:text-white">
        {{ userStore.userInfo?.username || '用户' }}
      </h2>
      <p class="mt-2 text-sm text-gray-500 dark:text-gray-400 px-8 text-center">
        {{ userStore.userInfo?.signature || '这个人很懒，什么都没写' }}
      </p>
    </div>

    <div class="mt-8 mx-4">
      <van-cell-group inset>
        <van-cell
          v-for="item in menuItems"
          :key="item.title"
          :title="item.title"
          :icon="item.icon"
          is-link
          @click="item.action === 'logout' ? handleLogout() : router.push(item.path!)"
        />
      </van-cell-group>
    </div>
  </div>
</template>

<style scoped>
.pt-150px {
  padding-top: 150px;
}

.avatar-wrapper {
  position: relative;
}

.avatar-wrapper::after {
  content: '';
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  border: 3px solid #1989fa;
  opacity: 0.3;
}
</style>
