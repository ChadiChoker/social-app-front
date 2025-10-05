import { createRouter, createWebHistory } from 'vue-router'
import Layout_View from '@/components/Layout_View.vue'
import Welcome_View from '../views/Welcome_View.vue'
import Post_Content from '../views/Post_Content.vue'
import EditProfile_View from '../views/EditProfile_View.vue'
import Login_View from '../views/Login_View.vue'
import Register_View from '../views/Register_View.vue'
import Posts_VIew from '@/views/Posts_VIew.vue'
import User_Posts from '@/views/User_Posts.vue'

const routes = [
  {
    path: '/',
    redirect: '/register',
    component: Layout_View,
    children: [
      { path: '/welcome', name: 'Welcome_View', component: Welcome_View },
      { path: '/post-content', name: 'Post_Content', component: Post_Content },
      { path: '/edit-profile', name: 'EditProfile_View', component: EditProfile_View },
      { path: '/posts', name: 'Posts_View', component: Posts_VIew},
      { path: '/my-posts', name: 'User_Posts', component: User_Posts }
    ],
  },
  { path: '/login', name: 'login_view', component: Login_View },
  { path: '/register', name: 'register_view', component: Register_View },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
