/**
 * 计分系统工具类
 */

// 分数等级配置
const GRADE_CONFIG = {
  S: { min: 90, label: 'S', color: '#FFD700', description: '天才级别' },
  A: { min: 75, label: 'A', color: '#4ECDC4', description: '非常优秀' },
  B: { min: 60, label: 'B', color: '#6B5CE7', description: '表现良好' },
  C: { min: 40, label: 'C', color: '#4A90D9', description: '继续努力' },
  D: { min: 0, label: 'D', color: '#FF6B6B', description: '需要加强' }
}

/**
 * 计算分数等级
 */
export function calculateGrade(score, maxScore) {
  const percentage = (score / maxScore) * 100
  for (const grade of Object.values(GRADE_CONFIG)) {
    if (percentage >= grade.min) {
      return grade
    }
  }
  return GRADE_CONFIG.D
}

/**
 * 计算基础分数
 */
export function calculateBaseScore(correctCount, totalCount, basePoints = 100) {
  return Math.round((correctCount / totalCount) * basePoints)
}

/**
 * 计算时间加成
 */
export function calculateTimeBonus(remainingTime, maxTime, maxBonus = 50) {
  const timeRatio = remainingTime / maxTime
  return Math.round(timeRatio * maxBonus)
}

/**
 * 计算连击加成
 */
export function calculateComboBonus(combo, bonusPerCombo = 5) {
  if (combo <= 1) return 0
  return (combo - 1) * bonusPerCombo
}

/**
 * 计算总分
 */
export function calculateTotalScore({ correctCount, totalCount, remainingTime, maxTime, combo }) {
  const baseScore = calculateBaseScore(correctCount, totalCount)
  const timeBonus = calculateTimeBonus(remainingTime, maxTime)
  const comboBonus = calculateComboBonus(combo)

  return {
    baseScore,
    timeBonus,
    comboBonus,
    totalScore: baseScore + timeBonus + comboBonus
  }
}

/**
 * 保存分数到本地
 */
export function saveScore(gameType, score) {
  const key = `brain_game_scores_${gameType}`
  let scores = uni.getStorageSync(key) || []
  scores.push({
    score,
    date: Date.now()
  })
  // 只保留最近20条记录
  scores = scores.slice(-20)
  uni.setStorageSync(key, scores)
}

/**
 * 获取最高分
 */
export function getHighScore(gameType) {
  const key = `brain_game_scores_${gameType}`
  const scores = uni.getStorageSync(key) || []
  if (scores.length === 0) return 0
  return Math.max(...scores.map(s => s.score))
}

/**
 * 获取历史记录
 */
export function getScoreHistory(gameType) {
  const key = `brain_game_scores_${gameType}`
  return uni.getStorageSync(key) || []
}
