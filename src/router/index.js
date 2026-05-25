import Profile from '@/Profile.vue'
import Auth from '@/Auth.vue'
import { createRouter, createWebHistory } from 'vue-router'
import Confirms from '@/Confirms.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
     { path: '/', component:  Auth},  
    {path: "/profile", component: Profile},
    {path: "/confirmations", component: Confirms},
  ],
})

export default router
