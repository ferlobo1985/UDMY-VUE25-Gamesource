import { createRouter, createWebHistory } from 'vue-router'
import { isAuth, isLoggedIn} from '@/composables/auth'

import Home from '@/components/home/index.vue'
import Signin from '@/components/users/signin.vue'

import Dashboard from '@/components/users/dashboard/index.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: Home},
    { path: '/signin', name: 'signin', component: Signin, beforeEnter:isLoggedIn},
    { path: '/user/dashboard', name: 'dashboard', component: Dashboard,beforeEnter:isAuth},

  ],
})

export default router
