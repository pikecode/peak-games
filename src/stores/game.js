import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useGameStore = defineStore('game', () => {
  // 状态
  const currentGame = ref(null)
  const gameState = ref('idle') // idle, playing, paused, ended
  const score = ref(0)
  const combo = ref(0)
  const maxCombo = ref(0)
  const correctCount = ref(0)
  const wrongCount = ref(0)

  // 音效开关
  const soundEnabled = ref(true)

  // 计算属性
  const accuracy = computed(() => {
    const total = correctCount.value + wrongCount.value
    if (total === 0) return 0
    return Math.round((correctCount.value / total) * 100)
  })

  // 方法
  function startGame(gameInfo) {
    currentGame.value = gameInfo
    gameState.value = 'playing'
    score.value = 0
    combo.value = 0
    maxCombo.value = 0
    correctCount.value = 0
    wrongCount.value = 0
  }

  function addScore(points) {
    score.value += points
  }

  function incrementCorrect() {
    correctCount.value++
    combo.value++
    if (combo.value > maxCombo.value) {
      maxCombo.value = combo.value
    }
  }

  function incrementWrong() {
    wrongCount.value++
    combo.value = 0
  }

  function pauseGame() {
    gameState.value = 'paused'
  }

  function resumeGame() {
    gameState.value = 'playing'
  }

  function endGame() {
    gameState.value = 'ended'
  }

  function resetGame() {
    currentGame.value = null
    gameState.value = 'idle'
    score.value = 0
    combo.value = 0
    maxCombo.value = 0
    correctCount.value = 0
    wrongCount.value = 0
  }

  function toggleSound() {
    soundEnabled.value = !soundEnabled.value
    uni.setStorageSync('brain_game_sound', soundEnabled.value)
  }

  function loadSettings() {
    const sound = uni.getStorageSync('brain_game_sound')
    if (sound !== '') {
      soundEnabled.value = sound
    }
  }

  return {
    // 状态
    currentGame,
    gameState,
    score,
    combo,
    maxCombo,
    correctCount,
    wrongCount,
    soundEnabled,
    // 计算属性
    accuracy,
    // 方法
    startGame,
    addScore,
    incrementCorrect,
    incrementWrong,
    pauseGame,
    resumeGame,
    endGame,
    resetGame,
    toggleSound,
    loadSettings
  }
})
