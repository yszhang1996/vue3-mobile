<template>
  <div class="profile-page">
    <!-- 顶部占位 -->
    <div class="header-spacer"></div>

    <!-- 用户信息卡片 -->
    <div class="user-card">
      <div class="avatar-wrapper">
        <van-image
          round
          width="100"
          height="100"
          :src="userStore.userInfo?.avatar || 'https://picsum.photos/100/100?random=default'"
          class="avatar"
        />
      </div>
      <h2 class="nickname">{{ userStore.userInfo?.nickname || '未设置昵称' }}</h2>
      <p class="bio">{{ userStore.userInfo?.bio || '这个人很懒，什么都没有写~' }}</p>
    </div>

    <!-- 功能列表 -->
    <div class="menu-list">
      <van-cell-group inset>
        <van-cell
          title="个人信息"
          is-link
          @click="goToUserInfo"
        >
          <template #icon>
            <div class="menu-icon" style="background-color: #1989fa;">
              <van-icon name="user-o" color="#fff" />
            </div>
          </template>
        </van-cell>
        <van-cell
          title="隐私政策"
          is-link
          @click="goToPrivacy"
        >
          <template #icon>
            <div class="menu-icon" style="background-color: #07c160;">
              <van-icon name="shield-o" color="#fff" />
            </div>
          </template>
        </van-cell>
        <van-cell
          title="退出登录"
          is-link
          @click="showLogoutConfirm"
        >
          <template #icon>
            <div class="menu-icon" style="background-color: #ee0a24;">
              <van-icon name="close" color="#fff" />
            </div>
          </template>
        </van-cell>
      </van-cell-group>
    </div>

    <!-- 退出确认弹窗 -->
    <van-dialog
      v-model:show="showDialog"
      title="确认退出"
      message="确定要退出登录吗？"
      show-cancel-button
      @confirm="confirmLogout"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { showToast } from 'vant'
import { useUserStore } from '@/stores/user'

const router = useRouter()
const userStore = useUserStore()
const showDialog = ref(false)

const goToUserInfo = () => {
  router.push('/user-info')
}

const goToPrivacy = () => {
  router.push('/privacy')
}

const showLogoutConfirm = () => {
  showDialog.value = true
}

const confirmLogout = () => {
  userStore.logout()
  showToast('已退出登录')
  router.replace('/login')
}

onMounted(() => {
  if (!userStore.userInfo) {
    userStore.getUserInfo()
  }
})
</script>

<style scoped lang="less">
.profile-page {
  min-height: 100vh;
  background-color: var(--van-background-2);
}

.header-spacer {
  height: 150px;
}

.user-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: -50px;
  padding: 0 20px 30px;

  .avatar-wrapper {
    padding: 4px;
    background-color: var(--van-background-2);
    border-radius: 50%;

    .avatar {
      border: 3px solid var(--van-background-2);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }
  }

  .nickname {
    font-size: 20px;
    font-weight: bold;
    margin: 16px 0 8px;
    color: var(--van-text-color);
  }

  .bio {
    font-size: 14px;
    color: var(--van-text-color-2);
    text-align: center;
    margin: 0;
    max-width: 280px;
  }
}

.menu-list {
  :deep(.van-cell) {
    align-items: center;
  }

  :deep(.van-cell__title) {
    display: flex;
    align-items: center;
  }

  .menu-icon {
    width: 36px;
    height: 36px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 12px;
    flex-shrink: 0;
  }
}
</style>
