import { createRouter, createWebHistory } from 'vue-router'
import DashBoardView from '../views/DashBoardView.vue'
import MotivationView from '../views/MotivationView.vue'
import AboutView from '../views/AboutView.vue'

const routes = [
  { path: '/', component: DashBoardView },
  { path: '/motivation', component: MotivationView },
  { path: '/about', component: AboutView }
]

export default createRouter({
  history: createWebHistory(),
  routes
})
