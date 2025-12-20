<template>
  <view class="memory-game">
    <view class="game-tip">
      <text>{{ tipText }}</text>
    </view>

    <view class="card-grid" :class="gridClass">
      <view
        v-for="(card, index) in cards"
        :key="index"
        class="card"
        :class="{ flipped: card.flipped, matched: card.matched }"
        @click="flipCard(index)"
      >
        <view class="card-inner">
          <view class="card-front">
            <text class="card-symbol">?</text>
          </view>
          <view class="card-back" :style="{ backgroundColor: card.color }">
            <text class="card-icon">{{ card.icon }}</text>
          </view>
        </view>
      </view>
    </view>

    <view class="stats">
      <view class="stat-item">
        <text class="stat-label">已配对</text>
        <text class="stat-value">{{ matchedPairs }} / {{ totalPairs }}</text>
      </view>
      <view class="stat-item">
        <text class="stat-label">翻牌次数</text>
        <text class="stat-value">{{ flipCount }}</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'

const props = defineProps({
  difficulty: {
    type: String,
    default: 'easy'
  },
  gameId: {
    type: String,
    default: 'memory_card'
  }
})

const emit = defineEmits(['correct', 'wrong', 'complete'])

const cards = ref([])
const flippedCards = ref([])
const matchedPairs = ref(0)
const flipCount = ref(0)
const isLocked = ref(false)

const icons = ['🍎', '🍊', '🍋', '🍇', '🍓', '🍑', '🥝', '🍍', '🥭', '🍒', '🫐', '🍌']
const colors = ['#FF6B6B', '#4ECDC4', '#FFE66D', '#6B5CE7', '#FF9F43', '#A29BFE', '#FD79A8', '#00B894']

const gridConfig = {
  easy: { pairs: 6, cols: 3 },
  medium: { pairs: 8, cols: 4 },
  hard: { pairs: 12, cols: 4 }
}

const totalPairs = computed(() => gridConfig[props.difficulty].pairs)
const gridClass = computed(() => `grid-${gridConfig[props.difficulty].cols}`)

const tipText = computed(() => {
  if (matchedPairs.value === totalPairs.value) {
    return '恭喜完成!'
  }
  return '找出相同的卡片配对'
})

onMounted(() => {
  initGame()
})

function initGame() {
  const config = gridConfig[props.difficulty]
  const selectedIcons = icons.slice(0, config.pairs)

  // 创建配对卡片
  const cardPairs = []
  selectedIcons.forEach((icon, index) => {
    const color = colors[index % colors.length]
    cardPairs.push(
      { icon, color, flipped: false, matched: false, id: index * 2 },
      { icon, color, flipped: false, matched: false, id: index * 2 + 1 }
    )
  })

  // 洗牌
  cards.value = shuffleArray(cardPairs)
  matchedPairs.value = 0
  flipCount.value = 0
  flippedCards.value = []
}

function shuffleArray(array) {
  const newArray = [...array]
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]]
  }
  return newArray
}

function flipCard(index) {
  if (isLocked.value) return

  const card = cards.value[index]
  if (card.flipped || card.matched) return

  card.flipped = true
  flippedCards.value.push(index)
  flipCount.value++

  if (flippedCards.value.length === 2) {
    checkMatch()
  }
}

function checkMatch() {
  isLocked.value = true
  const [index1, index2] = flippedCards.value
  const card1 = cards.value[index1]
  const card2 = cards.value[index2]

  if (card1.icon === card2.icon) {
    // 配对成功
    setTimeout(() => {
      card1.matched = true
      card2.matched = true
      matchedPairs.value++
      flippedCards.value = []
      isLocked.value = false

      emit('correct', 15)

      // 检查是否完成
      if (matchedPairs.value === totalPairs.value) {
        setTimeout(() => {
          emit('complete')
        }, 500)
      }
    }, 300)
  } else {
    // 配对失败
    setTimeout(() => {
      card1.flipped = false
      card2.flipped = false
      flippedCards.value = []
      isLocked.value = false

      emit('wrong')
    }, 800)
  }
}
</script>

<style lang="scss" scoped>
.memory-game {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.game-tip {
  margin-bottom: 30rpx;

  text {
    font-size: 28rpx;
    color: #666;
  }
}

.card-grid {
  display: grid;
  gap: 16rpx;
  width: 100%;
  max-width: 600rpx;

  &.grid-3 {
    grid-template-columns: repeat(3, 1fr);
  }

  &.grid-4 {
    grid-template-columns: repeat(4, 1fr);
  }
}

.card {
  aspect-ratio: 1;
  perspective: 1000rpx;
  cursor: pointer;

  .card-inner {
    position: relative;
    width: 100%;
    height: 100%;
    transition: transform 0.4s;
    transform-style: preserve-3d;
  }

  &.flipped .card-inner,
  &.matched .card-inner {
    transform: rotateY(180deg);
  }

  &.matched {
    .card-back {
      opacity: 0.7;
    }
  }

  .card-front,
  .card-back {
    position: absolute;
    width: 100%;
    height: 100%;
    backface-visibility: hidden;
    border-radius: 16rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.15);
  }

  .card-front {
    background: linear-gradient(135deg, #6B5CE7, #8B7CF7);

    .card-symbol {
      font-size: 48rpx;
      color: #fff;
    }
  }

  .card-back {
    transform: rotateY(180deg);

    .card-icon {
      font-size: 48rpx;
    }
  }
}

.stats {
  display: flex;
  justify-content: center;
  gap: 60rpx;
  margin-top: 40rpx;

  .stat-item {
    display: flex;
    flex-direction: column;
    align-items: center;

    .stat-label {
      font-size: 24rpx;
      color: #999;
      margin-bottom: 8rpx;
    }

    .stat-value {
      font-size: 32rpx;
      font-weight: bold;
      color: #333;
    }
  }
}
</style>
