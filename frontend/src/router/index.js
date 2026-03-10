import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import FindCar from '../views/FindCar.vue'
import FindPassenger from '../views/FindPassenger.vue'
import MyRides from '../views/MyRides.vue'
import RideDetail from '../views/RideDetail.vue'
import Profile from '../views/Profile.vue'
import ProfileInfo from '../views/profile/ProfileInfo.vue'
import Vehicle from '../views/profile/Vehicle.vue'
import Payment from '../views/profile/Payment.vue'
import Security from '../views/profile/Security.vue'
import Login from '../views/Login.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/find-car',
    name: 'FindCar',
    component: FindCar,
    meta: { requiresAuth: true }
  },
  {
    path: '/find-passenger',
    name: 'FindPassenger',
    component: FindPassenger,
    meta: { requiresAuth: true }
  },
  {
    path: '/my-rides',
    name: 'MyRides',
    component: MyRides,
    meta: { requiresAuth: true }
  },
  {
    path: '/profile',
    name: 'Profile',
    component: Profile,
    meta: { requiresAuth: true }
  },
  {
    path: '/profile/profile',
    name: 'ProfileInfo',
    component: ProfileInfo,
    meta: { requiresAuth: true }
  },
  {
    path: '/profile/vehicle',
    name: 'Vehicle',
    component: Vehicle,
    meta: { requiresAuth: true }
  },
  {
    path: '/profile/payment',
    name: 'Payment',
    component: Payment,
    meta: { requiresAuth: true }
  },
  {
    path: '/profile/security',
    name: 'Security',
    component: Security,
    meta: { requiresAuth: true }
  },
  {
    path: '/ride/:id',
    name: 'RideDetail',
    component: RideDetail,
    meta: { requiresAuth: true }
  },
  {
    path: '/login',
    name: 'Login',
    component: Login
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 全局路由守卫：未登录用户无法访问需要登录的页面
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')

  if (to.meta.requiresAuth && !token) {
    next({
      path: '/login',
      query: { redirect: to.fullPath }
    })
  } else {
    next()
  }
})

export default router
