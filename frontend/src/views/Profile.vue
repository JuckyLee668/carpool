<template>
  <div class="profile-page">
    <div class="profile-container">
      <!-- 用户信息卡片 -->
      <el-card class="user-card" shadow="never">
        <div class="user-avatar-wrapper">
          <el-avatar :size="80" class="user-avatar">
            <span class="avatar-initial">
              {{ (userInfo.username || '用户').slice(0, 1) }}
            </span>
          </el-avatar>
          <div class="avatar-overlay">
            <span>更换</span>
          </div>
        </div>
        <h2 class="user-name">{{ userInfo.username || '用户' }}</h2>
        <p class="user-join-date">加入于 {{ joinYear }}年</p>

        <div class="user-badges">
          <el-tag type="success" size="small" class="verify-badge">
            <span class="badge-icon">✔</span>
            已实名认证
          </el-tag>
        </div>

        <div class="user-stats">
          <div class="stat-item">
            <div class="stat-value">4.8</div>
            <div class="stat-label">评分</div>
          </div>
          <div class="stat-item">
            <div class="stat-value">{{ rideCount }}</div>
            <div class="stat-label">行程数</div>
          </div>
        </div>
      </el-card>

      <!-- 账户菜单 -->
      <el-card class="menu-card" shadow="never">
        <div
          v-for="item in menuItems"
          :key="item.key"
          class="menu-item"
          @click="goToPage(item.key)"
        >
          <span>{{ item.label }}</span>
          <span class="menu-arrow">›</span>
        </div>
        <div class="menu-divider"></div>
        <div class="menu-item logout-item" @click="handleLogout">
          <span>⏻</span>
          <span>退出登录</span>
        </div>
      </el-card>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import api from '../api'

export default {
  name: 'Profile',
  setup() {
    const router = useRouter()
    const rideCount = ref(0)

    const userInfo = ref({
      username: '',
      phone: '',
      email: '',
      realName: ''
    })

    const menuItems = [
      { key: 'profile', label: '个人资料' },
      { key: 'vehicle', label: '我的车辆' },
      { key: 'payment', label: '支付设置' },
      { key: 'security', label: '安全中心' }
    ]

    const joinYear = computed(() => {
      return new Date().getFullYear()
    })

    const fetchProfile = async () => {
      try {
        const response = await api.get('/auth/me')
        userInfo.value = response.data
      } catch (error) {
        ElMessage.error('获取用户信息失败')
      }
    }

    const goToPage = (key) => {
      router.push(`/profile/${key}`)
    }

    const handleLogout = () => {
      localStorage.removeItem('token')
      router.push('/login')
    }

    onMounted(() => {
      fetchProfile()
    })

    return {
      userInfo,
      menuItems,
      joinYear,
      rideCount,
      goToPage,
      handleLogout
    }
  }
}
</script>

<style scoped>
.profile-page {
  min-height: calc(100vh - 70px);
  background: var(--color-background, #f8fafc);
  padding: 24px 16px;
}

.profile-container {
  max-width: 600px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.user-card {
  text-align: center;
  border-radius: 12px;
  border: 1px solid var(--color-border, #e2e8f0);
}

.user-card :deep(.el-card__body) {
  padding: 32px 24px;
}

.user-avatar-wrapper {
  position: relative;
  width: 80px;
  height: 80px;
  margin: 0 auto 16px;
  border-radius: 50%;
  overflow: hidden;
  background: var(--color-secondary, #f1f5f9);
}

.user-avatar {
  width: 100%;
  height: 100%;
}

.avatar-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.2s;
  cursor: pointer;
}

.user-avatar-wrapper:hover .avatar-overlay {
  opacity: 1;
}

.avatar-overlay span {
  color: white;
  font-size: 12px;
  font-weight: bold;
}

.user-name {
  font-size: 20px;
  font-weight: bold;
  color: var(--color-foreground, #0f172a);
  margin-bottom: 4px;
}

.user-join-date {
  color: var(--color-muted-foreground, #64748b);
  font-size: 14px;
  margin-bottom: 16px;
}

.user-badges {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-bottom: 24px;
}

.verify-badge {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 12px;
}

.user-stats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  padding-top: 16px;
  border-top: 1px solid var(--color-border, #e2e8f0);
}

.stat-item {
  text-align: center;
}

.stat-value {
  font-size: 20px;
  font-weight: bold;
  color: var(--color-foreground, #0f172a);
  margin-bottom: 4px;
}

.stat-label {
  font-size: 12px;
  color: var(--color-muted-foreground, #64748b);
}

/* 菜单卡片 */
.menu-card {
  border-radius: 12px;
  border: 1px solid var(--color-border, #e2e8f0);
  overflow: hidden;
}

.menu-card :deep(.el-card__body) {
  padding: 0;
}

.menu-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  cursor: pointer;
  transition: background 0.2s;
  border-bottom: 1px solid var(--color-border, #e2e8f0);
  font-weight: 500;
  color: var(--color-foreground, #0f172a);
}

.menu-item:last-child {
  border-bottom: none;
}

.menu-item:hover {
  background: var(--color-secondary, #f1f5f9);
}

.menu-arrow {
  color: var(--color-muted-foreground, #64748b);
  font-size: 18px;
}

.menu-divider {
  height: 8px;
  background: var(--color-background, #f8fafc);
}

.logout-item {
  color: var(--color-destructive, #ef4444);
}

.logout-item:hover {
  background: rgba(239, 68, 68, 0.1);
}

/* 移动端适配 */
@media (max-width: 767px) {
  .profile-page {
    padding: 16px 12px;
  }

  .user-card :deep(.el-card__body) {
    padding: 24px 16px;
  }
}
</style>
