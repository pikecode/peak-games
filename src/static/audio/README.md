# 音效文件

由于网络限制，需要手动下载音效文件。

## 推荐下载地址

### 方式一：GitHub 仓库（推荐）
从 [JimLynchCodes/Game-Sound-Effects](https://github.com/JimLynchCodes/Game-Sound-Effects/tree/master/Sounds) 下载：

| 本项目需要 | 下载文件 | 链接 |
|-----------|---------|------|
| correct.mp3 | ding_ding.wav | [下载](https://github.com/JimLynchCodes/Game-Sound-Effects/raw/master/Sounds/ding_ding.wav) |
| wrong.mp3 | incorrect_sfx.wav | [下载](https://github.com/JimLynchCodes/Game-Sound-Effects/raw/master/Sounds/incorrect_sfx.wav) |
| click.mp3 | donk.wav | [下载](https://github.com/JimLynchCodes/Game-Sound-Effects/raw/master/Sounds/donk.wav) |
| complete.mp3 | complete.wav | [下载](https://github.com/JimLynchCodes/Game-Sound-Effects/raw/master/Sounds/complete.wav) |
| countdown.mp3 | wave_alert.wav | [下载](https://github.com/JimLynchCodes/Game-Sound-Effects/raw/master/Sounds/wave_alert.wav) |
| start.mp3 | boodoodaloop.wav | [下载](https://github.com/JimLynchCodes/Game-Sound-Effects/raw/master/Sounds/boodoodaloop.wav) |

下载后重命名为对应的 mp3 文件名（或修改 utils/audio.js 中的扩展名为 .wav）。

### 方式二：在线音效网站

1. **Mixkit**: https://mixkit.co/free-sound-effects/game/
2. **Pixabay**: https://pixabay.com/sound-effects/
3. **Freesound**: https://freesound.org/

搜索关键词：
- correct / success / win
- wrong / error / fail
- click / tap / button
- complete / victory / finish
- countdown / beep / tick
- start / begin / game start

### 方式三：修改代码使用 WAV

编辑 `utils/audio.js`，将 `.mp3` 改为 `.wav`：

```javascript
const soundMap = {
  correct: '/static/audio/correct.wav',
  wrong: '/static/audio/wrong.wav',
  // ...
}
```

## 音效要求

- 格式：MP3 或 WAV
- 时长：0.5-2秒为佳
- 大小：尽量小于 100KB
