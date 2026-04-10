<template>
  <div class="login-page">
    <div class="login-header">
      <div class="logo">
        <van-icon name="code" size="60" />
      </div>
      <h1 class="title">前端技术分享</h1>
      <p class="subtitle">探索前端世界的无限可能</p>
    </div>

    <div class="login-form">
      <van-cell-group inset>
        <van-field
          v-model="form.username"
          label="账号"
          placeholder="请输入账号"
          :rules="[{ required: true, message: '请填写账号' }]"
        >
          <template #left-icon>
            <van-icon name="user-o" class="field-icon" />
          </template>
        </van-field>
        <van-field
          v-model="form.password"
          type="password"
          label="密码"
          placeholder="请输入密码"
          :rules="[{ required: true, message: '请填写密码' }]"
        >
          <template #left-icon>
            <van-icon name="lock" class="field-icon" />
          </template>
        </van-field>
      </van-cell-group>

      <div class="login-btn-wrapper">
        <van-button
          type="primary"
          block
          round
          size="large"
          :loading="loading"
          @click="handleLogin"
        >
          登录
        </van-button>
      </div>

      <p class="tips">任意账号密码均可登录</p>
    </div>

    <div class="login-footer">
      <p>© 2024 前端技术分享平台</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { showToast } from 'vant'
import { useUserStore } from '@/stores/user'

const router = useRouter()
const userStore = useUserStore()
const loading = ref(false)

const form = reactive({
  username: '',
  password: '',
})

const handleLogin = async () => {
  if (!form.username || !form.password) {
    showToast('请输入账号和密码')
    return
  }

  loading.value = true
  try {
    await userStore.login(form.username, form.password)
    showToast({
      type: 'success',
      message: '登录成功',
    })
    router.replace('/')
  } catch (error) {
    showToast('登录失败')
  } finally {
    loading.value = false
  }
}
</script>

<style scoped lang="less">
.login-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 20px;
}

.login-header {
  text-align: center;
  margin-bottom: 40px;
  color: #fff;

  .logo {
    width: 100px;
    height: 100px;
    background: rgba(255, 255, 255, 0.2);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 20px;
    backdrop-filter: blur(10px);
  }

  .title {
    font-size: 28px;
    font-weight: bold;
    margin-bottom: 10px;
  }

  .subtitle {
    font-size: 14px;
    opacity: 0.9;
  }
}

.login-form {
  .field-icon {
    margin-right: 8px;
    color: #666;
  }

  .login-btn-wrapper {
    margin: 30px 16px;
  }

  .tips {
    text-align: center;
    color: rgba(255, 255, 255, 0.7);
    font-size: 12px;
  }
}

.login-footer {
  position: fixed;
  bottom: 20px;
  left: 0;
  right: 0;
  text-align: center;
  color: rgba(255, 255, 255, 0.6);
  font-size: 12px;
}
</style>
