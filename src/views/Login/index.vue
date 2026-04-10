<template>
  <div class="login-container">
    <div class="login-header">
      <div class="logo">
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="60" cy="60" r="55" fill="#4FC08D"/>
          <path d="M60 20L80 55L60 40L40 55L60 20Z" fill="#fff"/>
          <path d="M60 45L80 80L60 65L40 80L60 45Z" fill="#35495E"/>
        </svg>
      </div>
      <h1>前端技术分享</h1>
      <p>分享技术，共同成长</p>
    </div>
    <van-form @submit="onSubmit">
      <van-field
        v-model="username"
        name="username"
        label="账号"
        placeholder="请输入账号"
        :rules="[{ required: true, message: '请填写账号' }]"
      />
      <van-field
        v-model="password"
        type="password"
        name="password"
        label="密码"
        placeholder="请输入密码"
        :rules="[{ required: true, message: '请填写密码' }]"
      />
      <div style="margin: 16px">
        <van-button round block type="primary" native-type="submit">
          登录
        </van-button>
      </div>
    </van-form>
    <div class="login-tip">
      <p>提示：任意账号密码均可登录</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { showToast } from 'vant'
import { useUserStore } from '@/stores/user'

const router = useRouter()
const userStore = useUserStore()
const username = ref('')
const password = ref('')

const onSubmit = async () => {
  try {
    const res = await fetch('/api/login', { method: 'POST' })
    const data = await res.json()
    if (data.code === 200) {
      userStore.login(data.data.user)
      showToast('登录成功')
      router.replace('/home')
    }
  } catch {
      showToast('登录失败，请重试')
    }
  }

onMounted(() => {
  userStore.initUser()
})
</script>

<style scoped lang="less">
.login-container {
  min-height: 100vh;
  padding: 60px 24px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.login-header {
  text-align: center;
  margin-bottom: 50px;
  color: #fff;

  .logo {
    width: 100px;
    height: 100px;
    margin: 0 auto 20px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.2);
    display: flex;
    align-items: center;
    justify-content: center;

    svg {
      width: 80px;
      height: 80px;
    }
  }

  h1 {
    font-size: 28px;
    font-weight: 600;
    margin-bottom: 10px;
  }

  p {
    font-size: 14px;
    opacity: 0.9;
  }
}

.login-tip {
  text-align: center;
  margin-top: 20px;
  color: rgba(255, 255, 255, 0.8);
  font-size: 12px;
}

:deep(.van-cell) {
  background: rgba(255, 255, 255, 0.95);
}

:deep(.van-button--primary) {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
}
</style>
