/**
 * 音效管理工具类
 */

const audioCache = {}
let soundEnabled = true

// 音效文件映射（支持 mp3 和 wav）
const soundMap = {
  correct: ['/static/audio/correct.mp3', '/static/audio/correct.wav'],
  wrong: ['/static/audio/wrong.mp3', '/static/audio/wrong.wav'],
  click: ['/static/audio/click.mp3', '/static/audio/click.wav'],
  complete: ['/static/audio/complete.mp3', '/static/audio/complete.wav'],
  countdown: ['/static/audio/countdown.mp3', '/static/audio/countdown.wav'],
  start: ['/static/audio/start.mp3', '/static/audio/start.wav']
}

/**
 * 初始化音效设置
 */
export function initAudio() {
  const enabled = uni.getStorageSync('brain_game_sound')
  soundEnabled = enabled !== false
}

/**
 * 设置音效开关
 */
export function setSoundEnabled(enabled) {
  soundEnabled = enabled
  uni.setStorageSync('brain_game_sound', enabled)
}

/**
 * 获取音效状态
 */
export function isSoundEnabled() {
  return soundEnabled
}

/**
 * 播放音效
 */
export function playSound(name) {
  if (!soundEnabled) return

  const sources = soundMap[name]
  if (!sources) return

  try {
    if (!audioCache[name]) {
      const audio = uni.createInnerAudioContext()

      // 尝试加载第一个可用的音频格式
      audio.src = sources[0]

      // 错误时尝试备用格式
      audio.onError((err) => {
        if (sources[1] && audio.src !== sources[1]) {
          audio.src = sources[1]
        }
      })

      audioCache[name] = audio
    }

    const audio = audioCache[name]
    audio.stop()
    audio.seek(0)
    audio.play()
  } catch (e) {
    // 静默处理，避免打扰用户
    console.debug('音效播放:', name, e.message || '')
  }
}

/**
 * 预加载音效
 */
export function preloadSounds() {
  const sounds = Object.keys(soundMap)
  sounds.forEach(name => {
    try {
      if (!audioCache[name]) {
        const audio = uni.createInnerAudioContext()
        audio.src = soundMap[name][0]
        audio.volume = 0
        audioCache[name] = audio
      }
    } catch (e) {
      // 忽略预加载错误
    }
  })
}

/**
 * 销毁所有音频实例
 */
export function destroyAllAudio() {
  Object.values(audioCache).forEach(audio => {
    try {
      audio.destroy()
    } catch (e) {
      // 忽略销毁错误
    }
  })
}

/**
 * 使用系统振动作为备用反馈（当音效不可用时）
 */
export function vibrate(type = 'light') {
  try {
    if (type === 'light') {
      uni.vibrateShort({ type: 'light' })
    } else {
      uni.vibrateLong()
    }
  } catch (e) {
    // 部分设备不支持振动
  }
}
