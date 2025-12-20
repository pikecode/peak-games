"use strict";
class GameTimer {
  constructor(duration, onTick, onComplete) {
    this.duration = duration;
    this.remaining = duration;
    this.onTick = onTick;
    this.onComplete = onComplete;
    this.timer = null;
    this.isPaused = false;
  }
  start() {
    if (this.timer)
      return;
    this.isPaused = false;
    this.timer = setInterval(() => {
      if (!this.isPaused) {
        this.remaining--;
        if (this.onTick) {
          this.onTick(this.remaining);
        }
        if (this.remaining <= 0) {
          this.stop();
          if (this.onComplete) {
            this.onComplete();
          }
        }
      }
    }, 1e3);
  }
  pause() {
    this.isPaused = true;
  }
  resume() {
    this.isPaused = false;
  }
  stop() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }
  reset() {
    this.stop();
    this.remaining = this.duration;
    this.isPaused = false;
  }
  getRemaining() {
    return this.remaining;
  }
  getFormatted() {
    const minutes = Math.floor(this.remaining / 60);
    const seconds = this.remaining % 60;
    return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
  }
}
exports.GameTimer = GameTimer;
