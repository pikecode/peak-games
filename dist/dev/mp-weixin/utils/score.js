"use strict";
const common_vendor = require("../common/vendor.js");
function saveScore(gameType, score) {
  const key = `brain_game_scores_${gameType}`;
  let scores = common_vendor.index.getStorageSync(key) || [];
  scores.push({
    score,
    date: Date.now()
  });
  scores = scores.slice(-20);
  common_vendor.index.setStorageSync(key, scores);
}
function getHighScore(gameType) {
  const key = `brain_game_scores_${gameType}`;
  const scores = common_vendor.index.getStorageSync(key) || [];
  if (scores.length === 0)
    return 0;
  return Math.max(...scores.map((s) => s.score));
}
exports.getHighScore = getHighScore;
exports.saveScore = saveScore;
