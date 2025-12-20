"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_score = require("../../utils/score.js");
const _sfc_main = {
  __name: "index",
  setup(__props) {
    const totalScore = common_vendor.ref(0);
    const correct = common_vendor.ref(0);
    const wrong = common_vendor.ref(0);
    const time = common_vendor.ref(0);
    const maxCombo = common_vendor.ref(0);
    const gameId = common_vendor.ref("");
    const baseScore = common_vendor.ref(0);
    const timeBonus = common_vendor.ref(0);
    const comboBonus = common_vendor.ref(0);
    const isNewRecord = common_vendor.ref(false);
    const previousBest = common_vendor.ref(0);
    const gradeConfig = {
      S: { min: 120, label: "S", color: "linear-gradient(135deg, #FFD700, #FFA500)", description: "天才级别!" },
      A: { min: 90, label: "A", color: "linear-gradient(135deg, #4ECDC4, #44B8AB)", description: "非常优秀!" },
      B: { min: 60, label: "B", color: "linear-gradient(135deg, #6B5CE7, #8B7CF7)", description: "表现良好!" },
      C: { min: 30, label: "C", color: "linear-gradient(135deg, #4A90D9, #5BA0E9)", description: "继续努力!" },
      D: { min: 0, label: "D", color: "linear-gradient(135deg, #FF6B6B, #FF8B8B)", description: "需要加强!" }
    };
    const grade = common_vendor.computed(() => {
      for (const g of Object.values(gradeConfig)) {
        if (totalScore.value >= g.min) {
          return g;
        }
      }
      return gradeConfig.D;
    });
    const gradeColor = common_vendor.computed(() => grade.value.color);
    common_vendor.onLoad((options) => {
      totalScore.value = parseInt(options.score) || 0;
      correct.value = parseInt(options.correct) || 0;
      wrong.value = parseInt(options.wrong) || 0;
      time.value = parseInt(options.time) || 0;
      maxCombo.value = parseInt(options.combo) || 0;
      gameId.value = options.gameId || "";
      calculateScoreBreakdown();
      checkAndSaveRecord();
    });
    common_vendor.onShareAppMessage(() => {
      return {
        title: `我在灵活脑学校获得了${totalScore.value}分，等级${grade.value.label}！`,
        path: "/pages/home/index"
      };
    });
    function calculateScoreBreakdown() {
      baseScore.value = correct.value * 10;
      const maxTime = 60;
      timeBonus.value = Math.max(0, Math.round((maxTime - time.value) / maxTime * 30));
      comboBonus.value = Math.max(0, (maxCombo.value - 1) * 5);
      const calculated = baseScore.value + timeBonus.value + comboBonus.value;
      if (calculated !== totalScore.value) {
        baseScore.value = totalScore.value - timeBonus.value - comboBonus.value;
      }
    }
    function checkAndSaveRecord() {
      if (!gameId.value)
        return;
      previousBest.value = utils_score.getHighScore(gameId.value);
      if (totalScore.value > previousBest.value) {
        isNewRecord.value = true;
      }
      utils_score.saveScore(gameId.value, totalScore.value);
      const totalGames = common_vendor.index.getStorageSync("brain_game_total") || 0;
      common_vendor.index.setStorageSync("brain_game_total", totalGames + 1);
    }
    function playAgain() {
      const gameType = getGameType(gameId.value);
      common_vendor.index.redirectTo({
        url: `/pages/game/index?gameId=${gameId.value}&difficulty=easy&type=${gameType}`
      });
    }
    function getGameType(id) {
      if (id.startsWith("memory"))
        return "memory";
      if (id.startsWith("calc"))
        return "calculate";
      if (id.startsWith("identify"))
        return "identify";
      if (id.startsWith("analyze"))
        return "analyze";
      if (id.startsWith("intuition"))
        return "intuition";
      return "memory";
    }
    function backToSelect() {
      common_vendor.index.redirectTo({
        url: "/pages/select/index"
      });
    }
    function backToHome() {
      common_vendor.index.redirectTo({
        url: "/pages/home/index"
      });
    }
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.t(grade.value.label),
        b: common_vendor.t(grade.value.description),
        c: common_vendor.t(totalScore.value),
        d: gradeColor.value,
        e: common_vendor.t(correct.value),
        f: common_vendor.t(wrong.value),
        g: common_vendor.t(time.value),
        h: common_vendor.t(maxCombo.value),
        i: common_vendor.t(baseScore.value),
        j: common_vendor.t(timeBonus.value),
        k: common_vendor.t(comboBonus.value),
        l: common_vendor.t(totalScore.value),
        m: isNewRecord.value
      }, isNewRecord.value ? {} : {}, {
        n: common_vendor.o(playAgain),
        o: common_vendor.o(backToSelect),
        p: common_vendor.o(backToHome)
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-8fa7591f"]]);
_sfc_main.__runtimeHooks = 2;
wx.createPage(MiniProgramPage);
