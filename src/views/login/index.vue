<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { showToast, showSuccessToast } from 'vant'
import { useUserStore } from '@/stores/user'
import { api } from '@/api'

const router = useRouter()
const userStore = useUserStore()

const username = ref('')
const password = ref('')
const loading = ref(false)

const handleLogin = async () => {
  if (!username.value.trim()) {
    showToast('请输入用户名')
    return
  }
  if (!password.value.trim()) {
    showToast('请输入密码')
    return
  }

  loading.value = true
  try {
    const result = await api.login({
      username: username.value,
      password: password.value,
    })

    if (result.success && result.userInfo) {
      userStore.setToken(result.token)
      userStore.setUserInfo(result.userInfo)
      showSuccessToast('登录成功')
      router.push('/home')
    } else {
      showToast(result.message)
    }
  } catch (error) {
    showToast('登录失败，请重试')
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="login-page min-h-screen flex flex-col items-center justify-center px-8 bg-gradient-to-br from-blue-500 to-purple-600">
    <div class="login-card w-full max-w-sm bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-2xl">
      <div class="text-center mb-8">
        <h1 class="text-2xl font-bold text-gray-800 dark:text-white mb-2">前端技术分享</h1>
        <p class="text-gray-500 dark:text-gray-400 text-sm">探索前沿技术，分享开发经验</p>
      </div>

      <van-cell-group inset>
        <van-field
          v-model="username"
          placeholder="请输入用户名"
          :left-icon="'user-o'"
          clearable
        />
        <van-field
          v-model="password"
          type="password"
          placeholder="请输入密码"
          :left-icon="'lock'"
          clearable
          @keyup.enter="handleLogin"
        />
      </van-cell-group>

      <div class="mt-6">
        <van-button
          type="primary"
          block
          round
          :loading="loading"
          @click="handleLogin"
        >
          登录
        </van-button>
      </div>

      <p class="text-center text-gray-400 text-xs mt-6">
        任意账号密码均可登录
      </p>
    </div>
  </div>
</template>

<style scoped>
.login-page {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.login-card {
  animation: fadeInUp 0.5s ease-out;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
