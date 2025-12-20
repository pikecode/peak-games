<template>
  <view class="select-page">
    <!-- 分类标签 -->
    <view class="tabs">
      <view
        v-for="tab in tabs"
        :key="tab.type"
        class="tab-item"
        :class="{ active: currentType === tab.type }"
        :style="currentType === tab.type ? { backgroundColor: tab.color } : {}"
        @click="switchTab(tab.type)"
      >
        <text class="tab-icon">{{ tab.icon }}</text>
        <text class="tab-name">{{ tab.name }}</text>
      </view>
    </view>

    <!-- 游戏列表 -->
    <view class="game-list">
      <view class="list-header">
        <text class="header-title">{{ currentCategory.name }}训练</text>
        <text class="header-desc">{{ currentCategory.desc }}</text>
      </view>

      <view
        v-for="game in currentGames"
        :key="game.id"
        class="game-card"
        @click="selectGame(game)"
      >
        <view class="game-icon" :style="{ backgroundColor: currentCategory.color }">
          <text class="icon-text">{{ game.icon }}</text>
        </view>
        <view class="game-info">
          <text class="game-name">{{ game.name }}</text>
          <text class="game-desc">{{ game.desc }}</text>
          <view class="game-meta">
            <text class="difficulty" :class="game.difficulty">{{ difficultyText[game.difficulty] }}</text>
            <text class="best-score" v-if="game.bestScore">最高: {{ game.bestScore }}分</text>
          </view>
        </view>
        <view class="game-arrow">
          <text>›</text>
        </view>
      </view>
    </view>

    <!-- 难度选择弹窗 -->
    <view class="difficulty-modal" v-if="showModal" @click="closeModal">
      <view class="modal-content" @click.stop>
        <text class="modal-title">选择难度</text>
        <view class="difficulty-options">
          <view
            v-for="level in difficultyLevels"
            :key="level.key"
            class="difficulty-item"
            :class="level.key"
            @click="startGame(level.key)"
          >
            <text class="level-name">{{ level.name }}</text>
            <text class="level-desc">{{ level.desc }}</text>
          </view>
        </view>
        <button class="cancel-btn" @click="closeModal">取消</button>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { getHighScore } from '@/utils/score'

const currentType = ref('memory')
const showModal = ref(false)
const selectedGame = ref(null)

const tabs = ref([
  { type: 'memory', name: '记忆', icon: '🎯', color: '#FF6B6B' },
  { type: 'calculate', name: '计算', icon: '🔢', color: '#4ECDC4' },
  { type: 'identify', name: '识别', icon: '👁', color: '#FFE66D' },
  { type: 'analyze', name: '分析', icon: '📊', color: '#4A90D9' },
  { type: 'intuition', name: '直觉', icon: '⚡', color: '#9B59B6' }
])

const categories = {
  memory: { name: '记忆力', desc: '训练短期记忆和图形记忆能力', color: '#FF6B6B' },
  calculate: { name: '计算力', desc: '提升数学运算速度和准确度', color: '#4ECDC4' },
  identify: { name: '识别力', desc: '增强图形识别和观察能力', color: '#FFE66D' },
  analyze: { name: '分析力', desc: '锻炼逻辑推理和分析能力', color: '#4A90D9' },
  intuition: { name: '直觉力', desc: '提高快速反应和直觉判断', color: '#9B59B6' }
}

const gameList = {
  memory: [
    { id: 'memory_card', name: '卡片记忆', icon: '🃏', desc: '记住翻开的卡片位置', difficulty: 'easy' },
    { id: 'memory_sequence', name: '顺序记忆', icon: '🔢', desc: '按顺序记住闪现的数字', difficulty: 'medium' },
    { id: 'memory_pattern', name: '图案记忆', icon: '🎨', desc: '记住并还原图案', difficulty: 'hard' }
  ],
  calculate: [
    { id: 'calc_basic', name: '速算挑战', icon: '➕', desc: '快速完成加减乘除', difficulty: 'easy' },
    { id: 'calc_compare', name: '大小比较', icon: '⚖️', desc: '比较两边算式的大小', difficulty: 'medium' },
    { id: 'calc_fill', name: '填空计算', icon: '❓', desc: '填入正确的数字', difficulty: 'hard' }
  ],
  identify: [
    { id: 'identify_diff', name: '找不同', icon: '🔍', desc: '找出两图的不同之处', difficulty: 'easy' },
    { id: 'identify_count', name: '数量统计', icon: '📊', desc: '快速数出物品数量', difficulty: 'medium' },
    { id: 'identify_shape', name: '图形匹配', icon: '🔷', desc: '找出相同的图形', difficulty: 'hard' }
  ],
  analyze: [
    { id: 'analyze_sequence', name: '规律推理', icon: '🧩', desc: '找出数列的规律', difficulty: 'medium' },
    { id: 'analyze_logic', name: '逻辑推断', icon: '💭', desc: '根据条件推断答案', difficulty: 'hard' }
  ],
  intuition: [
    { id: 'intuition_color', name: '颜色反应', icon: '🎨', desc: '快速点击指定颜色', difficulty: 'easy' },
    { id: 'intuition_direction', name: '方向判断', icon: '🧭', desc: '快速判断箭头方向', difficulty: 'medium' }
  ]
}

const difficultyLevels = [
  { key: 'easy', name: '简单', desc: '30秒 / 基础题目' },
  { key: 'medium', name: '普通', desc: '45秒 / 中等难度' },
  { key: 'hard', name: '困难', desc: '60秒 / 高难度挑战' }
]

const difficultyText = {
  easy: '简单',
  medium: '普通',
  hard: '困难'
}

const currentCategory = computed(() => categories[currentType.value])

const currentGames = computed(() => {
  const games = gameList[currentType.value] || []
  return games.map(game => ({
    ...game,
    bestScore: getHighScore(game.id)
  }))
})

onLoad((options) => {
  if (options.type && categories[options.type]) {
    currentType.value = options.type
  }
})

function switchTab(type) {
  currentType.value = type
}

function selectGame(game) {
  selectedGame.value = game
  showModal.value = true
}

function closeModal() {
  showModal.value = false
  selectedGame.value = null
}

function startGame(difficulty) {
  if (!selectedGame.value) return
  closeModal()
  uni.navigateTo({
    url: `/pages/game/index?gameId=${selectedGame.value.id}&difficulty=${difficulty}&type=${currentType.value}`
  })
}
</script>

<style lang="scss" scoped>
.select-page {
  min-height: 100vh;
  background: #f5f5f5;
}

.tabs {
  display: flex;
  background: #fff;
  padding: 20rpx 10rpx;
  overflow-x: auto;
  white-space: nowrap;

  .tab-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 16rpx 24rpx;
    margin: 0 8rpx;
    border-radius: 16rpx;
    background: #f5f5f5;
    transition: all 0.3s;

    &.active {
      .tab-icon, .tab-name {
        color: #fff;
      }
    }

    .tab-icon {
      font-size: 36rpx;
      margin-bottom: 6rpx;
    }

    .tab-name {
      font-size: 24rpx;
      color: #666;
    }
  }
}

.game-list {
  padding: 30rpx;

  .list-header {
    margin-bottom: 30rpx;

    .header-title {
      font-size: 36rpx;
      font-weight: bold;
      color: #333;
      display: block;
      margin-bottom: 8rpx;
    }

    .header-desc {
      font-size: 26rpx;
      color: #999;
    }
  }

  .game-card {
    display: flex;
    align-items: center;
    background: #fff;
    padding: 30rpx;
    border-radius: 20rpx;
    margin-bottom: 20rpx;
    box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.06);

    .game-icon {
      width: 100rpx;
      height: 100rpx;
      border-radius: 20rpx;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-right: 24rpx;

      .icon-text {
        font-size: 48rpx;
      }
    }

    .game-info {
      flex: 1;

      .game-name {
        font-size: 32rpx;
        font-weight: bold;
        color: #333;
        display: block;
        margin-bottom: 8rpx;
      }

      .game-desc {
        font-size: 26rpx;
        color: #999;
        display: block;
        margin-bottom: 12rpx;
      }

      .game-meta {
        display: flex;
        align-items: center;

        .difficulty {
          font-size: 22rpx;
          padding: 4rpx 12rpx;
          border-radius: 8rpx;
          margin-right: 16rpx;

          &.easy {
            background: #E8F5E9;
            color: #4CAF50;
          }

          &.medium {
            background: #FFF3E0;
            color: #FF9800;
          }

          &.hard {
            background: #FFEBEE;
            color: #F44336;
          }
        }

        .best-score {
          font-size: 22rpx;
          color: #6B5CE7;
        }
      }
    }

    .game-arrow {
      font-size: 40rpx;
      color: #ccc;
    }
  }
}

.difficulty-modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;

  .modal-content {
    width: 600rpx;
    background: #fff;
    border-radius: 24rpx;
    padding: 40rpx;

    .modal-title {
      font-size: 36rpx;
      font-weight: bold;
      color: #333;
      text-align: center;
      display: block;
      margin-bottom: 30rpx;
    }

    .difficulty-options {
      .difficulty-item {
        padding: 30rpx;
        border-radius: 16rpx;
        margin-bottom: 20rpx;
        text-align: center;

        &.easy {
          background: linear-gradient(135deg, #81C784, #4CAF50);
        }

        &.medium {
          background: linear-gradient(135deg, #FFB74D, #FF9800);
        }

        &.hard {
          background: linear-gradient(135deg, #E57373, #F44336);
        }

        .level-name {
          font-size: 32rpx;
          font-weight: bold;
          color: #fff;
          display: block;
          margin-bottom: 8rpx;
        }

        .level-desc {
          font-size: 24rpx;
          color: rgba(255, 255, 255, 0.9);
        }
      }
    }

    .cancel-btn {
      width: 100%;
      height: 80rpx;
      background: #f5f5f5;
      border-radius: 40rpx;
      border: none;
      font-size: 28rpx;
      color: #666;
      margin-top: 10rpx;

      &::after {
        border: none;
      }
    }
  }
}
</style>
