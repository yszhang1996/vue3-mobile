import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '@/stores/user'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/login',
      name: 'Login',
      component: () => import('@/views/login/index.vue'),
      meta: { requiresAuth: false },
    },
    {
      path: '/',
      component: () => import('@/layouts/MainLayout.vue'),
      redirect: '/home',
      children: [
        {
          path: 'home',
          name: 'Home',
          component: () => import('@/views/home/index.vue'),
          meta: { requiresAuth: true },
        },
        {
          path: 'recommend',
          name: 'Recommend',
          component: () => import('@/views/recommend/index.vue'),
          meta: { requiresAuth: true },
        },
        {
          path: 'profile',
          name: 'Profile',
          component: () => import('@/views/profile/index.vue'),
          meta: { requiresAuth: true },
        },
      ],
    },
    {
      path: '/user-info',
      name: 'UserInfo',
      component: () => import('@/views/profile/UserInfo.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/privacy',
      name: 'Privacy',
      component: () => import('@/views/profile/Privacy.vue'),
      meta: { requiresAuth: true },
    },
  ],
})

router.beforeEach((to, _from, next) => {
  const userStore = useUserStore()
  userStore.checkLogin()

  if (to.meta.requiresAuth && !userStore.isLoggedIn) {
    next('/login')
  } else if (to.path === '/login' && userStore.isLoggedIn) {
    next('/home')
  } else {
    next()
  }
})

export default router
