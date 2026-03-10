<template>
  <div id="app" class="max-w-app">
    <el-container>
      <el-header class="app-header">
        <div class="header-inner">
          <!-- 品牌区域 -->
          <div class="brand" @click="router.push('/')">
            <div class="brand-logo">🚗</div>
            <div class="brand-text">
              <div class="brand-title">顺风车</div>
              <div class="brand-subtitle">GoTogether</div>
            </div>
          </div>

          <!-- 主导航 -->
          <nav class="nav-main">
            <router-link to="/" class="nav-link" exact>首页</router-link>
            <router-link
              v-if="user"
              to="/find-car"
              class="nav-link"
            >
              人找车
            </router-link>
            <router-link
              v-if="user"
              to="/find-passenger"
              class="nav-link"
            >
              车找人
            </router-link>
            <router-link
              v-if="user"
              to="/my-rides"
              class="nav-link"
            >
              我的行程
            </router-link>
            <router-link
              v-if="user"
              to="/profile"
              class="nav-link"
            >
              个人中心
            </router-link>
          </nav>

          <!-- 右侧登录/退出 -->
          <div class="nav-auth">
            <router-link
              v-if="!user"
              to="/login"
              class="nav-auth-btn nav-auth-outline"
            >
              登录
            </router-link>
            <button
              v-else
              type="button"
              class="nav-auth-btn nav-auth-solid"
              @click="handleLogout"
            >
              退出
            </button>
          </div>
        </div>
      </el-header>
      <el-main class="app-main">
        <router-view />
      </el-main>
    </el-container>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import api from './api'

export default {
  name: 'App',
  setup() {
    const router = useRouter()
    const user = ref(null)

    const checkAuth = async () => {
      try {
        const token = localStorage.getItem('token')
        if (token) {
          const response = await api.get('/auth/me')
          user.value = response.data
        } else {
          user.value = null
        }
      } catch (error) {
        localStorage.removeItem('token')
        user.value = null
      }
    }

    const handleLogout = () => {
      localStorage.removeItem('token')
      user.value = null
      router.push('/login')
    }

    onMounted(() => {
      // 首次加载时检查一次登录状态
      checkAuth()
      // 每次路由切换后，根据最新的 token 再检查一次用户信息
      router.afterEach(() => {
        checkAuth()
      })
    })

    return {
      router,
      user,
      handleLogout
    }
  }
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

#app {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  min-height: 100vh;
}

/* 顶部导航栏 */
.app-header {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid #e5e7eb;
  padding: 0;
  height: 64px !important;
}

.header-inner {
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
  gap: 24px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}

.brand-logo {
  width: 32px;
  height: 32px;
  border-radius: 10px;
  background: #2563eb;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  color: #ffffff;
}

.brand-text {
  display: flex;
  flex-direction: column;
}

.brand-title {
  font-size: 18px;
  font-weight: 700;
  color: #0f172a;
}

.brand-subtitle {
  font-size: 11px;
  color: #64748b;
}

.nav-main {
  display: flex;
  align-items: center;
  gap: 16px;
  flex: 1;
  justify-content: center;
}

.nav-link {
  font-size: 14px;
  color: #64748b;
  text-decoration: none;
  padding: 6px 12px;
  border-radius: 999px;
  transition: background 0.2s, color 0.2s, box-shadow 0.2s;
}

.nav-link:hover {
  background: #eff6ff;
  color: #2563eb;
}

.nav-link.router-link-active {
  background: #2563eb;
  color: #ffffff;
  box-shadow: 0 10px 30px rgba(37, 99, 235, 0.18);
}

.nav-auth {
  display: flex;
  align-items: center;
  gap: 10px;
}

.nav-auth-btn {
  font-size: 13px;
  padding: 6px 14px;
  border-radius: 999px;
  border: 1px solid transparent;
  cursor: pointer;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s, color 0.2s, border-color 0.2s, box-shadow 0.2s;
}

.nav-auth-outline {
  border-color: #e5e7eb;
  color: #111827;
  background: #ffffff;
}

.nav-auth-outline:hover {
  border-color: #2563eb;
  color: #2563eb;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.08);
}

.nav-auth-solid {
  border-color: transparent;
  background: #2563eb;
  color: #ffffff;
}

.nav-auth-solid:hover {
  background: #1d4ed8;
  box-shadow: 0 10px 30px rgba(37, 99, 235, 0.25);
}

.app-main {
  padding: 20px;
  background: #f8fafc;
  min-height: calc(100vh - 64px);
}

@media (max-width: 768px) {
  .app-header {
    height: 56px !important;
  }

  .header-inner {
    padding: 0 12px;
    gap: 12px;
  }

  .brand-title {
    font-size: 16px;
  }

  .brand-subtitle {
    display: none;
  }

  .nav-main {
    gap: 8px;
  }

  .nav-link {
    font-size: 12px;
    padding: 4px 8px;
  }

  .app-main {
    padding: 12px;
  }
}
</style>
