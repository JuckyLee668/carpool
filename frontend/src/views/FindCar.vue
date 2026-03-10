<template>
  <div class="find-car-page">
    <!-- 搜索头部：参考 example FindRide.tsx -->
    <div class="search-header">
      <div class="search-header-inner">
        <el-input
          v-model="searchForm.startLocation"
          placeholder="出发地"
          class="search-input"
        />
        <el-input
          v-model="searchForm.endLocation"
          placeholder="目的地"
          class="search-input"
        />
        <el-date-picker
          v-model="searchForm.date"
          type="date"
          placeholder="选择日期"
          format="YYYY-MM-DD"
          value-format="YYYY-MM-DD"
          class="search-date"
        />
        <el-button type="primary" class="search-btn" @click="searchRides">
          <el-icon><Search /></el-icon>
          <span>搜索</span>
        </el-button>
      </div>
    </div>

    <!-- 主内容区：左侧筛选 + 右侧结果列表 -->
    <div class="main-content">
      <!-- 左侧筛选栏（桌面端显示） -->
      <div class="filters-sidebar">
        <div class="filter-section">
          <h3 class="filter-title">
            <el-icon><Filter /></el-icon>
            筛选
          </h3>
          <div class="filter-options">
            <label class="filter-option">
              <el-radio v-model="filterType" label="all">全部行程</el-radio>
            </label>
            <label class="filter-option">
              <el-radio v-model="filterType" label="driver">车找人 (车主)</el-radio>
            </label>
            <label class="filter-option">
              <el-radio v-model="filterType" label="passenger">人找车 (乘客)</el-radio>
            </label>
          </div>
        </div>

        <div class="filter-section">
          <h3 class="filter-title">出发时间</h3>
          <div class="time-options">
            <div class="time-option" @click="selectTimeRange('morning')">
              06:00 - 12:00
            </div>
            <div class="time-option" @click="selectTimeRange('afternoon')">
              12:00 - 18:00
            </div>
            <div class="time-option" @click="selectTimeRange('evening')">
              18:00 - 06:00 (+1)
            </div>
          </div>
        </div>
      </div>

      <!-- 右侧结果列表 -->
      <div class="results-area">
        <div class="results-header">
          <h2 class="results-count">{{ filteredRides.length }} 个结果</h2>
          <div class="sort-option">
            <span>排序: 推荐</span>
          </div>
        </div>

        <div class="rides-list" v-loading="loading">
          <div
            v-for="ride in filteredRides"
            :key="ride._id"
            class="ride-card"
            @click="$router.push(`/ride/${ride._id}`)"
          >
            <div class="ride-card-content">
              <!-- 左侧：路线信息 -->
              <div class="ride-route">
                <div class="route-timeline">
                  <div class="timeline-line"></div>
                  <div class="route-point route-from">
                    <div class="point-dot point-from"></div>
                    <div class="route-info">
                      <span class="route-time">{{ getTime(ride.departureTime) }}</span>
                      <span class="route-location">{{ ride.startLocation }}</span>
                    </div>
                  </div>
                  <div class="route-point route-to">
                    <div class="point-dot point-to"></div>
                    <div class="route-info">
                      <span class="route-time">--:--</span>
                      <span class="route-location">{{ ride.endLocation }}</span>
                    </div>
                  </div>
                </div>
                <div class="ride-tags">
                  <el-tag size="small" type="success">车找人</el-tag>
                  <el-tag v-if="ride.notes" size="small">{{ ride.notes }}</el-tag>
                </div>
              </div>

              <!-- 右侧：价格和用户信息 -->
              <div class="ride-info">
                <div class="ride-price">
                  <span class="price-amount">¥{{ ride.price }}</span>
                  <span class="price-label">每人</span>
                </div>
                <div class="ride-user">
                  <div class="user-details">
                    <span class="user-name">{{ ride.driverName || '未知' }}</span>
                    <div class="user-rating">
                      <span class="star-symbol">★</span>
                      <span>4.8</span>
                    </div>
                  </div>
                  <div class="user-avatar">
                    <el-avatar :size="40" />
                  </div>
                </div>
                <div v-if="ride.availableSeats > 0" class="ride-seats">
                  <span>剩余 {{ ride.availableSeats }} 座</span>
                </div>
              </div>
            </div>
          </div>

          <div v-if="filteredRides.length === 0 && !loading" class="empty-state">
            <p>暂无匹配的行程</p>
          </div>
        </div>

        <div class="load-more">
          <el-button text type="primary">加载更多行程...</el-button>
        </div>
      </div>
    </div>

    <!-- 发布需求对话框 -->
    <el-dialog v-model="showDialog" title="发布出行需求" width="600px">
      <el-form :model="form" :rules="rules" ref="formRef" label-width="100px">
        <el-form-item label="出发地" prop="startLocation">
          <el-input v-model="form.startLocation" placeholder="请输入出发地" />
        </el-form-item>
        <el-form-item label="目的地" prop="endLocation">
          <el-input v-model="form.endLocation" placeholder="请输入目的地" />
        </el-form-item>
        <el-form-item label="出发时间" prop="departureTime">
          <el-date-picker
            v-model="form.departureTime"
            type="datetime"
            placeholder="选择出发时间"
            format="YYYY-MM-DD HH:mm"
            value-format="YYYY-MM-DD HH:mm"
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item label="人数" prop="passengerCount">
          <el-input-number v-model="form.passengerCount" :min="1" :max="10" />
        </el-form-item>
        <el-form-item label="备注">
          <el-input
            v-model="form.notes"
            type="textarea"
            :rows="3"
            placeholder="请输入备注信息"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showDialog = false">取消</el-button>
        <el-button type="primary" @click="submitForm">发布</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script>
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import api from '../api'

export default {
  name: 'FindCar',
  setup() {
    const showDialog = ref(false)
    const loading = ref(false)
    const rides = ref([])
    const formRef = ref(null)
    const filterType = ref('all')
    const selectedTimeRange = ref('')

    const searchForm = reactive({
      startLocation: '',
      endLocation: '',
      date: ''
    })

    const form = reactive({
      startLocation: '',
      endLocation: '',
      departureTime: '',
      passengerCount: 1,
      notes: ''
    })

    const rules = {
      startLocation: [{ required: true, message: '请输入出发地', trigger: 'blur' }],
      endLocation: [{ required: true, message: '请输入目的地', trigger: 'blur' }],
      departureTime: [{ required: true, message: '请选择出发时间', trigger: 'change' }],
      passengerCount: [{ required: true, message: '请输入人数', trigger: 'blur' }]
    }

    const filteredRides = computed(() => {
      // 公共列表中隐藏可用座位为 0 的车找人行程
      let result = rides.value.filter((r) => {
        if (r.type === 'find-passenger') {
          return (r.availableSeats ?? 0) > 0
        }
        return true
      })

      if (filterType.value === 'driver') {
        result = result.filter((r) => r.type === 'find-passenger')
      } else if (filterType.value === 'passenger') {
        result = result.filter((r) => r.type === 'find-car')
      }
      return result
    })

    const getTime = (datetime) => {
      if (!datetime) return '--:--'
      const parts = datetime.split(' ')
      return parts.length > 1 ? parts[1].substring(0, 5) : '--:--'
    }

    const fetchRides = async () => {
      loading.value = true
      try {
        const params = {}
        if (searchForm.startLocation) params.startLocation = searchForm.startLocation
        if (searchForm.endLocation) params.endLocation = searchForm.endLocation
        if (searchForm.date) params.date = searchForm.date

        const response = await api.get('/rides/find-car', { params })
        rides.value = response.data
      } catch (error) {
        ElMessage.error('获取行程失败')
      } finally {
        loading.value = false
      }
    }

    const searchRides = () => {
      fetchRides()
    }

    const selectTimeRange = (range) => {
      selectedTimeRange.value = range
      // 这里可以添加时间筛选逻辑
    }

    const submitForm = async () => {
      if (!formRef.value) return
      
      await formRef.value.validate(async (valid) => {
        if (valid) {
          try {
            await api.post('/rides/find-car', form)
            ElMessage.success('发布成功')
            showDialog.value = false
            formRef.value.resetFields()
            fetchRides()
          } catch (error) {
            ElMessage.error('发布失败')
          }
        }
      })
    }

    onMounted(() => {
      fetchRides()
    })

    return {
      showDialog,
      loading,
      rides,
      searchForm,
      form,
      rules,
      formRef,
      filterType,
      selectedTimeRange,
      filteredRides,
      getTime,
      searchRides,
      selectTimeRange,
      submitForm
    }
  }
}
</script>

<style scoped>
.find-car-page {
  min-height: calc(100vh - 70px);
  background: var(--color-background, #f8fafc);
}

/* 搜索头部 */
.search-header {
  background: var(--color-card, #fff);
  border-bottom: 1px solid var(--color-border, #e2e8f0);
  padding: 24px 0;
}

.search-header-inner {
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 16px;
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 16px;
}

.search-input,
.search-date {
  grid-column: span 4;
}

.search-btn {
  grid-column: span 2;
  height: 40px;
  font-weight: bold;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

/* 主内容区 */
.main-content {
  max-width: 1440px;
  margin: 0 auto;
  padding: 32px 16px;
  display: grid;
  grid-template-columns: 1fr 3fr;
  gap: 32px;
}

/* 左侧筛选栏 */
.filters-sidebar {
  display: none;
}

@media (min-width: 1024px) {
  .filters-sidebar {
    display: block;
  }
}

.filter-section {
  margin-bottom: 24px;
}

.filter-title {
  font-weight: bold;
  color: var(--color-foreground, #0f172a);
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
}

.filter-options {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.filter-option {
  cursor: pointer;
  font-size: 14px;
}

.time-options {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.time-option {
  padding: 8px;
  background: rgba(241, 245, 249, 0.5);
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  color: var(--color-muted-foreground, #64748b);
  transition: background 0.2s;
}

.time-option:hover {
  background: var(--color-secondary, #f1f5f9);
}

/* 右侧结果区 */
.results-area {
  min-width: 0;
}

.results-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.results-count {
  font-size: 20px;
  font-weight: bold;
  color: var(--color-foreground, #0f172a);
}

.sort-option {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 14px;
  color: var(--color-muted-foreground, #64748b);
  cursor: pointer;
}

.sort-option:hover {
  color: var(--color-primary, #2563eb);
}

.rides-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.ride-card {
  background: var(--color-card, #fff);
  border: 1px solid var(--color-border, #e2e8f0);
  border-radius: 12px;
  padding: 20px;
  cursor: pointer;
  transition: all 0.3s;
}

.ride-card:hover {
  border-color: rgba(37, 99, 235, 0.3);
  box-shadow: 0 4px 20px -2px rgba(148, 163, 184, 0.15);
}

.ride-card-content {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

@media (min-width: 768px) {
  .ride-card-content {
    flex-direction: row;
    justify-content: space-between;
  }
}

/* 路线信息 */
.ride-route {
  flex: 1;
}

.route-timeline {
  position: relative;
  padding-left: 32px;
  margin-bottom: 24px;
}

.timeline-line {
  position: absolute;
  left: 11px;
  top: 8px;
  bottom: 8px;
  width: 2px;
  background: var(--color-border, #e2e8f0);
  border-radius: 999px;
}

.route-point {
  position: relative;
  margin-bottom: 32px;
}

.point-dot {
  position: absolute;
  left: -21px;
  top: 4px;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: 2px solid;
  background: var(--color-card, #fff);
}

.point-from {
  border-color: var(--color-primary, #2563eb);
}

.point-to {
  border-color: var(--color-destructive, #ef4444);
}

.route-info {
  display: flex;
  flex-direction: column;
}

.route-time {
  font-size: 18px;
  font-weight: bold;
  color: var(--color-foreground, #0f172a);
  margin-bottom: 4px;
}

.route-location {
  color: var(--color-muted-foreground, #64748b);
  font-size: 14px;
}

.ride-tags {
  display: flex;
  align-items: center;
  gap: 8px;
  padding-left: 32px;
  flex-wrap: wrap;
}

/* 价格和用户信息 */
.ride-info {
  display: flex;
  flex-direction: row;
  align-items: flex-end;
  justify-content: space-between;
  padding-left: 16px;
  border-left: 1px solid rgba(226, 232, 240, 0.5);
  min-width: 192px;
}

@media (min-width: 768px) {
  .ride-info {
    flex-direction: column;
    align-items: flex-end;
  }
}

.ride-price {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  margin-bottom: 16px;
}

.price-amount {
  font-size: 24px;
  font-weight: bold;
  color: var(--color-primary, #2563eb);
}

.price-label {
  font-size: 12px;
  color: var(--color-muted-foreground, #64748b);
}

.ride-user {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.user-details {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.user-name {
  font-weight: 500;
  font-size: 14px;
  color: var(--color-foreground, #0f172a);
}

.user-rating {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  font-weight: 500;
  color: var(--color-foreground, #0f172a);
}

.user-rating .el-icon {
  color: #fbbf24;
  fill: #fbbf24;
}

.ride-seats {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  font-weight: 500;
  color: var(--color-muted-foreground, #64748b);
  background: var(--color-secondary, #f1f5f9);
  padding: 4px 8px;
  border-radius: 999px;
  margin-top: 8px;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: var(--color-muted-foreground, #64748b);
}

.load-more {
  margin-top: 32px;
  text-align: center;
}

/* 移动端适配 */
@media (max-width: 1023px) {
  .main-content {
    grid-template-columns: 1fr;
  }

  .search-header-inner {
    grid-template-columns: 1fr;
  }

  .search-input,
  .search-date,
  .search-btn {
    grid-column: span 1;
  }

  .ride-info {
    border-left: none;
    border-top: 1px solid rgba(226, 232, 240, 0.5);
    padding-left: 0;
    padding-top: 16px;
    margin-top: 16px;
    flex-direction: row;
    justify-content: space-between;
  }
}
</style>
