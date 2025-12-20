<template>
  <view class="identify-game">
    <!-- 数量统计游戏 -->
    <view v-if="gameId === 'identify_count'" class="count-game">
      <view class="game-tip">
        <text>快速数出 {{ targetIcon }} 的数量</text>
      </view>

      <view class="icons-area">
        <view
          v-for="(item, index) in iconGrid"
          :key="index"
          class="icon-item"
        >
          <text>{{ item }}</text>
        </view>
      </view>

      <view class="options-row">
        <view
          v-for="option in countOptions"
          :key="option"
          class="count-option"
          :class="{
            correct: showResult && option === correctCount,
            wrong: showResult && selectedAnswer === option && option !== correctCount
          }"
          @click="selectCount(option)"
        >
          <text>{{ option }}</text>
        </view>
      </view>

      <view class="progress-text">
        <text>第 {{ currentRound }} / {{ totalRounds }} 轮</text>
      </view>
    </view>

    <!-- 图形匹配游戏 -->
    <view v-else-if="gameId === 'identify_shape'" class="shape-game">
      <view class="game-tip">
        <text>找出与目标相同的图形</text>
      </view>

      <view class="target-shape">
        <view class="shape-box target" :style="targetStyle">
          <text class="shape-icon">{{ targetShape.icon }}</text>
        </view>
        <text class="target-label">目标图形</text>
      </view>

      <view class="shape-options">
        <view
          v-for="(shape, index) in shapeOptions"
          :key="index"
          class="shape-box option"
          :style="{ backgroundColor: shape.color }"
          :class="{
            correct: showResult && shape.icon === targetShape.icon && shape.color === targetShape.color,
            wrong: showResult && selectedShapeIndex === index && (shape.icon !== targetShape.icon || shape.color !== targetShape.color)
          }"
          @click="selectShape(index, shape)"
        >
          <text class="shape-icon">{{ shape.icon }}</text>
        </view>
      </view>

      <view class="progress-text">
        <text>第 {{ currentRound }} / {{ totalRounds }} 轮</text>
      </view>
    </view>

    <!-- 找不同游戏 -->
    <view v-else class="diff-game">
      <view class="game-tip">
        <text>找出不同的那一个</text>
      </view>

      <view class="diff-grid">
        <view
          v-for="(item, index) in diffGrid"
          :key="index"
          class="diff-item"
          :class="{
            correct: showResult && index === differentIndex,
            wrong: showResult && selectedDiffIndex === index && index !== differentIndex
          }"
          @click="selectDiff(index)"
        >
          <text class="diff-icon">{{ item.icon }}</text>
        </view>
      </view>

      <view class="progress-text">
        <text>第 {{ currentRound }} / {{ totalRounds }} 轮</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

const props = defineProps({
  difficulty: {
    type: String,
    default: 'easy'
  },
  gameId: {
    type: String,
    default: 'identify_count'
  }
})

const emit = defineEmits(['correct', 'wrong', 'complete'])

// 通用状态
const currentRound = ref(1)
const showResult = ref(false)
const selectedAnswer = ref(null)

// 难度配置
const difficultyConfig = {
  easy: { rounds: 8, gridSize: 16, optionCount: 4 },
  medium: { rounds: 12, gridSize: 25, optionCount: 4 },
  hard: { rounds: 15, gridSize: 36, optionCount: 6 }
}

const totalRounds = computed(() => difficultyConfig[props.difficulty].rounds)

// 数量统计游戏
const iconGrid = ref([])
const targetIcon = ref('🍎')
const correctCount = ref(0)
const countOptions = ref([])

// 图形匹配游戏
const targetShape = ref({ icon: '●', color: '#FF6B6B' })
const shapeOptions = ref([])
const selectedShapeIndex = ref(-1)
const targetStyle = computed(() => ({
  backgroundColor: targetShape.value.color
}))

// 找不同游戏
const diffGrid = ref([])
const differentIndex = ref(0)
const selectedDiffIndex = ref(-1)

const shapes = ['●', '■', '▲', '◆', '★', '♥']
const colors = ['#FF6B6B', '#4ECDC4', '#FFE66D', '#6B5CE7', '#FF9F43', '#A29BFE']
const fruits = ['🍎', '🍊', '🍋', '🍇', '🍓', '🍑', '🥝', '🍍']

onMounted(() => {
  initRound()
})

function initRound() {
  showResult.value = false
  selectedAnswer.value = null
  selectedShapeIndex.value = -1
  selectedDiffIndex.value = -1

  if (props.gameId === 'identify_count') {
    initCountGame()
  } else if (props.gameId === 'identify_shape') {
    initShapeGame()
  } else {
    initDiffGame()
  }
}

// 数量统计游戏初始化
function initCountGame() {
  const config = difficultyConfig[props.difficulty]
  const grid = []

  // 随机选择目标图标
  targetIcon.value = fruits[Math.floor(Math.random() * fruits.length)]

  // 随机生成目标数量
  const targetCount = Math.floor(Math.random() * 8) + 3
  correctCount.value = targetCount

  // 填充网格
  for (let i = 0; i < targetCount; i++) {
    grid.push(targetIcon.value)
  }

  // 填充其他图标
  const otherFruits = fruits.filter(f => f !== targetIcon.value)
  while (grid.length < config.gridSize) {
    grid.push(otherFruits[Math.floor(Math.random() * otherFruits.length)])
  }

  iconGrid.value = shuffleArray(grid)

  // 生成选项
  const options = new Set([targetCount])
  while (options.size < config.optionCount) {
    const offset = Math.floor(Math.random() * 5) - 2
    const opt = targetCount + offset
    if (opt > 0) options.add(opt)
  }
  countOptions.value = shuffleArray([...options])
}

// 图形匹配游戏初始化
function initShapeGame() {
  const config = difficultyConfig[props.difficulty]

  // 随机选择目标图形
  const icon = shapes[Math.floor(Math.random() * shapes.length)]
  const color = colors[Math.floor(Math.random() * colors.length)]
  targetShape.value = { icon, color }

  // 生成选项（包含正确答案）
  const options = [{ icon, color }]

  while (options.length < config.optionCount) {
    const randIcon = shapes[Math.floor(Math.random() * shapes.length)]
    const randColor = colors[Math.floor(Math.random() * colors.length)]

    // 确保不重复且与目标不完全相同
    const isDuplicate = options.some(o => o.icon === randIcon && o.color === randColor)
    if (!isDuplicate) {
      options.push({ icon: randIcon, color: randColor })
    }
  }

  shapeOptions.value = shuffleArray(options)
}

// 找不同游戏初始化
function initDiffGame() {
  const config = difficultyConfig[props.difficulty]
  const gridSize = Math.min(config.gridSize, 16)

  // 选择主要图标和不同的图标
  const mainIcon = fruits[Math.floor(Math.random() * fruits.length)]
  const diffIcon = fruits.filter(f => f !== mainIcon)[Math.floor(Math.random() * (fruits.length - 1))]

  // 创建网格
  const grid = []
  differentIndex.value = Math.floor(Math.random() * gridSize)

  for (let i = 0; i < gridSize; i++) {
    grid.push({
      icon: i === differentIndex.value ? diffIcon : mainIcon
    })
  }

  diffGrid.value = grid
}

function shuffleArray(array) {
  const newArray = [...array]
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]]
  }
  return newArray
}

function selectCount(option) {
  if (showResult.value) return
  selectedAnswer.value = option
  showResult.value = true

  if (option === correctCount.value) {
    emit('correct', 10)
  } else {
    emit('wrong')
  }

  setTimeout(nextRound, 600)
}

function selectShape(index, shape) {
  if (showResult.value) return
  selectedShapeIndex.value = index
  showResult.value = true

  if (shape.icon === targetShape.value.icon && shape.color === targetShape.value.color) {
    emit('correct', 10)
  } else {
    emit('wrong')
  }

  setTimeout(nextRound, 600)
}

function selectDiff(index) {
  if (showResult.value) return
  selectedDiffIndex.value = index
  showResult.value = true

  if (index === differentIndex.value) {
    emit('correct', 10)
  } else {
    emit('wrong')
  }

  setTimeout(nextRound, 600)
}

function nextRound() {
  if (currentRound.value < totalRounds.value) {
    currentRound.value++
    initRound()
  } else {
    emit('complete')
  }
}
</script>

<style lang="scss" scoped>
.identify-game {
  width: 100%;
}

.game-tip {
  text-align: center;
  margin-bottom: 30rpx;

  text {
    font-size: 28rpx;
    color: #666;
  }
}

.progress-text {
  text-align: center;
  margin-top: 30rpx;

  text {
    font-size: 26rpx;
    color: #999;
  }
}

// 数量统计游戏样式
.count-game {
  .icons-area {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16rpx;
    background: #fff;
    padding: 30rpx;
    border-radius: 20rpx;
    margin-bottom: 40rpx;

    .icon-item {
      aspect-ratio: 1;
      display: flex;
      align-items: center;
      justify-content: center;

      text {
        font-size: 44rpx;
      }
    }
  }

  .options-row {
    display: flex;
    justify-content: center;
    gap: 20rpx;

    .count-option {
      width: 120rpx;
      height: 120rpx;
      background: #fff;
      border: 4rpx solid #e0e0e0;
      border-radius: 20rpx;
      display: flex;
      align-items: center;
      justify-content: center;

      &.correct {
        background: #4ECDC4;
        border-color: #4ECDC4;

        text { color: #fff; }
      }

      &.wrong {
        background: #FF6B6B;
        border-color: #FF6B6B;

        text { color: #fff; }
      }

      text {
        font-size: 40rpx;
        font-weight: bold;
        color: #333;
      }
    }
  }
}

// 图形匹配游戏样式
.shape-game {
  .target-shape {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 40rpx;

    .target-label {
      font-size: 24rpx;
      color: #999;
      margin-top: 12rpx;
    }
  }

  .shape-box {
    width: 120rpx;
    height: 120rpx;
    border-radius: 20rpx;
    display: flex;
    align-items: center;
    justify-content: center;

    &.target {
      width: 160rpx;
      height: 160rpx;
      box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.15);
    }

    .shape-icon {
      font-size: 60rpx;
      color: #fff;
    }
  }

  .shape-options {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20rpx;
    justify-items: center;

    .option {
      transition: all 0.2s;

      &.correct {
        box-shadow: 0 0 0 6rpx #4ECDC4;
      }

      &.wrong {
        box-shadow: 0 0 0 6rpx #FF6B6B;
        opacity: 0.5;
      }
    }
  }
}

// 找不同游戏样式
.diff-game {
  .diff-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16rpx;
    background: #fff;
    padding: 30rpx;
    border-radius: 20rpx;

    .diff-item {
      aspect-ratio: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #f5f5f5;
      border-radius: 12rpx;
      border: 4rpx solid transparent;
      transition: all 0.2s;

      &.correct {
        border-color: #4ECDC4;
        background: rgba(78, 205, 196, 0.2);
      }

      &.wrong {
        border-color: #FF6B6B;
        background: rgba(255, 107, 107, 0.2);
      }

      .diff-icon {
        font-size: 44rpx;
      }
    }
  }
}
</style>
