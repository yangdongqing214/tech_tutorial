import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../pages/HomePage.vue'),
    },
    {
      path: '/sfc',
      name: 'sfc',
      component: () => import('../pages/SfcPage.vue'),
    },
    {
      path: '/reactivity',
      name: 'reactivity',
      component: () => import('../pages/ComputedPage.vue'),
    },
    {
      path: '/pinia',
      name: 'pinia',
      component: () => import('../pages/PiniaPage.vue'),
    },
  ],
})

export default router
