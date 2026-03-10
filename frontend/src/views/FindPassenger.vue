<template>
  <div class="offer-ride-page">
    <div class="page-container">
      <!-- 标题区 -->
      <div class="page-header">
        <h1 class="page-title">发布您的行程</h1>
        <p class="page-subtitle">分享空座，分摊油费，结识新朋友</p>
      </div>

      <!-- 发布表单卡片：参考 example OfferRide.tsx 三步结构 -->
      <el-card class="offer-form-card" shadow="never">
        <el-form :model="form" :rules="rules" ref="formRef">
          <!-- Step 1: 路线信息 -->
          <div class="form-step">
            <h2 class="step-title">
              <div class="step-number">1</div>
              路线信息
            </h2>
            <div class="step-content">
              <div class="form-grid">
                <el-form-item label="出发地" prop="startLocation" class="form-item-full">
                  <div class="input-with-icon">
                    <span class="input-icon input-icon-primary">起</span>
                    <el-input
                      v-model="form.startLocation"
                      placeholder="输入出发地"
                      class="step-input"
                    />
                  </div>
                </el-form-item>
                <el-form-item label="目的地" prop="endLocation" class="form-item-full">
                  <div class="input-with-icon">
                    <span class="input-icon input-icon-danger">终</span>
                    <el-input
                      v-model="form.endLocation"
                      placeholder="输入目的地"
                      class="step-input"
                    />
                  </div>
                </el-form-item>
              </div>
            </div>
          </div>

          <!-- Step 2: 时间安排 -->
          <div class="form-step">
            <h2 class="step-title">
              <div class="step-number">2</div>
              时间安排
            </h2>
            <div class="step-content">
              <div class="form-grid">
                <el-form-item prop="departureTime" class="form-item-full">
                  <div class="input-with-icon">
                    <span class="input-icon">日</span>
                    <el-date-picker
                      v-model="form.departureTime"
                      type="datetime"
                      placeholder="选择日期和时间"
                      format="YYYY-MM-DD HH:mm"
                      value-format="YYYY-MM-DD HH:mm"
                      class="step-input"
                      style="width: 100%"
                    />
                  </div>
                </el-form-item>
              </div>
            </div>
          </div>

          <!-- Step 3: 行程详情 -->
          <div class="form-step">
            <h2 class="step-title">
              <div class="step-number">3</div>
              行程详情
            </h2>
            <div class="step-content">
              <div class="details-row">
                <el-form-item label="每人价格 (¥)" prop="price" class="form-item-half">
                  <el-input-number
                    v-model="form.price"
                    :min="0"
                    :precision="2"
                    placeholder="建议价格 50-80"
                    class="step-input"
                    style="width: 100%"
                  />
                </el-form-item>
                <el-form-item label="提供座位" prop="availableSeats" class="form-item-half">
                  <div class="seat-buttons">
                    <button
                      v-for="num in 4"
                      :key="num"
                      type="button"
                      class="seat-btn"
                      :class="{ active: form.availableSeats === num }"
                      @click="form.availableSeats = num"
                    >
                      {{ num }}
                    </button>
                  </div>
                </el-form-item>
              </div>

              <el-form-item label="车型" prop="carModel" class="form-item-full">
                <el-input v-model="form.carModel" placeholder="例如：大众朗逸" class="step-input" />
              </el-form-item>

              <el-form-item label="车牌号" prop="licensePlate" class="form-item-full">
                <el-input v-model="form.licensePlate" placeholder="请输入车牌号" class="step-input" />
              </el-form-item>

              <el-form-item label="联系方式" prop="contact" class="form-item-full">
                <el-input v-model="form.contact" placeholder="请输入联系方式" class="step-input" />
              </el-form-item>

              <el-form-item label="备注说明" class="form-item-full">
                <el-input
                  v-model="form.notes"
                  type="textarea"
                  :rows="4"
                  placeholder="例如：不吸烟，大件行李请提前联系，可带宠物..."
                  class="step-textarea"
                />
              </el-form-item>
            </div>
          </div>

          <!-- 提交按钮区 -->
          <div class="form-submit">
            <el-button
              type="primary"
              size="large"
              class="submit-btn"
              @click="submitForm"
            >
              <span>🚗 立即发布行程</span>
              <span class="submit-arrow">→</span>
            </el-button>
            <p class="submit-note">
              发布即代表您同意我们的服务条款和隐私政策。
            </p>
          </div>
        </el-form>
      </el-card>
    </div>
  </div>
</template>

<script>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import api from '../api'

export default {
  name: 'FindPassenger',
  setup() {
    const loading = ref(false)
    const formRef = ref(null)

    const form = reactive({
      startLocation: '',
      endLocation: '',
      departureTime: '',
      availableSeats: 1,
      price: 0,
      carModel: '',
      licensePlate: '',
      contact: '',
      notes: ''
    })

    const rules = {
      startLocation: [{ required: true, message: '请输入出发地', trigger: 'blur' }],
      endLocation: [{ required: true, message: '请输入目的地', trigger: 'blur' }],
      departureTime: [{ required: true, message: '请选择出发时间', trigger: 'change' }],
      availableSeats: [{ required: true, message: '请选择可用座位数', trigger: 'blur' }],
      price: [{ required: true, message: '请输入价格', trigger: 'blur' }],
      carModel: [{ required: true, message: '请输入车型', trigger: 'blur' }],
      licensePlate: [{ required: true, message: '请输入车牌号', trigger: 'blur' }],
      contact: [{ required: true, message: '请输入联系方式', trigger: 'blur' }]
    }

    const submitForm = async () => {
      if (!formRef.value) return
      
      await formRef.value.validate(async (valid) => {
        if (valid) {
          try {
            await api.post('/rides/find-passenger', form)
            ElMessage.success('发布成功')
            // 重置表单
            Object.assign(form, {
              startLocation: '',
              endLocation: '',
              departureTime: '',
              availableSeats: 1,
              price: 0,
              carModel: '',
              licensePlate: '',
              contact: '',
              notes: ''
            })
            formRef.value.resetFields()
          } catch (error) {
            ElMessage.error('发布失败')
          }
        }
      })
    }

    return {
      loading,
      form,
      rules,
      formRef,
      submitForm
    }
  }
}
</script>

<style scoped>
.offer-ride-page {
  min-height: calc(100vh - 70px);
  background: var(--color-background, #f8fafc);
  padding: 48px 16px;
}

.page-container {
  max-width: 768px;
  margin: 0 auto;
}

.page-header {
  text-align: center;
  margin-bottom: 40px;
}

.page-title {
  font-size: 30px;
  font-weight: bold;
  color: var(--color-foreground, #0f172a);
  margin-bottom: 8px;
}

.page-subtitle {
  color: var(--color-muted-foreground, #64748b);
  font-size: 14px;
}

.offer-form-card {
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid var(--color-border, #e2e8f0);
  box-shadow: 0 4px 20px -2px rgba(148, 163, 184, 0.15);
}

.offer-form-card :deep(.el-card__body) {
  padding: 0;
}

/* 表单步骤 */
.form-step {
  padding: 24px 32px;
  border-bottom: 1px solid var(--color-border, #e2e8f0);
}

.form-step:last-of-type {
  border-bottom: none;
}

.step-title {
  font-size: 18px;
  font-weight: bold;
  color: var(--color-foreground, #0f172a);
  margin-bottom: 24px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.step-number {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: rgba(37, 99, 235, 0.1);
  color: var(--color-primary, #2563eb);
  font-size: 14px;
  font-weight: bold;
  display: flex;
  align-items: center;
  justify-content: center;
}

.step-content {
  padding-left: 40px;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}

@media (min-width: 768px) {
  .form-grid {
    grid-template-columns: 1fr 1fr;
  }
}

.form-item-full {
  grid-column: span 2;
}

.form-item-half {
  grid-column: span 1;
}

@media (max-width: 767px) {
  .form-item-full,
  .form-item-half {
    grid-column: span 1;
  }
}

/* 输入框样式 */
.input-with-icon {
  position: relative;
}

.input-icon {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  width: 20px;
  height: 20px;
  z-index: 1;
  color: var(--color-muted-foreground, #64748b);
}

.input-icon-primary {
  color: var(--color-primary, #2563eb);
}

.input-icon-danger {
  color: var(--color-destructive, #ef4444);
}

.step-input :deep(.el-input__wrapper) {
  padding-left: 40px;
  background: var(--color-secondary, #f1f5f9);
  border: none;
  border-radius: 12px;
  box-shadow: none;
  transition: all 0.2s;
}

.step-input :deep(.el-input__wrapper:hover),
.step-input :deep(.el-input__wrapper.is-focus) {
  background: var(--color-card, #fff);
  box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.2);
}

.step-input :deep(.el-input__inner) {
  font-weight: 500;
}

.step-textarea :deep(.el-textarea__inner) {
  background: var(--color-secondary, #f1f5f9);
  border: none;
  border-radius: 12px;
  padding: 12px 16px;
  font-weight: 500;
  transition: all 0.2s;
}

.step-textarea :deep(.el-textarea__inner:focus) {
  background: var(--color-card, #fff);
  box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.2);
}

/* 座位选择按钮 */
.seat-buttons {
  display: flex;
  gap: 8px;
}

.seat-btn {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  border: none;
  background: var(--color-secondary, #f1f5f9);
  font-weight: bold;
  cursor: pointer;
  transition: all 0.2s;
}

.seat-btn:hover {
  background: rgba(241, 245, 249, 0.8);
}

.seat-btn.active {
  background: var(--color-primary, #2563eb);
  color: white;
}

/* 提交按钮区 */
.form-submit {
  padding: 24px 32px;
  background: rgba(241, 245, 249, 0.3);
}

.submit-btn {
  width: 100%;
  height: 48px;
  font-size: 18px;
  font-weight: bold;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  box-shadow: 0 4px 14px rgba(37, 99, 235, 0.25);
  transition: all 0.2s;
}

.submit-btn:hover {
  opacity: 0.9;
}

.submit-arrow {
  opacity: 0.7;
  transition: transform 0.2s;
}

.submit-btn:hover .submit-arrow {
  transform: translateX(4px);
}

.submit-note {
  text-align: center;
  font-size: 12px;
  color: var(--color-muted-foreground, #64748b);
  margin-top: 16px;
}

/* 移动端适配 */
@media (max-width: 767px) {
  .form-step {
    padding: 20px 16px;
  }

  .step-content {
    padding-left: 0;
  }

  .form-submit {
    padding: 20px 16px;
  }
}
</style>
