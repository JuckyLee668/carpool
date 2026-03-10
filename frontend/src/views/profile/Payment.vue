<template>
  <div class="settings-page">
    <div class="settings-container">
      <div class="page-header">
        <el-button text class="back-button" @click="goBack">
          <span class="back-icon">‹</span>
        </el-button>
        <h1 class="page-title">支付设置</h1>
      </div>
      <el-card class="form-card" shadow="never">
        <div class="payment-content">
          <div class="payment-method">
            <h4 class="method-title">支付方式</h4>
            <div class="method-list">
              <div class="method-item">
                <div class="method-info">
                  <span class="method-icon">💳</span>
                  <div class="method-details">
                    <div class="method-name">银行卡</div>
                    <div class="method-desc">未绑定</div>
                  </div>
                </div>
                <el-button text type="primary" size="small">添加</el-button>
              </div>
              <div class="method-item">
                <div class="method-info">
                  <span class="method-icon">📱</span>
                  <div class="method-details">
                    <div class="method-name">支付宝</div>
                    <div class="method-desc">未绑定</div>
                  </div>
                </div>
                <el-button text type="primary" size="small">添加</el-button>
              </div>
              <div class="method-item">
                <div class="method-info">
                  <span class="method-icon">💚</span>
                  <div class="method-details">
                    <div class="method-name">微信支付</div>
                    <div class="method-desc">未绑定</div>
                  </div>
                </div>
                <el-button text type="primary" size="small">添加</el-button>
              </div>
            </div>
          </div>
        </div>
      </el-card>
    </div>
  </div>
</template>

<script>
import { useRouter } from 'vue-router'

export default {
  name: 'Payment',
  setup() {
    const router = useRouter()

    const goBack = () => {
      router.back()
    }

    return {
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

.payment-content {
  width: 100%;
}

.method-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--color-foreground, #0f172a);
  margin-bottom: 16px;
}

.method-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.method-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  border: 1px solid var(--color-border, #e2e8f0);
  border-radius: 8px;
  transition: all 0.2s;
}

.method-item:hover {
  border-color: rgba(37, 99, 235, 0.3);
  background: var(--color-secondary, #f1f5f9);
}

.method-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.method-icon {
  font-size: 24px;
}

.method-details {
  display: flex;
  flex-direction: column;
}

.method-name {
  font-weight: 500;
  color: var(--color-foreground, #0f172a);
  margin-bottom: 4px;
}

.method-desc {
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
