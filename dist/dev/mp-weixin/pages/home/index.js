"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_score = require("../../utils/score.js");
const _sfc_main = {
  __name: "index",
  setup(__props) {
    const nickname = common_vendor.ref("训练生");
    const totalGames = common_vendor.ref(0);
    const highestScore = common_vendor.ref(0);
    const userInitial = common_vendor.computed(() => nickname.value.charAt(0));
    const brainLevel = common_vendor.computed(() => {
      if (highestScore.value >= 150)
        return "S 天才";
      if (highestScore.value >= 120)
        return "A 优秀";
      if (highestScore.value >= 90)
        return "B 良好";
      if (highestScore.value >= 60)
        return "C 普通";
      return "D 新手";
    });
    const categories = common_vendor.ref([
      { type: "memory", name: "记忆力", icon: "🎯", color: "#FF6B6B", desc: "图形记忆训练" },
      { type: "calculate", name: "计算力", icon: "🔢", color: "#4ECDC4", desc: "数学运算训练" },
      { type: "identify", name: "识别力", icon: "👁", color: "#FFE66D", desc: "图形识别训练" },
      { type: "analyze", name: "分析力", icon: "📊", color: "#4A90D9", desc: "逻辑推理训练" },
      { type: "intuition", name: "直觉力", icon: "⚡", color: "#9B59B6", desc: "快速反应训练" }
    ]);
    common_vendor.onMounted(() => {
      loadUserData();
    });
    function loadUserData() {
      const games = common_vendor.index.getStorageSync("brain_game_total") || 0;
      totalGames.value = games;
      const types = ["memory", "calculate", "identify", "analyze", "intuition"];
      let maxScore = 0;
      types.forEach((type) => {
        const score = utils_score.getHighScore(type);
        if (score > maxScore)
          maxScore = score;
      });
      highestScore.value = maxScore;
    }
    function startTraining() {
      common_vendor.index.navigateTo({
        url: "/pages/select/index"
      });
    }
    function goToCategory(type) {
      common_vendor.index.navigateTo({
        url: `/pages/select/index?type=${type}`
      });
    }
    return (_ctx, _cache) => {
      return {
        a: common_vendor.t(userInitial.value),
        b: common_vendor.t(nickname.value),
        c: common_vendor.t(brainLevel.value),
        d: common_vendor.t(totalGames.value),
        e: common_vendor.t(highestScore.value),
        f: common_vendor.o(startTraining),
        g: common_vendor.f(categories.value, (category, k0, i0) => {
          return {
            a: common_vendor.t(category.icon),
            b: common_vendor.t(category.name),
            c: common_vendor.t(category.desc),
            d: category.type,
            e: category.color,
            f: common_vendor.o(($event) => goToCategory(category.type), category.type)
          };
        })
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-2c5296db"]]);
wx.createPage(MiniProgramPage);
