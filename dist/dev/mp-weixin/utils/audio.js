"use strict";
const common_vendor = require("../common/vendor.js");
const audioCache = {};
const soundMap = {
  correct: ["/static/audio/correct.mp3", "/static/audio/correct.wav"],
  wrong: ["/static/audio/wrong.mp3", "/static/audio/wrong.wav"],
  click: ["/static/audio/click.mp3", "/static/audio/click.wav"],
  complete: ["/static/audio/complete.mp3", "/static/audio/complete.wav"],
  countdown: ["/static/audio/countdown.mp3", "/static/audio/countdown.wav"],
  start: ["/static/audio/start.mp3", "/static/audio/start.wav"]
};
function playSound(name) {
  const sources = soundMap[name];
  if (!sources)
    return;
  try {
    if (!audioCache[name]) {
      const audio2 = common_vendor.index.createInnerAudioContext();
      audio2.src = sources[0];
      audio2.onError((err) => {
        if (sources[1] && audio2.src !== sources[1]) {
          audio2.src = sources[1];
        }
      });
      audioCache[name] = audio2;
    }
    const audio = audioCache[name];
    audio.stop();
    audio.seek(0);
    audio.play();
  } catch (e) {
    console.debug("音效播放:", name, e.message || "");
  }
}
exports.playSound = playSound;
