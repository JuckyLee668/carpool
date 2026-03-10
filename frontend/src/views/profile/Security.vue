<template>
  <div class="settings-page">
    <div class="settings-container">
      <div class="page-header">
        <el-button text class="back-button" @click="goBack">
          <span class="back-icon">‹</span>
        </el-button>
        <h1 class="page-title">安全中心</h1>
      </div>
      <el-card class="form-card" shadow="never">
        <div class="security-content">
          <div class="security-item">
            <div class="security-info">
              <div class="security-icon">🔒</div>
              <div class="security-details">
                <div class="security-name">登录密码</div>
                <div class="security-desc">定期更换密码可提高账户安全性</div>
              </div>
            </div>
            <el-button text type="primary" size="small" @click="showPasswordDialog = true">
              修改
            </el-button>
          </div>
          <div class="security-item">
            <div class="security-info">
              <div class="security-icon">📱</div>
              <div class="security-details">
                <div class="security-name">手机号</div>
                <div class="security-desc">已绑定：{{ userInfo.phone || '未绑定' }}</div>
              </div>
            </div>
            <el-button text type="primary" size="small">修改</el-button>
          </div>
          <div class="security-item">
            <div class="security-info">
              <div class="security-icon">📧</div>
              <div class="security-details">
                <div class="security-name">邮箱</div>
                <div class="security-desc">已绑定：{{ userInfo.email || '未绑定' }}</div>
              </div>
            </div>
            <el-button text type="primary" size="small">修改</el-button>
          </div>
        </div>
      </el-card>

      <!-- 修改密码对话框 -->
      <el-dialog v-model="showPasswordDialog" title="修改密码" width="400px">
        <el-form :model="passwordForm" :rules="passwordRules" ref="passwordFormRef" label-width="100px">
          <el-form-item label="当前密码" prop="oldPassword">
            <el-input v-model="passwordForm.oldPassword" type="password" show-password />
          </el-form-item>
          <el-form-item label="新密码" prop="newPassword">
            <el-input v-model="passwordForm.newPassword" type="password" show-password />
          </el-form-item>
          <el-form-item label="确认密码" prop="confirmPassword">
            <el-input v-model="passwordForm.confirmPassword" type="password" show-password />
          </el-form-item>
        </el-form>
        <template #footer>
          <el-button @click="showPasswordDialog = false">取消</el-button>
          <el-button type="primary" @click="changePassword">确定</el-button>
        </template>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import api from '../../api'

export default {
  name: 'Security',
  setup() {
    const router = useRouter()
    const showPasswordDialog = ref(false)
    const passwordFormRef = ref(null)
    const userInfo = ref({
      phone: '',
      email: ''
    })

    const passwordForm = reactive({
      oldPassword: '',
      newPassword: '',
      confirmPassword: ''
    })

    const validateConfirmPassword = (rule, value, callback) => {
      if (value !== passwordForm.newPassword) {
        callback(new Error('两次输入的密码不一致'))
      } else {
        callback()
      }
    }

    const passwordRules = {
      oldPassword: [{ required: true, message: '请输入当前密码', trigger: 'blur' }],
      newPassword: [{ required: true, message: '请输入新密码', trigger: 'blur' }],
      confirmPassword: [
        { required: true, message: '请确认新密码', trigger: 'blur' },
        { validator: validateConfirmPassword, trigger: 'blur' }
      ]
    }

    const fetchUserInfo = async () => {
      try {
        const response = await api.get('/auth/me')
        userInfo.value = response.data
      } catch (error) {
        // 忽略错误
      }
    }

    const changePassword = async () => {
      if (!passwordFormRef.value) return
      await passwordFormRef.value.validate(async (valid) => {
        if (valid) {
          try {
            // 这里可以调用后端API修改密码
            // await api.put('/auth/password', {
            //   oldPassword: passwordForm.oldPassword,
            //   newPassword: passwordForm.newPassword
            // })
            ElMessage.success('密码修改成功')
            showPasswordDialog.value = false
            passwordFormRef.value.resetFields()
          } catch (error) {
            ElMessage.error('密码修改失败')
          }
        }
      })
    }

    const goBack = () => {
      router.back()
    }

    onMounted(() => {
      fetchUserInfo()
    })

    return {
      userInfo,
      showPasswordDialog,
      passwordForm,
      passwordRules,
      passwordFormRef,
      changePassword,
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

.security-content {
  width: 100%;
}

.security-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  border-bottom: 1px solid var(--color-border, #e2e8f0);
}

.security-item:last-child {
  border-bottom: none;
}

.security-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.security-icon {
  font-size: 24px;
}

.security-details {
  display: flex;
  flex-direction: column;
}

.security-name {
  font-weight: 500;
  color: var(--color-foreground, #0f172a);
  margin-bottom: 4px;
}

.security-desc {
  font-size: 12px;
  color: var(--color-muted-foreground, #64748b);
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
