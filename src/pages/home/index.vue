<template>
  <view class="home">
    <!-- 头部区域 -->
    <view class="header">
      <view class="brain-icon">
        <text class="icon-text">🧠</text>
      </view>
      <text class="title">灵活脑学校</text>
      <text class="subtitle">每天训练，让大脑更灵活</text>
    </view>

    <!-- 用户信息卡片 -->
    <view class="user-card">
      <view class="user-info">
        <view class="avatar">
          <text class="avatar-text">{{ userInitial }}</text>
        </view>
        <view class="user-detail">
          <text class="nickname">{{ nickname }}</text>
          <text class="level">脑力等级: {{ brainLevel }}</text>
        </view>
      </view>
      <view class="stats">
        <view class="stat-item">
          <text class="stat-value">{{ totalGames }}</text>
          <text class="stat-label">训练次数</text>
        </view>
        <view class="stat-item">
          <text class="stat-value">{{ highestScore }}</text>
          <text class="stat-label">最高分</text>
        </view>
      </view>
    </view>

    <!-- 快速开始按钮 -->
    <view class="start-section">
      <button class="start-btn" @click="startTraining">
        <text class="btn-text">开始训练</text>
        <text class="btn-icon">▶</text>
      </button>
    </view>

    <!-- 训练分类 -->
    <view class="categories">
      <text class="section-title">训练分类</text>
      <view class="category-grid">
        <view
          v-for="category in categories"
          :key="category.type"
          class="category-item"
          :style="{ backgroundColor: category.color }"
          @click="goToCategory(category.type)"
        >
          <text class="category-icon">{{ category.icon }}</text>
          <text class="category-name">{{ category.name }}</text>
          <text class="category-desc">{{ category.desc }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { getHighScore } from '@/utils/score'

const nickname = ref('训练生')
const totalGames = ref(0)
const highestScore = ref(0)

const userInitial = computed(() => nickname.value.charAt(0))

const brainLevel = computed(() => {
  if (highestScore.value >= 150) return 'S 天才'
  if (highestScore.value >= 120) return 'A 优秀'
  if (highestScore.value >= 90) return 'B 良好'
  if (highestScore.value >= 60) return 'C 普通'
  return 'D 新手'
})

const categories = ref([
  { type: 'memory', name: '记忆力', icon: '🎯', color: '#FF6B6B', desc: '图形记忆训练' },
  { type: 'calculate', name: '计算力', icon: '🔢', color: '#4ECDC4', desc: '数学运算训练' },
  { type: 'identify', name: '识别力', icon: '👁', color: '#FFE66D', desc: '图形识别训练' },
  { type: 'analyze', name: '分析力', icon: '📊', color: '#4A90D9', desc: '逻辑推理训练' },
  { type: 'intuition', name: '直觉力', icon: '⚡', color: '#9B59B6', desc: '快速反应训练' }
])

onMounted(() => {
  loadUserData()
})

function loadUserData() {
  const games = uni.getStorageSync('brain_game_total') || 0
  totalGames.value = games

  // 获取所有游戏类型的最高分
  const types = ['memory', 'calculate', 'identify', 'analyze', 'intuition']
  let maxScore = 0
  types.forEach(type => {
    const score = getHighScore(type)
    if (score > maxScore) maxScore = score
  })
  highestScore.value = maxScore
}

function startTraining() {
  uni.navigateTo({
    url: '/pages/select/index'
  })
}

function goToCategory(type) {
  uni.navigateTo({
    url: `/pages/select/index?type=${type}`
  })
}
</script>

<style lang="scss" scoped>
.home {
  min-height: 100vh;
  background: linear-gradient(180deg, #6B5CE7 0%, #8B7CF7 100%);
  padding-bottom: 40rpx;
}

.header {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 60rpx 0 40rpx;

  .brain-icon {
    width: 120rpx;
    height: 120rpx;
    background: rgba(255, 255, 255, 0.2);
    border-radius: 60rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 20rpx;

    .icon-text {
      font-size: 60rpx;
    }
  }

  .title {
    font-size: 48rpx;
    font-weight: bold;
    color: #fff;
    margin-bottom: 10rpx;
  }

  .subtitle {
    font-size: 28rpx;
    color: rgba(255, 255, 255, 0.8);
  }
}

.user-card {
  margin: 0 30rpx 30rpx;
  background: #fff;
  border-radius: 24rpx;
  padding: 30rpx;
  box-shadow: 0 8rpx 32rpx rgba(0, 0, 0, 0.1);

  .user-info {
    display: flex;
    align-items: center;
    margin-bottom: 30rpx;
    padding-bottom: 30rpx;
    border-bottom: 1rpx solid #f0f0f0;

    .avatar {
      width: 80rpx;
      height: 80rpx;
      background: linear-gradient(135deg, #6B5CE7, #8B7CF7);
      border-radius: 40rpx;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-right: 20rpx;

      .avatar-text {
        color: #fff;
        font-size: 36rpx;
        font-weight: bold;
      }
    }

    .user-detail {
      display: flex;
      flex-direction: column;

      .nickname {
        font-size: 32rpx;
        font-weight: bold;
        color: #333;
        margin-bottom: 6rpx;
      }

      .level {
        font-size: 24rpx;
        color: #666;
      }
    }
  }

  .stats {
    display: flex;
    justify-content: space-around;

    .stat-item {
      display: flex;
      flex-direction: column;
      align-items: center;

      .stat-value {
        font-size: 40rpx;
        font-weight: bold;
        color: #6B5CE7;
      }

      .stat-label {
        font-size: 24rpx;
        color: #999;
        margin-top: 6rpx;
      }
    }
  }
}

.start-section {
  padding: 0 30rpx 40rpx;

  .start-btn {
    width: 100%;
    height: 100rpx;
    background: linear-gradient(135deg, #FFE66D, #FFC107);
    border-radius: 50rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    border: none;
    box-shadow: 0 8rpx 24rpx rgba(255, 193, 7, 0.4);

    &::after {
      border: none;
    }

    .btn-text {
      font-size: 36rpx;
      font-weight: bold;
      color: #333;
      margin-right: 16rpx;
    }

    .btn-icon {
      font-size: 32rpx;
      color: #333;
    }
  }
}

.categories {
  background: #fff;
  border-radius: 32rpx 32rpx 0 0;
  padding: 40rpx 30rpx;
  min-height: 400rpx;

  .section-title {
    font-size: 32rpx;
    font-weight: bold;
    color: #333;
    margin-bottom: 30rpx;
    display: block;
  }

  .category-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20rpx;

    .category-item {
      padding: 30rpx 20rpx;
      border-radius: 20rpx;
      display: flex;
      flex-direction: column;
      align-items: center;

      .category-icon {
        font-size: 48rpx;
        margin-bottom: 12rpx;
      }

      .category-name {
        font-size: 28rpx;
        font-weight: bold;
        color: #fff;
        margin-bottom: 6rpx;
      }

      .category-desc {
        font-size: 22rpx;
        color: rgba(255, 255, 255, 0.9);
      }
    }
  }
}
</style>
