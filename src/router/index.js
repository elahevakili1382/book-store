import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../views/HomePage.vue'
import BookList from '../views/BookList.vue'
import BookDetail from '../views/BookDetail.vue'
import CartPage from '../views/CartPage.vue'
import LoginPage from '../views/LoginPAge.vue'

const routes = [
  { path: '/', name: 'Home', component: HomePage },
  { path: '/books', name: 'Books', component: BookList },
  { path: '/book/:id', name: 'BookDetail', component: BookDetail },
  { path: '/cart', name: 'Cart', component: CartPage },
  { path: '/login', name: 'Login', component: LoginPage },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
