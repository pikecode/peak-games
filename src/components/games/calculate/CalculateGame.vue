<template>
  <view class="calculate-game">
    <view class="question-area">
      <view class="question-card">
        <text class="question-text">{{ currentQuestion.text }}</text>
      </view>
      <view class="question-progress">
        <text>第 {{ currentIndex + 1 }} / {{ totalQuestions }} 题</text>
      </view>
    </view>

    <view class="answer-area">
      <view class="options-grid">
        <view
          v-for="(option, index) in currentQuestion.options"
          :key="index"
          class="option-btn"
          :class="{
            correct: showResult && option === currentQuestion.answer,
            wrong: showResult && selectedAnswer === option && option !== currentQuestion.answer
          }"
          @click="selectAnswer(option)"
        >
          <text class="option-text">{{ option }}</text>
        </view>
      </view>
    </view>

    <view class="keyboard-area" v-if="gameId === 'calc_fill'">
      <view class="input-display">
        <text class="input-text">{{ inputValue || '?' }}</text>
      </view>
      <view class="keyboard-grid">
        <view
          v-for="num in [1,2,3,4,5,6,7,8,9,0]"
          :key="num"
          class="key-btn"
          @click="inputNumber(num)"
        >
          <text>{{ num }}</text>
        </view>
        <view class="key-btn delete" @click="deleteNumber">
          <text>←</text>
        </view>
        <view class="key-btn confirm" @click="confirmAnswer">
          <text>确定</text>
        </view>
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
    default: 'calc_basic'
  }
})

const emit = defineEmits(['correct', 'wrong', 'complete'])

const questions = ref([])
const currentIndex = ref(0)
const selectedAnswer = ref(null)
const showResult = ref(false)
const inputValue = ref('')

const difficultyConfig = {
  easy: { count: 10, maxNum: 20, operators: ['+', '-'] },
  medium: { count: 15, maxNum: 50, operators: ['+', '-', '×'] },
  hard: { count: 20, maxNum: 100, operators: ['+', '-', '×', '÷'] }
}

const totalQuestions = computed(() => difficultyConfig[props.difficulty].count)
const currentQuestion = computed(() => questions.value[currentIndex.value] || { text: '', options: [], answer: null })

onMounted(() => {
  generateQuestions()
})

function generateQuestions() {
  const config = difficultyConfig[props.difficulty]
  const newQuestions = []

  for (let i = 0; i < config.count; i++) {
    newQuestions.push(generateQuestion(config))
  }

  questions.value = newQuestions
}

function generateQuestion(config) {
  const operator = config.operators[Math.floor(Math.random() * config.operators.length)]
  let num1, num2, answer

  switch (operator) {
    case '+':
      num1 = Math.floor(Math.random() * config.maxNum) + 1
      num2 = Math.floor(Math.random() * config.maxNum) + 1
      answer = num1 + num2
      break
    case '-':
      num1 = Math.floor(Math.random() * config.maxNum) + 1
      num2 = Math.floor(Math.random() * num1) + 1
      answer = num1 - num2
      break
    case '×':
      num1 = Math.floor(Math.random() * 12) + 1
      num2 = Math.floor(Math.random() * 12) + 1
      answer = num1 * num2
      break
    case '÷':
      num2 = Math.floor(Math.random() * 12) + 1
      answer = Math.floor(Math.random() * 12) + 1
      num1 = num2 * answer
      break
  }

  const text = `${num1} ${operator} ${num2} = ?`
  const options = generateOptions(answer)

  return { text, answer, options, num1, num2, operator }
}

function generateOptions(correctAnswer) {
  const options = new Set([correctAnswer])

  while (options.size < 4) {
    const offset = Math.floor(Math.random() * 10) - 5
    const wrongAnswer = correctAnswer + offset
    if (wrongAnswer > 0 && wrongAnswer !== correctAnswer) {
      options.add(wrongAnswer)
    }
  }

  return shuffleArray([...options])
}

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]]
  }
  return array
}

function selectAnswer(option) {
  if (showResult.value) return

  selectedAnswer.value = option
  showResult.value = true

  if (option === currentQuestion.value.answer) {
    emit('correct', 10)
  } else {
    emit('wrong')
  }

  setTimeout(() => {
    nextQuestion()
  }, 600)
}

function inputNumber(num) {
  if (inputValue.value.length < 4) {
    inputValue.value += num.toString()
  }
}

function deleteNumber() {
  inputValue.value = inputValue.value.slice(0, -1)
}

function confirmAnswer() {
  if (!inputValue.value) return

  const answer = parseInt(inputValue.value)
  if (answer === currentQuestion.value.answer) {
    emit('correct', 10)
  } else {
    emit('wrong')
  }

  inputValue.value = ''
  nextQuestion()
}

function nextQuestion() {
  showResult.value = false
  selectedAnswer.value = null

  if (currentIndex.value < totalQuestions.value - 1) {
    currentIndex.value++
  } else {
    emit('complete')
  }
}
</script>

<style lang="scss" scoped>
.calculate-game {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.question-area {
  width: 100%;
  margin-bottom: 60rpx;

  .question-card {
    background: #fff;
    border-radius: 24rpx;
    padding: 60rpx 40rpx;
    box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.08);
    margin-bottom: 20rpx;

    .question-text {
      font-size: 56rpx;
      font-weight: bold;
      color: #333;
      text-align: center;
      display: block;
    }
  }

  .question-progress {
    text-align: center;

    text {
      font-size: 26rpx;
      color: #999;
    }
  }
}

.answer-area {
  width: 100%;

  .options-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20rpx;

    .option-btn {
      background: #fff;
      border: 4rpx solid #e0e0e0;
      border-radius: 20rpx;
      padding: 40rpx;
      text-align: center;
      transition: all 0.2s;

      &:active {
        transform: scale(0.98);
      }

      &.correct {
        background: #4ECDC4;
        border-color: #4ECDC4;

        .option-text {
          color: #fff;
        }
      }

      &.wrong {
        background: #FF6B6B;
        border-color: #FF6B6B;

        .option-text {
          color: #fff;
        }
      }

      .option-text {
        font-size: 44rpx;
        font-weight: bold;
        color: #333;
      }
    }
  }
}

.keyboard-area {
  width: 100%;
  margin-top: 40rpx;

  .input-display {
    background: #fff;
    border-radius: 16rpx;
    padding: 30rpx;
    margin-bottom: 20rpx;
    text-align: center;

    .input-text {
      font-size: 48rpx;
      font-weight: bold;
      color: #6B5CE7;
    }
  }

  .keyboard-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16rpx;

    .key-btn {
      background: #fff;
      border-radius: 12rpx;
      padding: 24rpx;
      text-align: center;
      box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.1);

      text {
        font-size: 36rpx;
        color: #333;
      }

      &.delete {
        background: #FFE66D;
      }

      &.confirm {
        background: #4ECDC4;

        text {
          color: #fff;
          font-size: 28rpx;
        }
      }
    }
  }
}
</style>
