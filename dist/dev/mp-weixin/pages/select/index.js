"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_score = require("../../utils/score.js");
const _sfc_main = {
  __name: "index",
  setup(__props) {
    const currentType = common_vendor.ref("memory");
    const showModal = common_vendor.ref(false);
    const selectedGame = common_vendor.ref(null);
    const tabs = common_vendor.ref([
      { type: "memory", name: "记忆", icon: "🎯", color: "#FF6B6B" },
      { type: "calculate", name: "计算", icon: "🔢", color: "#4ECDC4" },
      { type: "identify", name: "识别", icon: "👁", color: "#FFE66D" },
      { type: "analyze", name: "分析", icon: "📊", color: "#4A90D9" },
      { type: "intuition", name: "直觉", icon: "⚡", color: "#9B59B6" }
    ]);
    const categories = {
      memory: { name: "记忆力", desc: "训练短期记忆和图形记忆能力", color: "#FF6B6B" },
      calculate: { name: "计算力", desc: "提升数学运算速度和准确度", color: "#4ECDC4" },
      identify: { name: "识别力", desc: "增强图形识别和观察能力", color: "#FFE66D" },
      analyze: { name: "分析力", desc: "锻炼逻辑推理和分析能力", color: "#4A90D9" },
      intuition: { name: "直觉力", desc: "提高快速反应和直觉判断", color: "#9B59B6" }
    };
    const gameList = {
      memory: [
        { id: "memory_card", name: "卡片记忆", icon: "🃏", desc: "记住翻开的卡片位置", difficulty: "easy" },
        { id: "memory_sequence", name: "顺序记忆", icon: "🔢", desc: "按顺序记住闪现的数字", difficulty: "medium" },
        { id: "memory_pattern", name: "图案记忆", icon: "🎨", desc: "记住并还原图案", difficulty: "hard" }
      ],
      calculate: [
        { id: "calc_basic", name: "速算挑战", icon: "➕", desc: "快速完成加减乘除", difficulty: "easy" },
        { id: "calc_compare", name: "大小比较", icon: "⚖️", desc: "比较两边算式的大小", difficulty: "medium" },
        { id: "calc_fill", name: "填空计算", icon: "❓", desc: "填入正确的数字", difficulty: "hard" }
      ],
      identify: [
        { id: "identify_diff", name: "找不同", icon: "🔍", desc: "找出两图的不同之处", difficulty: "easy" },
        { id: "identify_count", name: "数量统计", icon: "📊", desc: "快速数出物品数量", difficulty: "medium" },
        { id: "identify_shape", name: "图形匹配", icon: "🔷", desc: "找出相同的图形", difficulty: "hard" }
      ],
      analyze: [
        { id: "analyze_sequence", name: "规律推理", icon: "🧩", desc: "找出数列的规律", difficulty: "medium" },
        { id: "analyze_logic", name: "逻辑推断", icon: "💭", desc: "根据条件推断答案", difficulty: "hard" }
      ],
      intuition: [
        { id: "intuition_color", name: "颜色反应", icon: "🎨", desc: "快速点击指定颜色", difficulty: "easy" },
        { id: "intuition_direction", name: "方向判断", icon: "🧭", desc: "快速判断箭头方向", difficulty: "medium" }
      ]
    };
    const difficultyLevels = [
      { key: "easy", name: "简单", desc: "30秒 / 基础题目" },
      { key: "medium", name: "普通", desc: "45秒 / 中等难度" },
      { key: "hard", name: "困难", desc: "60秒 / 高难度挑战" }
    ];
    const difficultyText = {
      easy: "简单",
      medium: "普通",
      hard: "困难"
    };
    const currentCategory = common_vendor.computed(() => categories[currentType.value]);
    const currentGames = common_vendor.computed(() => {
      const games = gameList[currentType.value] || [];
      return games.map((game) => ({
        ...game,
        bestScore: utils_score.getHighScore(game.id)
      }));
    });
    common_vendor.onLoad((options) => {
      if (options.type && categories[options.type]) {
        currentType.value = options.type;
      }
    });
    function switchTab(type) {
      currentType.value = type;
    }
    function selectGame(game) {
      selectedGame.value = game;
      showModal.value = true;
    }
    function closeModal() {
      showModal.value = false;
      selectedGame.value = null;
    }
    function startGame(difficulty) {
      if (!selectedGame.value)
        return;
      closeModal();
      common_vendor.index.navigateTo({
        url: `/pages/game/index?gameId=${selectedGame.value.id}&difficulty=${difficulty}&type=${currentType.value}`
      });
    }
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.f(tabs.value, (tab, k0, i0) => {
          return {
            a: common_vendor.t(tab.icon),
            b: common_vendor.t(tab.name),
            c: tab.type,
            d: currentType.value === tab.type ? 1 : "",
            e: common_vendor.s(currentType.value === tab.type ? {
              backgroundColor: tab.color
            } : {}),
            f: common_vendor.o(($event) => switchTab(tab.type), tab.type)
          };
        }),
        b: common_vendor.t(currentCategory.value.name),
        c: common_vendor.t(currentCategory.value.desc),
        d: common_vendor.f(currentGames.value, (game, k0, i0) => {
          return common_vendor.e({
            a: common_vendor.t(game.icon),
            b: common_vendor.t(game.name),
            c: common_vendor.t(game.desc),
            d: common_vendor.t(difficultyText[game.difficulty]),
            e: common_vendor.n(game.difficulty),
            f: game.bestScore
          }, game.bestScore ? {
            g: common_vendor.t(game.bestScore)
          } : {}, {
            h: game.id,
            i: common_vendor.o(($event) => selectGame(game), game.id)
          });
        }),
        e: currentCategory.value.color,
        f: showModal.value
      }, showModal.value ? {
        g: common_vendor.f(difficultyLevels, (level, k0, i0) => {
          return {
            a: common_vendor.t(level.name),
            b: common_vendor.t(level.desc),
            c: level.key,
            d: common_vendor.n(level.key),
            e: common_vendor.o(($event) => startGame(level.key), level.key)
          };
        }),
        h: common_vendor.o(closeModal),
        i: common_vendor.o(() => {
        }),
        j: common_vendor.o(closeModal)
      } : {});
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-407b5c7b"]]);
wx.createPage(MiniProgramPage);
