<template>
  <div class="settings-page">
    <div class="settings-container">
      <div class="page-header">
        <el-button text class="back-button" @click="goBack">
          <span class="back-icon">‹</span>
        </el-button>
        <h1 class="page-title">我的车辆</h1>
      </div>
      <el-card class="form-card" shadow="never">
        <el-form :model="vehicleInfo" label-width="120px" class="vehicle-form">
          <el-form-item label="车牌号">
            <el-input v-model="vehicleInfo.licensePlate" placeholder="请输入车牌号" />
          </el-form-item>
          <el-form-item label="车型">
            <el-input v-model="vehicleInfo.carModel" placeholder="例如：大众朗逸" />
          </el-form-item>
          <el-form-item label="车辆颜色">
            <el-input v-model="vehicleInfo.carColor" placeholder="请输入车辆颜色" />
          </el-form-item>
          <el-form-item label="座位数">
            <el-input-number v-model="vehicleInfo.seats" :min="2" :max="9" />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="saveVehicle">保存</el-button>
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
  name: 'Vehicle',
  setup() {
    const router = useRouter()
    const vehicleInfo = ref({
      licensePlate: '',
      carModel: '',
      carColor: '',
      seats: 5
    })

    const fetchVehicle = async () => {
      try {
        // 这里可以调用后端API获取车辆信息
        // const response = await api.get('/user/vehicle')
        // vehicleInfo.value = response.data
      } catch (error) {
        // 暂时忽略错误
      }
    }

    const saveVehicle = async () => {
      try {
        // 这里可以调用后端API保存车辆信息
        // await api.put('/user/vehicle', vehicleInfo.value)
        ElMessage.success('保存成功')
        router.back()
      } catch (error) {
        ElMessage.error('保存失败')
      }
    }

    const goBack = () => {
      router.back()
    }

    onMounted(() => {
      fetchVehicle()
    })

    return {
      vehicleInfo,
      saveVehicle,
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

.vehicle-form {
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
