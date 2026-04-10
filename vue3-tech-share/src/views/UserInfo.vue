<template>
  <div class="user-info-page">
    <!-- 导航栏 -->
    <van-nav-bar
      title="个人信息"
      left-arrow
      @click-left="goBack"
      fixed
      placeholder
    />

    <!-- 信息列表 -->
    <div class="info-content">
      <van-cell-group inset>
        <van-cell title="头像" center>
          <template #right-icon>
            <van-image
              round
              width="50"
              height="50"
              :src="userInfo.avatar"
            />
          </template>
        </van-cell>
        <van-cell title="用户ID" :value="userInfo.id" />
        <van-cell title="用户名" :value="userInfo.username" />
        <van-cell title="昵称" :value="userInfo.nickname" />
        <van-cell title="邮箱" :value="userInfo.email" />
        <van-cell title="手机号" :value="userInfo.phone" />
        <van-cell title="注册时间" :value="userInfo.createTime" />
      </van-cell-group>

      <van-cell-group inset class="bio-group">
        <van-cell title="个性签名">
          <template #label>
            <p class="bio-text">{{ userInfo.bio }}</p>
          </template>
        </van-cell>
      </van-cell-group>

      <div class="tips">
        <van-icon name="info-o" />
        <span>个人信息仅供查看，暂不支持修改</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'

const router = useRouter()
const userStore = useUserStore()

const userInfo = computed(() => {
  return userStore.userInfo || {
    id: '-',
    username: '-',
    nickname: '-',
    avatar: 'https://picsum.photos/100/100?random=default',
    bio: '-',
    email: '-',
    phone: '-',
    createTime: '-',
  }
})

const goBack = () => {
  router.back()
}
</script>

<style scoped lang="less">
.user-info-page {
  min-height: 100vh;
  background-color: var(--van-background-2);
}

.info-content {
  padding: 12px 0;

  .bio-group {
    margin-top: 12px;

    .bio-text {
      margin: 8px 0 0;
      line-height: 1.6;
      color: var(--van-text-color-2);
    }
  }

  .tips {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    margin-top: 20px;
    color: var(--van-text-color-3);
    font-size: 12px;
  }
}
</style>
