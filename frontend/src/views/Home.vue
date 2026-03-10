<template>
  <div class="home-page">
    <!-- 顶部英雄区：参考 example Home.tsx 布局 -->
    <section class="hero">
      <!-- 背景光斑 -->
      <div class="hero-bg">
        <div class="blob blob-1"></div>
        <div class="blob blob-2"></div>
      </div>

      <div class="hero-inner">
        <div class="hero-text">
          <h1>
            人找车，车找人<br />让出行更简单
          </h1>
          <p>
            连接乘客与车主，共享旅程，分摊成本，结识新朋友。
          </p>
        </div>

        <!-- 中间搜索卡片：参考 example 中 SearchForm 的结构风格 -->
        <el-card class="search-card" shadow="never">
          <!-- tab 切换：我要找车 / 我是车主 -->
          <div class="search-tabs">
            <button
              class="search-tab"
              :class="{ active: mode === 'find-car' }"
              @click="mode = 'find-car'"
            >
              <span class="tab-icon">👤</span>
              <span>我要找车</span>
            </button>
            <button
              class="search-tab"
              :class="{ active: mode === 'find-passenger' }"
              @click="mode = 'find-passenger'"
            >
              <span class="tab-icon">🚗</span>
              <span>我是车主</span>
            </button>
          </div>

          <!-- 搜索表单 -->
          <el-form
            :model="searchForm"
            class="search-form-grid"
            @submit.prevent="handleSearch"
          >
            <el-form-item class="search-item">
              <el-input
                v-model="searchForm.startLocation"
                placeholder="出发地"
                clearable
              />
            </el-form-item>
            <el-form-item class="search-item">
              <el-input
                v-model="searchForm.endLocation"
                placeholder="目的地"
                clearable
              />
            </el-form-item>
            <el-form-item class="search-item">
              <el-date-picker
                v-model="searchForm.date"
                type="date"
                value-format="YYYY-MM-DD"
                placeholder="出发日期"
                style="width: 100%"
              />
            </el-form-item>
            <el-form-item class="search-item">
              <el-input-number
                v-model="searchForm.passengers"
                :min="1"
                :max="6"
                controls-position="right"
                style="width: 100%"
              />
            </el-form-item>
            <el-form-item class="search-item search-submit">
              <el-button
                type="primary"
                round
                native-type="submit"
                class="search-button"
              >
                {{ mode === 'find-car' ? '搜索顺路司机' : '发布顺风车' }}
              </el-button>
            </el-form-item>
          </el-form>
        </el-card>
      </div>
    </section>

    <!-- hero 下方空隙 -->
    <div class="hero-spacer"></div>

    <!-- 热门路线区：参考 example 中“热门路线” -->
    <section class="popular-section">
      <div class="popular-header">
        <div>
          <h2>热门路线</h2>
          <p>最受欢迎的通勤与周末出游路线</p>
        </div>
        <el-button text type="primary" @click="goFindCar" class="popular-more">
          查看更多
        </el-button>
      </div>

      <div class="popular-grid">
        <el-card
          v-for="(route, index) in popularRoutes"
          :key="index"
          class="popular-card"
          shadow="hover"
          @click="goFindCar"
        >
          <span class="popular-title">{{ route }}</span>
          <span class="popular-arrow">→</span>
        </el-card>
      </div>
    </section>

    <!-- 平台优势区：参考 example FeatureSection -->
    <section class="feature-section">
      <div class="feature-header">
        <h2>为什么选择我们的顺风车？</h2>
        <p>不仅是出行工具，更是一个互助友好的出行社区。</p>
      </div>
      <div class="feature-grid">
        <div
          v-for="(f, idx) in features"
          :key="idx"
          class="feature-card"
        >
          <div class="feature-icon">{{ f.icon }}</div>
          <h3>{{ f.title }}</h3>
          <p>{{ f.desc }}</p>
        </div>
      </div>
    </section>

    <!-- 最新行程，用卡片列表替代表格，更贴近 example 的 RideCard 风格 -->
    <section class="recent-section">
      <div class="recent-header">
        <h2>最新行程</h2>
      </div>
      <div class="recent-list" v-loading="loading">
        <el-empty v-if="!loading && !recentRides.length" description="暂无行程" />
        <div
          v-else
          v-for="ride in recentRides"
          v-if="!(ride.type === 'find-passenger' && (ride.availableSeats ?? 0) === 0)"
          :key="ride._id"
          class="ride-card"
          @click="viewDetails(ride)"
        >
          <div class="ride-main">
            <div class="ride-type">
              <el-tag :type="ride.type === 'find-car' ? 'primary' : 'success'" size="small">
                {{ ride.type === 'find-car' ? '人找车' : '车找人' }}
              </el-tag>
            </div>
            <div class="ride-route">
              <div class="ride-from">{{ ride.startLocation }}</div>
              <div class="ride-arrow">→</div>
              <div class="ride-to">{{ ride.endLocation }}</div>
            </div>
            <div class="ride-meta">
              <span class="ride-time">{{ ride.departureTime }}</span>
              <span class="ride-seats">座位：{{ ride.availableSeats ?? ride.seats ?? '-' }}</span>
            </div>
          </div>
          <div class="ride-side">
            <div class="ride-price" v-if="ride.price">¥{{ ride.price }}</div>
            <el-button type="primary" link>查看详情</el-button>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import api from '../api'

export default {
  name: 'Home',
  setup() {
    const router = useRouter()
    const mode = ref('find-car')
    const searchForm = reactive({
      startLocation: '',
      endLocation: '',
      date: '',
      passengers: 1
    })
    const recentRides = ref([])
    const loading = ref(false)

    const fetchRecentRides = async () => {
      loading.value = true
      try {
        const response = await api.get('/rides/recent')
        recentRides.value = response.data
      } catch (error) {
        console.error('获取最新行程失败:', error)
      } finally {
        loading.value = false
      }
    }

    const handleSearch = () => {
      const query = {
        startLocation: searchForm.startLocation || undefined,
        endLocation: searchForm.endLocation || undefined,
        date: searchForm.date || undefined
      }
      if (mode.value === 'find-car') {
        router.push({ path: '/find-car', query })
      } else {
        router.push({ path: '/find-passenger', query })
      }
    }

    const viewDetails = (ride) => {
      router.push(`/ride/${ride._id}`)
    }

    const goFindCar = () => {
      router.push('/find-car')
    }

    const features = [
      {
        icon: '￥',
        title: '经济实惠',
        desc: '与他人分摊出行成本，无论长途还是短途，都能为您节省开支。'
      },
      {
        icon: '盾',
        title: '安全可靠',
        desc: '实名认证用户与评价体系，让每一次顺风车出行更安心。'
      },
      {
        icon: '叶',
        title: '绿色环保',
        desc: '提高车辆利用率，减少碳排放，为城市环保出一份力。'
      }
    ]

    onMounted(() => {
      fetchRecentRides()
    })

    return {
      mode,
      searchForm,
      recentRides,
      loading,
      viewDetails,
      handleSearch,
      goFindCar,
      features
    }
  }
}
</script>

<style scoped>
.home-page {
  min-height: 100vh;
}

.hero {
  position: relative;
  padding: 3rem 1rem 5rem;
  background: linear-gradient(to bottom, rgba(239, 246, 255, 0.8), #f8fafc);
  overflow: hidden;
}

.hero-bg {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}

.blob {
  position: absolute;
  border-radius: 999px;
  filter: blur(60px);
}

.blob-1 {
  top: -20%;
  right: -10%;
  width: 480px;
  height: 480px;
  background: rgba(37, 99, 235, 0.18);
}

.blob-2 {
  top: 20%;
  left: -10%;
  width: 360px;
  height: 360px;
  background: rgba(56, 189, 248, 0.18);
}

.hero-inner {
  position: relative;
  max-width: 960px;
  margin: 0 auto;
  z-index: 1;
}

.hero-text {
  text-align: center;
  max-width: 720px;
  margin: 0 auto 2.5rem;
}

.hero-text h1 {
  font-size: 2.5rem;
  line-height: 1.2;
  font-weight: 800;
  background: linear-gradient(to right, #0f172a, #1d4ed8);
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
  margin-bottom: 1rem;
}

.hero-text p {
  font-size: 1.05rem;
  color: #64748b;
}

.search-card {
  border-radius: 1.25rem;
}

.search-tabs {
  display: inline-flex;
  padding: 4px;
  border-radius: 999px;
  background: #e5edff;
  margin-bottom: 1.5rem;
}

.search-tab {
  border: none;
  background: transparent;
  padding: 0.5rem 1.25rem;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.9rem;
  color: #64748b;
  cursor: pointer;
  transition: all 0.2s;
}

.tab-icon {
  font-size: 1rem;
}

.search-tab.active {
  background: #ffffff;
  color: #2563eb;
  box-shadow: 0 8px 24px rgba(37, 99, 235, 0.12);
}

.search-form-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 0.75rem;
}

.search-item {
  margin-bottom: 0;
}

.search-submit {
  display: flex;
  align-items: stretch;
}

.search-button {
  width: 100%;
  height: 100%;
  font-weight: 600;
}

.hero-spacer {
  height: 3rem;
}

.popular-section,
.feature-section,
.recent-section {
  max-width: 960px;
  margin: 0 auto 2.5rem;
  padding: 0 1rem;
}

.popular-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 1.5rem;
}

.popular-header h2 {
  font-size: 1.4rem;
  font-weight: 700;
}

.popular-header p {
  font-size: 0.9rem;
  color: #6b7280;
}

.popular-more {
  font-size: 0.9rem;
}

.popular-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1rem;
}

.popular-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  transition: all 0.2s;
}

.popular-card:hover .popular-title {
  color: #2563eb;
}

.popular-card:hover .popular-arrow {
  transform: translateX(3px);
}

.popular-title {
  font-weight: 600;
}

.popular-arrow {
  font-size: 1.1rem;
  color: #9ca3af;
  transition: transform 0.2s;
}

.feature-section {
  padding-top: 1rem;
}

.feature-header {
  text-align: center;
  margin-bottom: 2rem;
}

.feature-header h2 {
  font-size: 1.5rem;
  font-weight: 700;
}

.feature-header p {
  font-size: 0.95rem;
  color: #6b7280;
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1.5rem;
}

.feature-card {
  text-align: center;
  padding: 1.25rem;
  border-radius: 1.25rem;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  transition: background 0.2s, transform 0.2s, box-shadow 0.2s;
}

.feature-card:hover {
  background: #eff6ff;
  transform: translateY(-2px);
  box-shadow: 0 18px 45px rgba(15, 23, 42, 0.08);
}

.feature-icon {
  width: 40px;
  height: 40px;
  border-radius: 999px;
  background: #eff6ff;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 0.75rem;
  color: #2563eb;
  font-weight: 700;
}

.feature-card h3 {
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.feature-card p {
  font-size: 0.9rem;
  color: #6b7280;
}

.recent-section {
  margin-bottom: 3rem;
}

.recent-header {
  margin-bottom: 1rem;
}

.recent-header h2 {
  font-size: 1.3rem;
  font-weight: 700;
}

.recent-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.ride-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.9rem 1rem;
  border-radius: 1rem;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  cursor: pointer;
  transition: box-shadow 0.2s, border-color 0.2s, transform 0.2s;
}

.ride-card:hover {
  box-shadow: 0 18px 45px rgba(15, 23, 42, 0.06);
  border-color: rgba(37, 99, 235, 0.4);
  transform: translateY(-1px);
}

.ride-main {
  flex: 1;
  min-width: 0;
}

.ride-type {
  margin-bottom: 0.35rem;
}

.ride-route {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-weight: 600;
}

.ride-from,
.ride-to {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ride-arrow {
  color: #9ca3af;
}

.ride-meta {
  margin-top: 0.25rem;
  font-size: 0.8rem;
  color: #6b7280;
  display: flex;
  gap: 0.75rem;
}

.ride-side {
  text-align: right;
  margin-left: 1rem;
}

.ride-price {
  font-size: 1.1rem;
  font-weight: 700;
  color: #2563eb;
  margin-bottom: 0.2rem;
}

@media (max-width: 768px) {
  .hero {
    padding: 2.25rem 1rem 3.5rem;
  }

  .hero-text h1 {
    font-size: 2rem;
  }

  .search-form-grid {
    grid-template-columns: 1fr;
  }

  .hero-spacer {
    height: 2rem;
  }

  .popular-section,
  .feature-section,
  .recent-section {
    padding: 0 0.75rem;
  }

  .ride-card {
    flex-direction: column;
    align-items: flex-start;
  }

  .ride-side {
    margin-left: 0;
    margin-top: 0.5rem;
  }
}
</style>
