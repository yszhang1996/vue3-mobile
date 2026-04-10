<script setup lang="ts">
import { computed } from 'vue'
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()
const userInfo = computed(() => userStore.userInfo)

const infoItems = computed(() => [
  { label: '用户名', value: userInfo.value?.username },
  { label: '邮箱', value: userInfo.value?.email },
  { label: '手机号', value: userInfo.value?.phone },
  { label: '所在地', value: userInfo.value?.location },
  { label: '公司', value: userInfo.value?.company },
  { label: '职位', value: userInfo.value?.position },
  { label: 'GitHub', value: userInfo.value?.github },
  { label: '注册时间', value: userInfo.value?.createTime },
])
</script>

<template>
  <div class="user-info-page bg-gray-100 dark:bg-gray-900 min-h-screen">
    <van-nav-bar
      title="个人信息"
      left-arrow
      fixed
      placeholder
      @click-left="$router.back()"
    />

    <div class="p-4">
      <div class="flex flex-col items-center mb-6">
        <van-image
          round
          width="100"
          height="100"
          :src="userInfo?.avatar"
          fit="cover"
        />
      </div>

      <van-cell-group inset>
        <van-cell
          v-for="item in infoItems"
          :key="item.label"
          :title="item.label"
          :value="item.value"
          :value-class="'text-gray-600 dark:text-gray-300'"
        />
      </van-cell-group>
    </div>
  </div>
</template>
