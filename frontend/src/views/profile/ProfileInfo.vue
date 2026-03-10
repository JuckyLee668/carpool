<template>
  <div class="settings-page">
    <div class="settings-container">
      <div class="page-header">
        <el-button text class="back-button" @click="goBack">
          <span class="back-icon">‹</span>
        </el-button>
        <h1 class="page-title">个人资料</h1>
      </div>
      <el-card class="form-card" shadow="never">
        <el-form :model="userInfo" label-width="100px" class="profile-form">
          <el-form-item label="用户名">
            <el-input v-model="userInfo.username" disabled />
          </el-form-item>
          <el-form-item label="手机号">
            <el-input v-model="userInfo.phone" />
          </el-form-item>
          <el-form-item label="邮箱">
            <el-input v-model="userInfo.email" />
          </el-form-item>
          <el-form-item label="真实姓名">
            <el-input v-model="userInfo.realName" />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="updateProfile">保存</el-button>
          </el-form-item>
        </el-form>
      </el-card>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import api from '../../api'

export default {
  name: 'ProfileInfo',
  setup() {
    const router = useRouter()
    const userInfo = ref({
      username: '',
      phone: '',
      email: '',
      realName: ''
    })

    const fetchProfile = async () => {
      try {
        const response = await api.get('/auth/me')
        userInfo.value = response.data
      } catch (error) {
        ElMessage.error('获取用户信息失败')
      }
    }

    const updateProfile = async () => {
      try {
        await api.put('/auth/profile', userInfo.value)
        ElMessage.success('更新成功')
        router.back()
      } catch (error) {
        ElMessage.error('更新失败')
      }
    }

    const goBack = () => {
      router.back()
    }

    onMounted(() => {
      fetchProfile()
    })

    return {
      userInfo,
      updateProfile,
      goBack
    }
  }
}
</script>

<style scoped>
.settings-page {
  min-height: calc(100vh - 70px);
  background: var(--color-background, #f8fafc);
  padding: 24px 16px;
}

.settings-container {
  max-width: 600px;
  margin: 0 auto;
}

.page-header {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 24px;
}

.back-button {
  padding: 8px;
  font-size: 24px;
  color: var(--color-foreground, #0f172a);
  min-width: auto;
  height: auto;
}

.back-icon {
  display: block;
  line-height: 1;
}

.page-title {
  font-size: 24px;
  font-weight: bold;
  color: var(--color-foreground, #0f172a);
  margin: 0;
}

.form-card {
  border-radius: 12px;
  border: 1px solid var(--color-border, #e2e8f0);
}

.form-card :deep(.el-card__body) {
  padding: 24px;
}

.profile-form {
  max-width: 100%;
}

@media (max-width: 767px) {
  .settings-page {
    padding: 16px 12px;
  }

  .page-title {
    font-size: 20px;
  }
}
</style>
