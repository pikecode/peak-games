"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_timer = require("../../utils/timer.js");
const utils_audio = require("../../utils/audio.js");
if (!Math) {
  (MemoryCardGame + CalculateGame + IdentifyGame)();
}
const MemoryCardGame = () => "../../components/games/memory/MemoryCardGame.js";
const CalculateGame = () => "../../components/games/calculate/CalculateGame.js";
const IdentifyGame = () => "../../components/games/identify/IdentifyGame.js";
const _sfc_main = {
  __name: "index",
  setup(__props) {
    const gameId = common_vendor.ref("");
    const gameType = common_vendor.ref("");
    const difficulty = common_vendor.ref("easy");
    const gameState = common_vendor.ref("ready");
    const readyCount = common_vendor.ref(3);
    const score = common_vendor.ref(0);
    const combo = common_vendor.ref(0);
    const showCombo = common_vendor.ref(false);
    const correctCount = common_vendor.ref(0);
    const wrongCount = common_vendor.ref(0);
    const timeRemaining = common_vendor.ref(30);
    const maxTime = common_vendor.ref(30);
    let timer = null;
    const gameNames = {
      memory_card: "卡片记忆",
      memory_sequence: "顺序记忆",
      memory_pattern: "图案记忆",
      calc_basic: "速算挑战",
      calc_compare: "大小比较",
      calc_fill: "填空计算",
      identify_diff: "找不同",
      identify_count: "数量统计",
      identify_shape: "图形匹配"
    };
    const difficultyTime = {
      easy: 30,
      medium: 45,
      hard: 60
    };
    const currentGameName = common_vendor.computed(() => gameNames[gameId.value] || "游戏");
    const formatTime = common_vendor.computed(() => {
      const minutes = Math.floor(timeRemaining.value / 60);
      const seconds = timeRemaining.value % 60;
      return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
    });
    const progressWidth = common_vendor.computed(() => {
      return `${timeRemaining.value / maxTime.value * 100}%`;
    });
    common_vendor.onLoad((options) => {
      gameId.value = options.gameId || "memory_card";
      difficulty.value = options.difficulty || "easy";
      gameType.value = options.type || "memory";
      maxTime.value = difficultyTime[difficulty.value];
      timeRemaining.value = maxTime.value;
      startReadyCountdown();
    });
    common_vendor.onUnmounted(() => {
      if (timer)
        timer.stop();
    });
    function startReadyCountdown() {
      readyCount.value = 3;
      utils_audio.playSound("countdown");
      const countdown = setInterval(() => {
        readyCount.value--;
        if (readyCount.value <= 0) {
          clearInterval(countdown);
          startGame();
        }
      }, 1e3);
    }
    function startGame() {
      gameState.value = "playing";
      utils_audio.playSound("start");
      timer = new utils_timer.GameTimer(
        maxTime.value,
        (remaining) => {
          timeRemaining.value = remaining;
          if (remaining === 10) {
            utils_audio.playSound("countdown");
          }
        },
        () => {
          endGame();
        }
      );
      timer.start();
    }
    function pauseGame() {
      if (gameState.value !== "playing")
        return;
      gameState.value = "paused";
      if (timer)
        timer.pause();
    }
    function resumeGame() {
      gameState.value = "playing";
      if (timer)
        timer.resume();
    }
    function onCorrect(points = 10) {
      correctCount.value++;
      combo.value++;
      showCombo.value = true;
      utils_audio.playSound("correct");
      const comboBonus = Math.min((combo.value - 1) * 2, 20);
      score.value += points + comboBonus;
      setTimeout(() => {
        showCombo.value = false;
      }, 800);
    }
    function onWrong() {
      wrongCount.value++;
      combo.value = 0;
      utils_audio.playSound("wrong");
    }
    function onGameComplete() {
      endGame();
    }
    function endGame() {
      gameState.value = "ended";
      if (timer)
        timer.stop();
      utils_audio.playSound("complete");
      common_vendor.index.redirectTo({
        url: `/pages/result/index?score=${score.value}&correct=${correctCount.value}&wrong=${wrongCount.value}&time=${maxTime.value - timeRemaining.value}&gameId=${gameId.value}&combo=${combo.value}`
      });
    }
    function exitGame() {
      common_vendor.index.showModal({
        title: "确认退出",
        content: "退出后本次游戏记录将不会保存",
        success: (res) => {
          if (res.confirm) {
            if (timer)
              timer.stop();
            common_vendor.index.navigateBack();
          }
        }
      });
    }
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.t(currentGameName.value),
        b: common_vendor.t(formatTime.value),
        c: timeRemaining.value <= 10 ? 1 : "",
        d: common_vendor.t(score.value),
        e: progressWidth.value,
        f: gameState.value === "ready"
      }, gameState.value === "ready" ? {
        g: common_vendor.t(readyCount.value)
      } : gameState.value === "playing" && gameType.value === "memory" ? {
        i: common_vendor.o(onCorrect),
        j: common_vendor.o(onWrong),
        k: common_vendor.o(onGameComplete),
        l: common_vendor.p({
          difficulty: difficulty.value,
          ["game-id"]: gameId.value
        })
      } : gameState.value === "playing" && gameType.value === "calculate" ? {
        n: common_vendor.o(onCorrect),
        o: common_vendor.o(onWrong),
        p: common_vendor.o(onGameComplete),
        q: common_vendor.p({
          difficulty: difficulty.value,
          ["game-id"]: gameId.value
        })
      } : gameState.value === "playing" && gameType.value === "identify" ? {
        s: common_vendor.o(onCorrect),
        t: common_vendor.o(onWrong),
        v: common_vendor.o(onGameComplete),
        w: common_vendor.p({
          difficulty: difficulty.value,
          ["game-id"]: gameId.value
        })
      } : gameState.value === "paused" ? {
        y: common_vendor.o(resumeGame)
      } : {}, {
        h: gameState.value === "playing" && gameType.value === "memory",
        m: gameState.value === "playing" && gameType.value === "calculate",
        r: gameState.value === "playing" && gameType.value === "identify",
        x: gameState.value === "paused",
        z: showCombo.value && combo.value > 1
      }, showCombo.value && combo.value > 1 ? {
        A: common_vendor.t(combo.value)
      } : {}, {
        B: common_vendor.o(pauseGame),
        C: common_vendor.t(combo.value),
        D: common_vendor.o(exitGame)
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-131fc1ab"]]);
wx.createPage(MiniProgramPage);
