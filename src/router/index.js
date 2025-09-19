import { createRouter, createWebHistory } from 'vue-router'
import { isAuth, isLoggedIn} from '@/composables/auth'

import Home from '@/components/home/index.vue'
import Signin from '@/components/users/signin.vue'
import NotFound from '@/components/404.vue'
import Article from '@/components/articles/article.vue'

import Dashboard from '@/components/users/dashboard/index.vue'
import DashboardMain from '@/components/users/dashboard/main.vue'
import UserProfile from '@/components/users/dashboard/pages/user_profile.vue'
import AdminArticles from '@/components/users/dashboard/admin/articles.vue'
import AdminAddArticles from '@/components/users/dashboard/admin/add.vue'
import AdminEditArticles from '@/components/users/dashboard/admin/edit.vue'



const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: Home},
    { path:'/article/:id', component:Article, name:'article'},
    { path: '/signin', name: 'signin', component: Signin, beforeEnter:isLoggedIn},
    { path: '/user/dashboard', component: Dashboard,beforeEnter:isAuth, children:[
      { path:'',component: DashboardMain,name:'dashboard'},
      { path:'profile',component: UserProfile,name:'user_profile'},
      { path:'articles',component: AdminArticles,name:'admin_articles'},
      { path:'articles/add',component: AdminAddArticles,name:'admin_add'},
      { path:'articles/edit/:id',component: AdminEditArticles,name:'admin_edit'},
    ]},
    { path: '/:notFound(.*)*', name: '404', component: NotFound},

  ],
})

export default router
