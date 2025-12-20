/**
 * 游戏计时器工具类
 */
export class GameTimer {
  constructor(duration, onTick, onComplete) {
    this.duration = duration // 总时长（秒）
    this.remaining = duration // 剩余时间
    this.onTick = onTick // 每秒回调
    this.onComplete = onComplete // 完成回调
    this.timer = null
    this.isPaused = false
  }

  start() {
    if (this.timer) return
    this.isPaused = false
    this.timer = setInterval(() => {
      if (!this.isPaused) {
        this.remaining--
        if (this.onTick) {
          this.onTick(this.remaining)
        }
        if (this.remaining <= 0) {
          this.stop()
          if (this.onComplete) {
            this.onComplete()
          }
        }
      }
    }, 1000)
  }

  pause() {
    this.isPaused = true
  }

  resume() {
    this.isPaused = false
  }

  stop() {
    if (this.timer) {
      clearInterval(this.timer)
      this.timer = null
    }
  }

  reset() {
    this.stop()
    this.remaining = this.duration
    this.isPaused = false
  }

  getRemaining() {
    return this.remaining
  }

  getFormatted() {
    const minutes = Math.floor(this.remaining / 60)
    const seconds = this.remaining % 60
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
  }
}

/**
 * 倒计时工具函数
 */
export function countdown(seconds, onTick) {
  return new Promise((resolve) => {
    let remaining = seconds
    const timer = setInterval(() => {
      remaining--
      if (onTick) onTick(remaining)
      if (remaining <= 0) {
        clearInterval(timer)
        resolve()
      }
    }, 1000)
  })
}
