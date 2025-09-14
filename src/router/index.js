import { createRouter, createWebHistory } from 'vue-router'

import Home from '@/components/home/index.vue'
import Signin from '@/components/users/signin.vue'

import Dashboard from '@/components/users/dashboard/index.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: Home},
    { path: '/singin', name: 'signin', component: Signin},
    { path: '/user/dashboard', name: 'dashboard', component: Dashboard},

  ],
})

export default router
