<template>
  <div class="ride-detail-page" v-loading="loading">
    <div class="page-container">
      <el-button
        text
        class="back-btn"
        @click="$router.back()"
      >
        <span>←</span>
        <span>返回</span>
      </el-button>

      <div v-if="ride" class="detail-content">
        <!-- 主行程卡片 -->
        <el-card class="ride-card" shadow="never">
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
                <el-tag
                  :type="ride.type === 'find-car' ? 'primary' : 'success'"
                  size="small"
                >
                  {{ ride.type === 'find-car' ? '人找车' : '车找人' }}
                </el-tag>
                <el-tag
                  :type="ride.status === 'active' ? 'success' : 'info'"
                  size="small"
                >
                  {{ ride.status === 'active' ? '进行中' : (ride.status === 'completed' ? '已结束' : '已取消') }}
                </el-tag>
                <el-tag v-if="ride.notes" size="small">{{ ride.notes }}</el-tag>
              </div>
            </div>

            <!-- 右侧：价格和用户信息 -->
            <div class="ride-info">
              <div v-if="ride.type === 'find-passenger' && ride.price" class="ride-price">
                <span class="price-amount">¥{{ ride.price }}</span>
                <span class="price-label">每人</span>
              </div>
              <div v-if="ride.availableSeats > 0" class="ride-seats">
                <span>剩余 {{ ride.availableSeats }} 座</span>
              </div>
              <div class="ride-user">
                <div class="user-details">
                  <span class="user-name">{{ ride.userId?.username || '未知' }}</span>
                  <div class="user-rating">
                    <span class="star-symbol">★</span>
                    <span>4.8</span>
                  </div>
                </div>
                <div class="user-avatar">
                  <el-avatar :size="40" />
                </div>
              </div>
            </div>
          </div>
        </el-card>

        <!-- 详细信息卡片 -->
        <el-card class="info-card" shadow="never">
          <template #header>
            <h3 class="card-title">行程详情</h3>
          </template>
          <div class="info-grid">
            <div class="info-item">
              <span class="info-label">出发时间</span>
              <span class="info-value">{{ ride.departureTime }}</span>
            </div>
            <div class="info-item" v-if="ride.type === 'find-car'">
              <span class="info-label">乘客人数</span>
              <span class="info-value">{{ ride.passengerCount || 1 }} 人</span>
            </div>
            <div class="info-item" v-if="ride.type === 'find-passenger'">
              <span class="info-label">可用座位</span>
              <span class="info-value">{{ ride.availableSeats || 0 }} 座</span>
            </div>
            <div class="info-item" v-if="ride.carModel">
              <span class="info-label">车型</span>
              <span class="info-value">{{ ride.carModel }}</span>
            </div>
            <div class="info-item" v-if="ride.licensePlate">
              <span class="info-label">车牌号</span>
              <span class="info-value">{{ ride.licensePlate }}</span>
            </div>
            <div class="info-item" v-if="ride.contact">
              <span class="info-label">联系方式</span>
              <span class="info-value">{{ ride.contact }}</span>
            </div>
            <div class="info-item info-item-full" v-if="ride.notes">
              <span class="info-label">备注</span>
              <span class="info-value">{{ ride.notes }}</span>
            </div>
          </div>
        </el-card>

        <!-- 操作按钮 -->
        <div class="action-buttons">
          <el-button
            v-if="canApplyJoin"
            type="primary"
            size="large"
            :loading="applying"
            @click="applyJoin"
            class="apply-btn"
          >
            <span>👤 申请加入</span>
          </el-button>
        </div>
      </div>

      <el-empty v-else description="未找到该行程或已被删除" />
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import api from '../api'

export default {
  name: 'RideDetail',
  setup() {
    const route = useRoute()
    const loading = ref(false)
    const ride = ref(null)
    const currentUser = ref(null)
    const applying = ref(false)

    const getTime = (datetime) => {
      if (!datetime) return '--:--'
      const parts = datetime.split(' ')
      return parts.length > 1 ? parts[1].substring(0, 5) : '--:--'
    }

    const fetchRide = async () => {
      loading.value = true
      try {
        const id = route.params.id
        const res = await api.get(`/rides/${id}`)
        ride.value = res.data
      } catch (error) {
        ElMessage.error(error.response?.data?.message || '获取行程详情失败')
      } finally {
        loading.value = false
      }
    }

    const fetchCurrentUser = async () => {
      try {
        const res = await api.get('/auth/me')
        currentUser.value = res.data
      } catch (e) {
        // 忽略，路由本身已校验登录
      }
    }

    const canApplyJoin = computed(() => {
      if (!ride.value || !currentUser.value) return false
      if (ride.value.type !== 'find-passenger') return false
      if (ride.value.status !== 'active') return false
      if ((ride.value.availableSeats || 0) <= 0) return false
      // 不能申请加入自己发布的行程
      const ownerId = ride.value.userId?._id || ride.value.userId?.id
      return ownerId && ownerId !== currentUser.value.id
    })

    const applyJoin = async () => {
      if (!ride.value) return
      try {
        applying.value = true
        await api.post(`/rides/${ride.value._id}/join`, {
          passengerCount: 1
        })
        ElMessage.success('已提交申请，等待车主同意')
      } catch (error) {
        ElMessage.error(error.response?.data?.message || '申请加入失败')
      } finally {
        applying.value = false
      }
    }

    onMounted(() => {
      fetchRide()
      fetchCurrentUser()
    })

    return {
      loading,
      ride,
      canApplyJoin,
      applying,
      applyJoin,
      getTime
    }
  }
}
</script>

<style scoped>
.ride-detail-page {
  min-height: calc(100vh - 70px);
  background: var(--color-background, #f8fafc);
  padding: 48px 16px;
}

.page-container {
  max-width: 800px;
  margin: 0 auto;
}

.back-btn {
  margin-bottom: 24px;
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--color-muted-foreground, #64748b);
  font-weight: 500;
}

.back-btn:hover {
  color: var(--color-primary, #2563eb);
}

.detail-content {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

/* 行程卡片 */
.ride-card {
  border-radius: 12px;
  border: 1px solid var(--color-border, #e2e8f0);
}

.ride-card :deep(.el-card__body) {
  padding: 24px;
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
  margin-bottom: 16px;
}

.ride-user {
  display: flex;
  align-items: center;
  gap: 8px;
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

/* 详细信息卡片 */
.info-card {
  border-radius: 12px;
  border: 1px solid var(--color-border, #e2e8f0);
}

.info-card :deep(.el-card__header) {
  padding: 16px 24px;
  border-bottom: 1px solid var(--color-border, #e2e8f0);
}

.info-card :deep(.el-card__body) {
  padding: 24px;
}

.card-title {
  font-size: 18px;
  font-weight: bold;
  color: var(--color-foreground, #0f172a);
  margin: 0;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.info-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.info-item-full {
  grid-column: span 2;
}

.info-label {
  font-size: 12px;
  color: var(--color-muted-foreground, #64748b);
}

.info-value {
  font-size: 14px;
  font-weight: 500;
  color: var(--color-foreground, #0f172a);
}

/* 操作按钮 */
.action-buttons {
  display: flex;
  justify-content: center;
  padding-top: 8px;
}

.apply-btn {
  min-width: 200px;
  height: 48px;
  font-size: 16px;
  font-weight: bold;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

/* 移动端适配 */
@media (max-width: 767px) {
  .ride-detail-page {
    padding: 24px 12px;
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

  .info-grid {
    grid-template-columns: 1fr;
  }

  .info-item-full {
    grid-column: span 1;
  }
}
</style>
