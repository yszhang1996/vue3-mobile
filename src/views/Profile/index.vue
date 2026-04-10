<template>
  <div class="profile-page">
    <div class="profile-header">
      <van-image round width="80" height="80" :src="userInfo?.avatar" />
      <h2 class="username">{{ userInfo?.username }}</h2>
      <p class="signature">{{ userInfo?.signature }}</p>
    </div>
    <van-cell-group inset>
      <van-cell title="个人信息" is-link @click="$router.push('/user-info')" />
      <van-cell title="隐私政策" is-link @click="$router.push('/privacy')" />
      <van-cell title="退出登录" @click="handleLogout" />
    </van-cell-group>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { showConfirmDialog } from 'vant'
import { useUserStore } from '@/stores/user'
import type { UserInfo } from '@/types'

const router = useRouter()
const userStore = useUserStore()
const userInfo = ref<UserInfo | null>(null)

const fetchUserInfo = async () => {
  const res = await fetch('/api/user/info')
  const data = await res.json()
  userInfo.value = data.data
}

const handleLogout = () => {
  showConfirmDialog({
    title: '提示',
    message: '确定要退出登录吗？',
  }).then(() => {
    userStore.logout()
    router.replace('/login')
  }).catch(() => {})
}

onMounted(() => {
  fetchUserInfo()
})
</script>

<style scoped lang="less">
.profile-page {
  background-color: var(--bg-color);
  min-height: 100%;
}

.profile-header {
  padding-top: 150px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  margin-bottom: 24px;

  .username {
    font-size: 20px;
    font-weight: 600;
    color: var(--text-color);
    margin: 12px 0 8px;
  }

  .signature {
    font-size: 14px;
    color: #999;
  }
}
</style>
