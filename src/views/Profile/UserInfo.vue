<template>
  <div class="user-info-page">
    <van-nav-bar title="个人信息" left-arrow @click-back="$router.back()" />
    <div class="info-content">
      <div class="avatar-section">
        <van-image round width="80" height="80" :src="userInfo?.avatar" />
        <p class="tip">点击头像可更换</p>
      </div>
      <van-cell-group inset>
        <van-cell title="用户名" :value="userInfo?.username" />
        <van-cell title="个性签名" :value="userInfo?.signature" />
        <van-cell title="邮箱" :value="userInfo?.email" />
        <van-cell title="手机号" :value="userInfo?.phone" />
        <van-cell title="注册日期" :value="userInfo?.joinDate" />
      </van-cell-group>
      <div class="stats-section">
        <div class="stat-item">
          <span class="number">{{ userInfo?.articles }}</span>
          <span class="label">文章</span>
        </div>
        <div class="stat-item">
          <span class="number">{{ userInfo?.followers }}</span>
          <span class="label">粉丝</span>
        </div>
        <div class="stat-item">
          <span class="number">{{ userInfo?.following }}</span>
          <span class="label">关注</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import type { UserInfo } from '@/types'

const userInfo = ref<UserInfo | null>(null)

const fetchUserInfo = async () => {
  const res = await fetch('/api/user/info')
  const data = await res.json()
  userInfo.value = data.data
}

onMounted(() => {
  fetchUserInfo()
})
</script>

<style scoped lang="less">
.user-info-page {
  background-color: var(--bg-color);
  min-height: 100vh;
}

.info-content {
  padding: 24px 16px;

  .avatar-section {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 24px;

    .tip {
      font-size: 12px;
      color: #999;
      margin-top: 8px;
    }
  }

  .stats-section {
    display: flex;
    justify-content: space-around;
    padding: 24px;
    margin-top: 24px;
    background: var(--card-bg);
    border-radius: 12px;

    .stat-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;

      .number {
        font-size: 24px;
        font-weight: 600;
        color: var(--text-color);
      }

      .label {
        font-size: 12px;
        color: #999;
      }
    }
  }
}
</style>
