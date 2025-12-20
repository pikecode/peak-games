<template>
  <view class="result-page">
    <!-- 结果头部 -->
    <view class="result-header" :style="{ background: gradeColor }">
      <view class="grade-badge">
        <text class="grade-letter">{{ grade.label }}</text>
      </view>
      <text class="grade-desc">{{ grade.description }}</text>
      <view class="score-display">
        <text class="score-number">{{ totalScore }}</text>
        <text class="score-label">总分</text>
      </view>
    </view>

    <!-- 详细数据 -->
    <view class="stats-card">
      <view class="stats-title">
        <text>训练详情</text>
      </view>

      <view class="stats-grid">
        <view class="stat-item">
          <view class="stat-icon correct">✓</view>
          <view class="stat-info">
            <text class="stat-value">{{ correct }}</text>
            <text class="stat-label">正确</text>
          </view>
        </view>

        <view class="stat-item">
          <view class="stat-icon wrong">✕</view>
          <view class="stat-info">
            <text class="stat-value">{{ wrong }}</text>
            <text class="stat-label">错误</text>
          </view>
        </view>

        <view class="stat-item">
          <view class="stat-icon time">⏱</view>
          <view class="stat-info">
            <text class="stat-value">{{ time }}s</text>
            <text class="stat-label">用时</text>
          </view>
        </view>

        <view class="stat-item">
          <view class="stat-icon combo">🔥</view>
          <view class="stat-info">
            <text class="stat-value">{{ maxCombo }}</text>
            <text class="stat-label">最高连击</text>
          </view>
        </view>
      </view>

      <!-- 分数明细 -->
      <view class="score-breakdown">
        <view class="breakdown-item">
          <text class="breakdown-label">基础分</text>
          <text class="breakdown-value">+{{ baseScore }}</text>
        </view>
        <view class="breakdown-item">
          <text class="breakdown-label">时间加成</text>
          <text class="breakdown-value">+{{ timeBonus }}</text>
        </view>
        <view class="breakdown-item">
          <text class="breakdown-label">连击加成</text>
          <text class="breakdown-value">+{{ comboBonus }}</text>
        </view>
        <view class="breakdown-item total">
          <text class="breakdown-label">总计</text>
          <text class="breakdown-value">{{ totalScore }}</text>
        </view>
      </view>
    </view>

    <!-- 历史最高 -->
    <view class="record-card" v-if="isNewRecord">
      <view class="record-badge">
        <text class="record-icon">🏆</text>
        <text class="record-text">新纪录!</text>
      </view>
    </view>

    <!-- 操作按钮 -->
    <view class="action-buttons">
      <button class="btn btn-primary" @click="playAgain">
        <text class="btn-icon">🔄</text>
        <text class="btn-text">再来一次</text>
      </button>

      <button class="btn btn-secondary" @click="backToSelect">
        <text class="btn-icon">📋</text>
        <text class="btn-text">选择其他</text>
      </button>

      <button class="btn btn-outline" @click="backToHome">
        <text class="btn-icon">🏠</text>
        <text class="btn-text">返回首页</text>
      </button>
    </view>

    <!-- 分享按钮 -->
    <button class="share-btn" open-type="share">
      <text class="share-icon">📤</text>
      <text class="share-text">分享成绩</text>
    </button>
  </view>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { onLoad, onShareAppMessage } from '@dcloudio/uni-app'
import { saveScore, getHighScore, calculateGrade } from '@/utils/score'

const totalScore = ref(0)
const correct = ref(0)
const wrong = ref(0)
const time = ref(0)
const maxCombo = ref(0)
const gameId = ref('')

const baseScore = ref(0)
const timeBonus = ref(0)
const comboBonus = ref(0)

const isNewRecord = ref(false)
const previousBest = ref(0)

const gradeConfig = {
  S: { min: 120, label: 'S', color: 'linear-gradient(135deg, #FFD700, #FFA500)', description: '天才级别!' },
  A: { min: 90, label: 'A', color: 'linear-gradient(135deg, #4ECDC4, #44B8AB)', description: '非常优秀!' },
  B: { min: 60, label: 'B', color: 'linear-gradient(135deg, #6B5CE7, #8B7CF7)', description: '表现良好!' },
  C: { min: 30, label: 'C', color: 'linear-gradient(135deg, #4A90D9, #5BA0E9)', description: '继续努力!' },
  D: { min: 0, label: 'D', color: 'linear-gradient(135deg, #FF6B6B, #FF8B8B)', description: '需要加强!' }
}

const grade = computed(() => {
  for (const g of Object.values(gradeConfig)) {
    if (totalScore.value >= g.min) {
      return g
    }
  }
  return gradeConfig.D
})

const gradeColor = computed(() => grade.value.color)

onLoad((options) => {
  totalScore.value = parseInt(options.score) || 0
  correct.value = parseInt(options.correct) || 0
  wrong.value = parseInt(options.wrong) || 0
  time.value = parseInt(options.time) || 0
  maxCombo.value = parseInt(options.combo) || 0
  gameId.value = options.gameId || ''

  calculateScoreBreakdown()
  checkAndSaveRecord()
})

onShareAppMessage(() => {
  return {
    title: `我在灵活脑学校获得了${totalScore.value}分，等级${grade.value.label}！`,
    path: '/pages/home/index'
  }
})

function calculateScoreBreakdown() {
  // 基础分 = 正确数 * 10
  baseScore.value = correct.value * 10

  // 时间加成（假设总时间60秒）
  const maxTime = 60
  timeBonus.value = Math.max(0, Math.round((maxTime - time.value) / maxTime * 30))

  // 连击加成
  comboBonus.value = Math.max(0, (maxCombo.value - 1) * 5)

  // 如果计算出的总分与传入的不一致，以传入的为准
  const calculated = baseScore.value + timeBonus.value + comboBonus.value
  if (calculated !== totalScore.value) {
    // 调整基础分使总分一致
    baseScore.value = totalScore.value - timeBonus.value - comboBonus.value
  }
}

function checkAndSaveRecord() {
  if (!gameId.value) return

  previousBest.value = getHighScore(gameId.value)

  if (totalScore.value > previousBest.value) {
    isNewRecord.value = true
  }

  // 保存分数
  saveScore(gameId.value, totalScore.value)

  // 更新总游戏次数
  const totalGames = uni.getStorageSync('brain_game_total') || 0
  uni.setStorageSync('brain_game_total', totalGames + 1)
}

function playAgain() {
  // 获取当前游戏的类型
  const gameType = getGameType(gameId.value)

  uni.redirectTo({
    url: `/pages/game/index?gameId=${gameId.value}&difficulty=easy&type=${gameType}`
  })
}

function getGameType(id) {
  if (id.startsWith('memory')) return 'memory'
  if (id.startsWith('calc')) return 'calculate'
  if (id.startsWith('identify')) return 'identify'
  if (id.startsWith('analyze')) return 'analyze'
  if (id.startsWith('intuition')) return 'intuition'
  return 'memory'
}

function backToSelect() {
  uni.redirectTo({
    url: '/pages/select/index'
  })
}

function backToHome() {
  uni.redirectTo({
    url: '/pages/home/index'
  })
}
</script>

<style lang="scss" scoped>
.result-page {
  min-height: 100vh;
  background: #f5f5f5;
  padding-bottom: 40rpx;
}

.result-header {
  padding: 60rpx 40rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  color: #fff;

  .grade-badge {
    width: 160rpx;
    height: 160rpx;
    background: rgba(255, 255, 255, 0.2);
    border-radius: 80rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 20rpx;
    animation: bounceIn 0.6s ease;

    .grade-letter {
      font-size: 100rpx;
      font-weight: bold;
    }
  }

  .grade-desc {
    font-size: 32rpx;
    margin-bottom: 30rpx;
  }

  .score-display {
    display: flex;
    flex-direction: column;
    align-items: center;

    .score-number {
      font-size: 80rpx;
      font-weight: bold;
    }

    .score-label {
      font-size: 28rpx;
      opacity: 0.9;
    }
  }
}

.stats-card {
  margin: -40rpx 30rpx 30rpx;
  background: #fff;
  border-radius: 24rpx;
  padding: 30rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.08);

  .stats-title {
    margin-bottom: 24rpx;

    text {
      font-size: 30rpx;
      font-weight: bold;
      color: #333;
    }
  }

  .stats-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16rpx;
    margin-bottom: 30rpx;

    .stat-item {
      display: flex;
      flex-direction: column;
      align-items: center;

      .stat-icon {
        width: 60rpx;
        height: 60rpx;
        border-radius: 30rpx;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 28rpx;
        margin-bottom: 10rpx;

        &.correct { background: #E8F5E9; color: #4CAF50; }
        &.wrong { background: #FFEBEE; color: #F44336; }
        &.time { background: #E3F2FD; color: #2196F3; }
        &.combo { background: #FFF3E0; color: #FF9800; }
      }

      .stat-info {
        display: flex;
        flex-direction: column;
        align-items: center;

        .stat-value {
          font-size: 32rpx;
          font-weight: bold;
          color: #333;
        }

        .stat-label {
          font-size: 22rpx;
          color: #999;
        }
      }
    }
  }

  .score-breakdown {
    border-top: 1rpx solid #f0f0f0;
    padding-top: 20rpx;

    .breakdown-item {
      display: flex;
      justify-content: space-between;
      padding: 12rpx 0;

      .breakdown-label {
        font-size: 26rpx;
        color: #666;
      }

      .breakdown-value {
        font-size: 26rpx;
        color: #4ECDC4;
        font-weight: bold;
      }

      &.total {
        border-top: 1rpx dashed #e0e0e0;
        margin-top: 10rpx;
        padding-top: 20rpx;

        .breakdown-label,
        .breakdown-value {
          font-size: 30rpx;
          color: #6B5CE7;
        }
      }
    }
  }
}

.record-card {
  margin: 0 30rpx 30rpx;

  .record-badge {
    background: linear-gradient(135deg, #FFD700, #FFA500);
    border-radius: 20rpx;
    padding: 24rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    animation: pulse 1s infinite;

    .record-icon {
      font-size: 40rpx;
      margin-right: 12rpx;
    }

    .record-text {
      font-size: 32rpx;
      font-weight: bold;
      color: #fff;
    }
  }
}

.action-buttons {
  padding: 0 30rpx;

  .btn {
    width: 100%;
    height: 90rpx;
    border-radius: 45rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 20rpx;
    border: none;

    &::after {
      border: none;
    }

    .btn-icon {
      font-size: 32rpx;
      margin-right: 12rpx;
    }

    .btn-text {
      font-size: 30rpx;
      font-weight: bold;
    }

    &.btn-primary {
      background: linear-gradient(135deg, #6B5CE7, #8B7CF7);
      color: #fff;
    }

    &.btn-secondary {
      background: #4ECDC4;
      color: #fff;
    }

    &.btn-outline {
      background: #fff;
      border: 2rpx solid #ddd;

      .btn-text {
        color: #666;
      }
    }
  }
}

.share-btn {
  margin: 20rpx 30rpx;
  background: #fff;
  border-radius: 45rpx;
  height: 80rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;

  &::after {
    border: none;
  }

  .share-icon {
    font-size: 28rpx;
    margin-right: 10rpx;
  }

  .share-text {
    font-size: 28rpx;
    color: #666;
  }
}

@keyframes bounceIn {
  0% { transform: scale(0); }
  50% { transform: scale(1.2); }
  100% { transform: scale(1); }
}

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.02); }
}
</style>
