<template>
  <div class="login-container">
    <el-card class="login-card">
      <template #header>
        <h2>登录 / 注册</h2>
      </template>

      <el-tabs v-model="activeTab">
        <el-tab-pane label="登录" name="login">
          <el-form :model="loginForm" :rules="loginRules" ref="loginFormRef" label-width="80px">
            <el-form-item label="用户名" prop="username">
              <el-input v-model="loginForm.username" />
            </el-form-item>
            <el-form-item label="密码" prop="password">
              <el-input v-model="loginForm.password" type="password" />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleLogin" style="width: 100%">登录</el-button>
            </el-form-item>
          </el-form>
        </el-tab-pane>

        <el-tab-pane label="注册" name="register">
          <el-form :model="registerForm" :rules="registerRules" ref="registerFormRef" label-width="80px">
            <el-form-item label="用户名" prop="username">
              <el-input v-model="registerForm.username" />
            </el-form-item>
            <el-form-item label="密码" prop="password">
              <el-input v-model="registerForm.password" type="password" />
            </el-form-item>
            <el-form-item label="确认密码" prop="confirmPassword">
              <el-input v-model="registerForm.confirmPassword" type="password" />
            </el-form-item>
            <el-form-item label="手机号" prop="phone">
              <el-input v-model="registerForm.phone" />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleRegister" style="width: 100%">注册</el-button>
            </el-form-item>
          </el-form>
        </el-tab-pane>
      </el-tabs>
    </el-card>
  </div>
</template>

<script>
import { ref, reactive } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import api from '../api'

export default {
  name: 'Login',
  setup() {
    const router = useRouter()
    const route = useRoute()
    const activeTab = ref('login')
    const loginFormRef = ref(null)
    const registerFormRef = ref(null)

    const loginForm = reactive({
      username: '',
      password: ''
    })

    const registerForm = reactive({
      username: '',
      password: '',
      confirmPassword: '',
      phone: ''
    })

    const validateConfirmPassword = (rule, value, callback) => {
      if (value !== registerForm.password) {
        callback(new Error('两次输入密码不一致'))
      } else {
        callback()
      }
    }

    const loginRules = {
      username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
      password: [{ required: true, message: '请输入密码', trigger: 'blur' }]
    }

    const registerRules = {
      username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
      password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
      confirmPassword: [
        { required: true, message: '请确认密码', trigger: 'blur' },
        { validator: validateConfirmPassword, trigger: 'blur' }
      ],
      phone: [{ required: true, message: '请输入手机号', trigger: 'blur' }]
    }

    const handleLogin = async () => {
      if (!loginFormRef.value) return

      await loginFormRef.value.validate(async (valid) => {
        if (valid) {
          try {
            const response = await api.post('/auth/login', loginForm)
            localStorage.setItem('token', response.data.token)
            ElMessage.success('登录成功')
            // 如果有 redirect 参数，则登录后跳回原来想访问的受限页面，否则去首页
            const redirect = route.query.redirect || '/'
            router.replace(redirect)
          } catch (error) {
            // 如果后端或数据库连不上，通常没有 response
            if (!error.response) {
              ElMessage.error('无法连接服务器，可能是后端服务或数据库未启动')
              return
            }
            ElMessage.error(error.response?.data?.message || '登录失败')
          }
        }
      })
    }

    const handleRegister = async () => {
      if (!registerFormRef.value) return

      await registerFormRef.value.validate(async (valid) => {
        if (valid) {
          try {
            await api.post('/auth/register', {
              username: registerForm.username,
              password: registerForm.password,
              phone: registerForm.phone
            })
            ElMessage.success('注册成功，请登录')
            activeTab.value = 'login'
            loginForm.username = registerForm.username
          } catch (error) {
            // 如果后端或数据库连不上，通常没有 response
            if (!error.response) {
              ElMessage.error('无法连接服务器，可能是后端服务或数据库未启动（如 MongoDB 未启动）')
              return
            }
            ElMessage.error(error.response?.data?.message || '注册失败')
          }
        }
      })
    }

    return {
      activeTab,
      loginForm,
      registerForm,
      loginRules,
      registerRules,
      loginFormRef,
      registerFormRef,
      handleLogin,
      handleRegister
    }
  }
}
</script>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: calc(100vh - 200px);
  padding: 0 12px;
}

.login-card {
  width: 400px;
  max-width: 100%;
}

.login-card h2 {
  text-align: center;
  margin: 0;
}

@media (max-width: 480px) {
  .login-container {
    min-height: calc(100vh - 140px);
  }
}
</style>
