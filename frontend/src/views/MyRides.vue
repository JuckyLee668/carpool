<template>
  <div class="my-rides-page">
    <div class="page-container">
      <h1 class="page-title">我的行程</h1>

      <!-- 我发布的行程 -->
      <div class="section-block">
        <h2 class="section-title">
          <span class="section-icon">✏️</span>
          我发布的行程
        </h2>
        <div class="rides-list" v-loading="loading">
          <div
            v-for="ride in publishedRides"
            :key="ride._id"
            class="ride-card"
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
                    {{ ride.status === 'active' ? '进行中' : '已结束' }}
                  </el-tag>
                  <el-tag v-if="ride.notes" size="small">{{ ride.notes }}</el-tag>
                </div>
              </div>

              <!-- 右侧：价格和操作 -->
              <div class="ride-info">
                <div v-if="ride.type === 'find-passenger'" class="ride-price">
                  <span class="price-amount">¥{{ ride.price }}</span>
                  <span class="price-label">每人</span>
                </div>
                <div v-if="ride.availableSeats > 0" class="ride-seats">
                  <span>剩余 {{ ride.availableSeats }} 座</span>
                </div>
                <!-- 满员后显示出行详细信息（乘客信息） -->
                <div
                  v-if="ride.type === 'find-passenger' && (ride.availableSeats ?? 0) === 0 && getRidePassengers(ride._id).length"
                  class="ride-passengers"
                >
                  <div class="passengers-title">乘客信息</div>
                  <ul class="passengers-list">
                    <li
                      v-for="p in getRidePassengers(ride._id)"
                      :key="p._id"
                      class="passenger-item"
                    >
                      <div class="passenger-main">
                        <span class="passenger-name">{{ p.user?.username || '乘客' }}</span>
                        <span class="passenger-count">{{ p.passengerCount }} 人</span>
                      </div>
                      <div v-if="p.user?.phone" class="passenger-phone">
                        联系方式：{{ p.user.phone }}
                      </div>
                    </li>
                  </ul>
                </div>
                <div class="ride-actions">
                  <el-button size="small" @click="editRide(ride)">编辑</el-button>
                  <el-button size="small" type="danger" @click="deleteRide(ride._id)">
                    删除
                  </el-button>
                </div>
              </div>
            </div>
          </div>

          <div v-if="publishedRides.length === 0 && !loading" class="empty-state">
            <div class="empty-icon">
              <span class="empty-symbol">🚗</span>
            </div>
            <p>暂无发布的行程</p>
          </div>
        </div>
      </div>

      <!-- 我参与的行程 -->
      <div class="section-block">
        <h2 class="section-title">
          <span class="section-icon">👤</span>
          我参与的行程
        </h2>
        <div class="rides-list" v-loading="loading">
          <div
            v-for="ride in joinedRides"
            :key="ride._id"
            class="ride-card"
            @click="$router.push(`/ride/${ride._id}`)"
          >
            <div class="ride-card-content">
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
                    {{ ride.status === 'active' ? '进行中' : '已结束' }}
                  </el-tag>
                </div>
              </div>

              <div class="ride-info">
                <div v-if="ride.type === 'find-passenger'" class="ride-price">
                  <span class="price-amount">¥{{ ride.price }}</span>
                  <span class="price-label">每人</span>
                </div>
                <div class="ride-actions">
                  <el-button size="small" type="danger" @click.stop="cancelJoin(ride._id)">
                    取消参与
                  </el-button>
                </div>
              </div>
            </div>
          </div>

          <div v-if="joinedRides.length === 0 && !loading" class="empty-state">
            <div class="empty-icon">
              <span class="empty-symbol">👤</span>
            </div>
            <p>暂无参与的行程</p>
          </div>
        </div>
      </div>

      <!-- 行程申请(车主) -->
      <div class="section-block">
        <h2 class="section-title">
          <span class="section-icon">🔔</span>
          行程申请
        </h2>
        <div class="rides-list" v-loading="loading">
          <div
            v-for="request in rideRequests"
            :key="request._id"
            class="request-card"
          >
            <div class="request-content">
              <div class="request-ride-info">
                <div class="request-route">
                  <span class="request-location">{{ request.ride.startLocation }}</span>
                  <span class="request-arrow">→</span>
                  <span class="request-location">{{ request.ride.endLocation }}</span>
                </div>
                <div class="request-meta">
                  <span class="request-time">{{ request.ride.departureTime }}</span>
                  <el-tag
                    :type="request.status === 'pending' ? 'warning' : (request.status === 'approved' ? 'success' : 'info')"
                    size="small"
                  >
                    {{
                      request.status === 'pending'
                        ? '待处理'
                        : request.status === 'approved'
                          ? '已同意'
                          : '已拒绝'
                    }}
                  </el-tag>
                </div>
              </div>

              <div class="request-user-info">
                <div class="request-user">
                  <el-avatar :size="40" />
                  <div class="request-user-details">
                    <span class="request-username">{{ request.user.username }}</span>
                    <span class="request-count">{{ request.passengerCount }} 人</span>
                    <span
                      v-if="request.user.phone"
                      class="request-phone"
                    >
                      电话：{{ request.user.phone }}
                    </span>
                  </div>
                </div>
                <div v-if="request.status === 'pending'" class="request-actions">
                  <el-button
                    size="small"
                    type="success"
                    @click="handleRequest(request, 'approve')"
                  >
                    同意
                  </el-button>
                  <el-button
                    size="small"
                    type="danger"
                    @click="handleRequest(request, 'reject')"
                  >
                    拒绝
                  </el-button>
                </div>
              </div>
            </div>
          </div>

          <div v-if="rideRequests.length === 0 && !loading" class="empty-state">
            <div class="empty-icon">
              <span class="empty-symbol">🔔</span>
            </div>
            <p>暂无行程申请</p>
          </div>
        </div>
      </div>
    </div>

    <!-- 编辑行程对话框 -->
    <el-dialog v-model="editDialogVisible" title="编辑行程" width="600px">
      <el-form :model="editForm" :rules="editRules" ref="editFormRef" label-width="100px">
        <el-form-item label="类型">
          <el-tag :type="editForm.type === 'find-car' ? 'primary' : 'success'">
            {{ editForm.type === 'find-car' ? '人找车' : '车找人' }}
          </el-tag>
        </el-form-item>
        <el-form-item label="出发地" prop="startLocation">
          <el-input v-model="editForm.startLocation" />
        </el-form-item>
        <el-form-item label="目的地" prop="endLocation">
          <el-input v-model="editForm.endLocation" />
        </el-form-item>
        <el-form-item label="出发时间" prop="departureTime">
          <el-date-picker
            v-model="editForm.departureTime"
            type="datetime"
            placeholder="选择出发时间"
            format="YYYY-MM-DD HH:mm"
            value-format="YYYY-MM-DD HH:mm"
            style="width: 100%"
          />
        </el-form-item>

        <el-form-item
          v-if="editForm.type === 'find-car'"
          label="乘客人数"
          prop="passengerCount"
        >
          <el-input-number v-model="editForm.passengerCount" :min="1" :max="10" />
        </el-form-item>

        <template v-if="editForm.type === 'find-passenger'">
          <el-form-item label="可用座位" prop="availableSeats">
            <el-input-number v-model="editForm.availableSeats" :min="0" :max="10" />
          </el-form-item>
          <el-form-item label="价格/人" prop="price">
            <el-input-number v-model="editForm.price" :min="0" :precision="2" />
          </el-form-item>
          <el-form-item label="车型">
            <el-input v-model="editForm.carModel" />
          </el-form-item>
          <el-form-item label="车牌号">
            <el-input v-model="editForm.licensePlate" />
          </el-form-item>
          <el-form-item label="联系方式">
            <el-input v-model="editForm.contact" />
          </el-form-item>
        </template>

        <el-form-item label="备注">
          <el-input v-model="editForm.notes" type="textarea" :rows="3" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="editDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitEdit">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import api from '../api'

export default {
  name: 'MyRides',
  setup() {
    const loading = ref(false)
    const publishedRides = ref([])
    const joinedRides = ref([])
    const rideRequests = ref([])
    const editDialogVisible = ref(false)
    const editFormRef = ref(null)
    const editForm = reactive({
      _id: '',
      type: '',
      startLocation: '',
      endLocation: '',
      departureTime: '',
      passengerCount: 1,
      availableSeats: 0,
      price: 0,
      carModel: '',
      licensePlate: '',
      contact: '',
      notes: ''
    })

    const editRules = {
      startLocation: [{ required: true, message: '请输入出发地', trigger: 'blur' }],
      endLocation: [{ required: true, message: '请输入目的地', trigger: 'blur' }],
      departureTime: [{ required: true, message: '请选择出发时间', trigger: 'change' }]
    }

    const getTime = (datetime) => {
      if (!datetime) return '--:--'
      const parts = datetime.split(' ')
      return parts.length > 1 ? parts[1].substring(0, 5) : '--:--'
    }

    const fetchMyRides = async () => {
      loading.value = true
      try {
        const [publishedRes, joinedRes] = await Promise.all([
          api.get('/rides/my-published'),
          api.get('/rides/my-joined')
        ])
        publishedRides.value = publishedRes.data
        joinedRides.value = joinedRes.data
        await fetchRideRequests(publishedRes.data)
      } catch (error) {
        ElMessage.error('获取行程失败')
      } finally {
        loading.value = false
      }
    }

    const fetchRideRequests = async (published) => {
      const allRequests = []
      for (const ride of published) {
        try {
          const res = await api.get(`/rides/${ride._id}/join-requests`)
          res.data.forEach((req) => {
            allRequests.push({
              ...req,
              ride
            })
          })
        } catch (e) {
          // 单个行程失败忽略
        }
      }
      rideRequests.value = allRequests
    }

    const editRide = (ride) => {
      editForm._id = ride._id
      editForm.type = ride.type
      editForm.startLocation = ride.startLocation
      editForm.endLocation = ride.endLocation
      editForm.departureTime = ride.departureTime
      editForm.passengerCount = ride.passengerCount || 1
      editForm.availableSeats = ride.availableSeats || 0
      editForm.price = ride.price || 0
      editForm.carModel = ride.carModel || ''
      editForm.licensePlate = ride.licensePlate || ''
      editForm.contact = ride.contact || ''
      editForm.notes = ride.notes || ''
      editDialogVisible.value = true
    }

    const deleteRide = async (id) => {
      try {
        await ElMessageBox.confirm('确定要删除这个行程吗？', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        })
        await api.delete(`/rides/${id}`)
        ElMessage.success('删除成功')
        fetchMyRides()
      } catch (error) {
        if (error !== 'cancel') {
          ElMessage.error('删除失败')
        }
      }
    }

    const cancelJoin = async (id) => {
      try {
        await ElMessageBox.confirm('确定要取消参与这个行程吗？', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        })
        await api.post(`/rides/${id}/cancel-join`)
        ElMessage.success('取消成功')
        fetchMyRides()
      } catch (error) {
        if (error !== 'cancel') {
          ElMessage.error('取消失败')
        }
      }
    }

    const handleRequest = async (row, action) => {
      try {
        await ElMessageBox.confirm(
          `确定要${action === 'approve' ? '同意' : '拒绝'}该申请吗？`,
          '提示',
          {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          }
        )
        await api.post(`/rides/${row.ride._id}/join-requests/${row._id}/handle`, {
          action
        })
        ElMessage.success(action === 'approve' ? '已同意申请' : '已拒绝申请')
        fetchMyRides()
      } catch (error) {
        if (error !== 'cancel') {
          ElMessage.error('操作失败')
        }
      }
    }

    const submitEdit = async () => {
      if (!editFormRef.value) return
      await editFormRef.value.validate(async (valid) => {
        if (!valid) return
        try {
          const payload = {
            startLocation: editForm.startLocation,
            endLocation: editForm.endLocation,
            departureTime: editForm.departureTime,
            notes: editForm.notes
          }
          if (editForm.type === 'find-car') {
            payload.passengerCount = editForm.passengerCount
          } else if (editForm.type === 'find-passenger') {
            payload.availableSeats = editForm.availableSeats
            payload.price = editForm.price
            payload.carModel = editForm.carModel
            payload.licensePlate = editForm.licensePlate
            payload.contact = editForm.contact
          }
          await api.put(`/rides/${editForm._id}`, payload)
          ElMessage.success('修改成功')
          editDialogVisible.value = false
          fetchMyRides()
        } catch (error) {
          ElMessage.error(error.response?.data?.message || '修改失败')
        }
      })
    }

    // 获取某个行程已同意的乘客列表（用于车主查看满员行程的乘客信息）
    const getRidePassengers = (rideId) => {
      return rideRequests.value.filter(
        (r) => r.ride._id === rideId && r.status === 'approved'
      )
    }

    onMounted(() => {
      fetchMyRides()
    })

    return {
      loading,
      publishedRides,
      joinedRides,
      rideRequests,
      editRide,
      deleteRide,
      cancelJoin,
      handleRequest,
      editDialogVisible,
      editForm,
      editFormRef,
      editRules,
      submitEdit,
      getTime,
      getRidePassengers
    }
  }
}
</script>

<style scoped>
.my-rides-page {
  min-height: calc(100vh - 70px);
  background: var(--color-background, #f8fafc);
  padding: 48px 16px;
}

.page-container {
  max-width: 1440px;
  margin: 0 auto;
}

.page-title {
  font-size: 30px;
  font-weight: bold;
  color: var(--color-foreground, #0f172a);
  margin-bottom: 40px;
}

/* 区块样式 */
.section-block {
  margin-bottom: 48px;
}

.section-block:last-child {
  margin-bottom: 0;
}

.section-title {
  font-size: 20px;
  font-weight: bold;
  color: var(--color-foreground, #0f172a);
  margin-bottom: 24px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding-bottom: 12px;
  border-bottom: 2px solid var(--color-border, #e2e8f0);
}

.section-title .el-icon {
  color: var(--color-primary, #2563eb);
}

.rides-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* 行程卡片 */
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

/* 价格和操作 */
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
  margin-bottom: 12px;
}

.price-amount {
  font-size: 24px;
  font-weight: bold;
  color: var(--color-primary, #2563eb);
  line-height: 1.1;
}

.price-label {
  font-size: 12px;
  color: var(--color-muted-foreground, #64748b);
  line-height: 1.1;
  margin-top: 2px;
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

/* 乘客信息 */
.ride-passengers {
  width: 100%;
  margin-top: 6px;
  margin-bottom: 10px;
  font-size: 12px;
  color: var(--color-foreground, #0f172a);
}

.passengers-title {
  font-weight: 600;
  margin-bottom: 4px;
}

.passengers-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.passenger-item {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  row-gap: 3px;
}

.passenger-main {
  display: flex;
  gap: 6px;
}

.passenger-name {
  font-weight: 500;
}

.passenger-count {
  color: var(--color-muted-foreground, #64748b);
}

.passenger-phone {
  color: var(--color-muted-foreground, #64748b);
}

.ride-actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

/* 申请卡片 */
.request-card {
  background: var(--color-card, #fff);
  border: 1px solid var(--color-border, #e2e8f0);
  border-radius: 12px;
  padding: 20px;
  transition: all 0.3s;
}

.request-card:hover {
  border-color: rgba(37, 99, 235, 0.3);
  box-shadow: 0 4px 20px -2px rgba(148, 163, 184, 0.15);
}

.request-content {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

@media (min-width: 768px) {
  .request-content {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
}

.request-ride-info {
  flex: 1;
}

.request-route {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
}

.request-location {
  font-weight: 500;
  color: var(--color-foreground, #0f172a);
}

.request-arrow {
  color: var(--color-muted-foreground, #64748b);
}

.request-meta {
  display: flex;
  align-items: center;
  gap: 12px;
}

.request-time {
  font-size: 14px;
  color: var(--color-muted-foreground, #64748b);
}

.request-user-info {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-end;
}

@media (min-width: 768px) {
  .request-user-info {
    align-items: flex-end;
  }
}

.request-user {
  display: flex;
  align-items: center;
  gap: 12px;
}

.request-user-details {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
}

.request-username {
  font-weight: 500;
  color: var(--color-foreground, #0f172a);
  font-size: 14px;
}

.request-count {
  font-size: 12px;
  color: var(--color-muted-foreground, #64748b);
}

.request-phone {
  font-size: 12px;
  color: var(--color-muted-foreground, #64748b);
}

.request-actions {
  display: flex;
  gap: 8px;
}

/* 空状态 */
.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: var(--color-muted-foreground, #64748b);
}

.empty-icon {
  margin-bottom: 16px;
  opacity: 0.5;
}

.empty-state p {
  font-size: 14px;
}

/* 移动端适配 */
@media (max-width: 767px) {
  .my-rides-page {
    padding: 24px 12px;
  }

  .page-title {
    font-size: 24px;
    margin-bottom: 32px;
  }

  .section-block {
    margin-bottom: 32px;
  }

  .section-title {
    font-size: 18px;
    margin-bottom: 16px;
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

  .request-content {
    flex-direction: column;
    align-items: flex-start;
  }

  .request-user-info {
    width: 100%;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
}
</style>
