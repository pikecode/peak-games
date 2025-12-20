<template>
  <view class="game-page">
    <!-- 游戏头部信息 -->
    <view class="game-header">
      <view class="header-left">
        <text class="game-title">{{ currentGameName }}</text>
      </view>
      <view class="header-center">
        <view class="timer" :class="{ warning: timeRemaining <= 10 }">
          <text class="timer-icon">⏱</text>
          <text class="timer-text">{{ formatTime }}</text>
        </view>
      </view>
      <view class="header-right">
        <view class="score-display">
          <text class="score-label">得分</text>
          <text class="score-value">{{ score }}</text>
        </view>
      </view>
    </view>

    <!-- 游戏进度条 -->
    <view class="progress-bar">
      <view class="progress-fill" :style="{ width: progressWidth }"></view>
    </view>

    <!-- 游戏内容区域 -->
    <view class="game-content">
      <!-- 准备倒计时 -->
      <view v-if="gameState === 'ready'" class="ready-screen">
        <view class="countdown-circle">
          <text class="countdown-number">{{ readyCount }}</text>
        </view>
        <text class="ready-text">准备开始</text>
      </view>

      <!-- 记忆类游戏 -->
      <MemoryCardGame
        v-else-if="gameState === 'playing' && gameType === 'memory'"
        :difficulty="difficulty"
        :game-id="gameId"
        @correct="onCorrect"
        @wrong="onWrong"
        @complete="onGameComplete"
      />

      <!-- 计算类游戏 -->
      <CalculateGame
        v-else-if="gameState === 'playing' && gameType === 'calculate'"
        :difficulty="difficulty"
        :game-id="gameId"
        @correct="onCorrect"
        @wrong="onWrong"
        @complete="onGameComplete"
      />

      <!-- 识别类游戏 -->
      <IdentifyGame
        v-else-if="gameState === 'playing' && gameType === 'identify'"
        :difficulty="difficulty"
        :game-id="gameId"
        @correct="onCorrect"
        @wrong="onWrong"
        @complete="onGameComplete"
      />

      <!-- 暂停界面 -->
      <view v-else-if="gameState === 'paused'" class="pause-screen">
        <text class="pause-icon">⏸</text>
        <text class="pause-text">游戏暂停</text>
        <button class="resume-btn" @click="resumeGame">继续游戏</button>
      </view>
    </view>

    <!-- 连击提示 -->
    <view v-if="showCombo && combo > 1" class="combo-toast">
      <text class="combo-text">{{ combo }} 连击!</text>
    </view>

    <!-- 底部操作栏 -->
    <view class="game-footer">
      <button class="footer-btn" @click="pauseGame">
        <text class="btn-icon">⏸</text>
        <text class="btn-text">暂停</text>
      </button>
      <view class="combo-display">
        <text class="combo-label">连击</text>
        <text class="combo-value">x{{ combo }}</text>
      </view>
      <button class="footer-btn" @click="exitGame">
        <text class="btn-icon">✕</text>
        <text class="btn-text">退出</text>
      </button>
    </view>
  </view>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { GameTimer } from '@/utils/timer'
import { playSound } from '@/utils/audio'
import MemoryCardGame from '@/components/games/memory/MemoryCardGame.vue'
import CalculateGame from '@/components/games/calculate/CalculateGame.vue'
import IdentifyGame from '@/components/games/identify/IdentifyGame.vue'

const gameId = ref('')
const gameType = ref('')
const difficulty = ref('easy')
const gameState = ref('ready') // ready, playing, paused, ended
const readyCount = ref(3)

const score = ref(0)
const combo = ref(0)
const showCombo = ref(false)
const correctCount = ref(0)
const wrongCount = ref(0)

const timeRemaining = ref(30)
const maxTime = ref(30)
let timer = null

const gameNames = {
  memory_card: '卡片记忆',
  memory_sequence: '顺序记忆',
  memory_pattern: '图案记忆',
  calc_basic: '速算挑战',
  calc_compare: '大小比较',
  calc_fill: '填空计算',
  identify_diff: '找不同',
  identify_count: '数量统计',
  identify_shape: '图形匹配'
}

const difficultyTime = {
  easy: 30,
  medium: 45,
  hard: 60
}

const currentGameName = computed(() => gameNames[gameId.value] || '游戏')

const formatTime = computed(() => {
  const minutes = Math.floor(timeRemaining.value / 60)
  const seconds = timeRemaining.value % 60
  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
})

const progressWidth = computed(() => {
  return `${(timeRemaining.value / maxTime.value) * 100}%`
})

onLoad((options) => {
  gameId.value = options.gameId || 'memory_card'
  difficulty.value = options.difficulty || 'easy'
  gameType.value = options.type || 'memory'

  maxTime.value = difficultyTime[difficulty.value]
  timeRemaining.value = maxTime.value

  startReadyCountdown()
})

onUnmounted(() => {
  if (timer) timer.stop()
})

function startReadyCountdown() {
  readyCount.value = 3
  playSound('countdown')

  const countdown = setInterval(() => {
    readyCount.value--
    if (readyCount.value <= 0) {
      clearInterval(countdown)
      startGame()
    }
  }, 1000)
}

function startGame() {
  gameState.value = 'playing'
  playSound('start')

  timer = new GameTimer(
    maxTime.value,
    (remaining) => {
      timeRemaining.value = remaining
      if (remaining === 10) {
        playSound('countdown')
      }
    },
    () => {
      endGame()
    }
  )
  timer.start()
}

function pauseGame() {
  if (gameState.value !== 'playing') return
  gameState.value = 'paused'
  if (timer) timer.pause()
}

function resumeGame() {
  gameState.value = 'playing'
  if (timer) timer.resume()
}

function onCorrect(points = 10) {
  correctCount.value++
  combo.value++
  showCombo.value = true
  playSound('correct')

  // 计算得分（包含连击加成）
  const comboBonus = Math.min((combo.value - 1) * 2, 20)
  score.value += points + comboBonus

  // 显示连击提示
  setTimeout(() => {
    showCombo.value = false
  }, 800)
}

function onWrong() {
  wrongCount.value++
  combo.value = 0
  playSound('wrong')
}

function onGameComplete() {
  endGame()
}

function endGame() {
  gameState.value = 'ended'
  if (timer) timer.stop()
  playSound('complete')

  // 跳转到结果页
  uni.redirectTo({
    url: `/pages/result/index?score=${score.value}&correct=${correctCount.value}&wrong=${wrongCount.value}&time=${maxTime.value - timeRemaining.value}&gameId=${gameId.value}&combo=${combo.value}`
  })
}

function exitGame() {
  uni.showModal({
    title: '确认退出',
    content: '退出后本次游戏记录将不会保存',
    success: (res) => {
      if (res.confirm) {
        if (timer) timer.stop()
        uni.navigateBack()
      }
    }
  })
}
</script>

<style lang="scss" scoped>
.game-page {
  min-height: 100vh;
  background: #f5f5f5;
  display: flex;
  flex-direction: column;
}

.game-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20rpx 30rpx;
  background: #fff;

  .header-left {
    flex: 1;

    .game-title {
      font-size: 28rpx;
      font-weight: bold;
      color: #333;
    }
  }

  .header-center {
    .timer {
      display: flex;
      align-items: center;
      background: #6B5CE7;
      padding: 10rpx 24rpx;
      border-radius: 30rpx;

      &.warning {
        background: #FF6B6B;
        animation: pulse 1s infinite;
      }

      .timer-icon {
        font-size: 28rpx;
        margin-right: 8rpx;
      }

      .timer-text {
        font-size: 32rpx;
        font-weight: bold;
        color: #fff;
      }
    }
  }

  .header-right {
    flex: 1;
    display: flex;
    justify-content: flex-end;

    .score-display {
      display: flex;
      flex-direction: column;
      align-items: flex-end;

      .score-label {
        font-size: 22rpx;
        color: #999;
      }

      .score-value {
        font-size: 36rpx;
        font-weight: bold;
        color: #6B5CE7;
      }
    }
  }
}

.progress-bar {
  height: 8rpx;
  background: #e0e0e0;

  .progress-fill {
    height: 100%;
    background: linear-gradient(90deg, #6B5CE7, #8B7CF7);
    transition: width 1s linear;
  }
}

.game-content {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 30rpx;
}

.ready-screen {
  display: flex;
  flex-direction: column;
  align-items: center;

  .countdown-circle {
    width: 200rpx;
    height: 200rpx;
    border-radius: 100rpx;
    background: linear-gradient(135deg, #6B5CE7, #8B7CF7);
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 30rpx;
    animation: scaleIn 0.3s ease;

    .countdown-number {
      font-size: 100rpx;
      font-weight: bold;
      color: #fff;
    }
  }

  .ready-text {
    font-size: 32rpx;
    color: #666;
  }
}

.pause-screen {
  display: flex;
  flex-direction: column;
  align-items: center;

  .pause-icon {
    font-size: 100rpx;
    margin-bottom: 20rpx;
  }

  .pause-text {
    font-size: 36rpx;
    font-weight: bold;
    color: #333;
    margin-bottom: 40rpx;
  }

  .resume-btn {
    width: 300rpx;
    height: 80rpx;
    background: linear-gradient(135deg, #6B5CE7, #8B7CF7);
    border-radius: 40rpx;
    border: none;
    color: #fff;
    font-size: 30rpx;

    &::after {
      border: none;
    }
  }
}

.combo-toast {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: rgba(107, 92, 231, 0.9);
  padding: 20rpx 60rpx;
  border-radius: 40rpx;
  animation: comboIn 0.5s ease;
  z-index: 100;

  .combo-text {
    font-size: 40rpx;
    font-weight: bold;
    color: #fff;
  }
}

.game-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20rpx 40rpx;
  background: #fff;
  box-shadow: 0 -4rpx 16rpx rgba(0, 0, 0, 0.05);

  .footer-btn {
    display: flex;
    flex-direction: column;
    align-items: center;
    background: transparent;
    border: none;
    padding: 10rpx 30rpx;

    &::after {
      border: none;
    }

    .btn-icon {
      font-size: 36rpx;
      margin-bottom: 4rpx;
    }

    .btn-text {
      font-size: 22rpx;
      color: #666;
    }
  }

  .combo-display {
    display: flex;
    flex-direction: column;
    align-items: center;

    .combo-label {
      font-size: 22rpx;
      color: #999;
    }

    .combo-value {
      font-size: 32rpx;
      font-weight: bold;
      color: #FF6B6B;
    }
  }
}

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}

@keyframes scaleIn {
  0% { transform: scale(0); }
  100% { transform: scale(1); }
}

@keyframes comboIn {
  0% { transform: translate(-50%, -50%) scale(0.5); opacity: 0; }
  50% { transform: translate(-50%, -50%) scale(1.2); }
  100% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
}
</style>
