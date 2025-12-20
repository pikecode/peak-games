"use strict";
const common_vendor = require("../../../common/vendor.js");
const _sfc_main = {
  __name: "IdentifyGame",
  props: {
    difficulty: {
      type: String,
      default: "easy"
    },
    gameId: {
      type: String,
      default: "identify_count"
    }
  },
  emits: ["correct", "wrong", "complete"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const currentRound = common_vendor.ref(1);
    const showResult = common_vendor.ref(false);
    const selectedAnswer = common_vendor.ref(null);
    const difficultyConfig = {
      easy: { rounds: 8, gridSize: 16, optionCount: 4 },
      medium: { rounds: 12, gridSize: 25, optionCount: 4 },
      hard: { rounds: 15, gridSize: 36, optionCount: 6 }
    };
    const totalRounds = common_vendor.computed(() => difficultyConfig[props.difficulty].rounds);
    const iconGrid = common_vendor.ref([]);
    const targetIcon = common_vendor.ref("🍎");
    const correctCount = common_vendor.ref(0);
    const countOptions = common_vendor.ref([]);
    const targetShape = common_vendor.ref({ icon: "●", color: "#FF6B6B" });
    const shapeOptions = common_vendor.ref([]);
    const selectedShapeIndex = common_vendor.ref(-1);
    const targetStyle = common_vendor.computed(() => ({
      backgroundColor: targetShape.value.color
    }));
    const diffGrid = common_vendor.ref([]);
    const differentIndex = common_vendor.ref(0);
    const selectedDiffIndex = common_vendor.ref(-1);
    const shapes = ["●", "■", "▲", "◆", "★", "♥"];
    const colors = ["#FF6B6B", "#4ECDC4", "#FFE66D", "#6B5CE7", "#FF9F43", "#A29BFE"];
    const fruits = ["🍎", "🍊", "🍋", "🍇", "🍓", "🍑", "🥝", "🍍"];
    common_vendor.onMounted(() => {
      initRound();
    });
    function initRound() {
      showResult.value = false;
      selectedAnswer.value = null;
      selectedShapeIndex.value = -1;
      selectedDiffIndex.value = -1;
      if (props.gameId === "identify_count") {
        initCountGame();
      } else if (props.gameId === "identify_shape") {
        initShapeGame();
      } else {
        initDiffGame();
      }
    }
    function initCountGame() {
      const config = difficultyConfig[props.difficulty];
      const grid = [];
      targetIcon.value = fruits[Math.floor(Math.random() * fruits.length)];
      const targetCount = Math.floor(Math.random() * 8) + 3;
      correctCount.value = targetCount;
      for (let i = 0; i < targetCount; i++) {
        grid.push(targetIcon.value);
      }
      const otherFruits = fruits.filter((f) => f !== targetIcon.value);
      while (grid.length < config.gridSize) {
        grid.push(otherFruits[Math.floor(Math.random() * otherFruits.length)]);
      }
      iconGrid.value = shuffleArray(grid);
      const options = /* @__PURE__ */ new Set([targetCount]);
      while (options.size < config.optionCount) {
        const offset = Math.floor(Math.random() * 5) - 2;
        const opt = targetCount + offset;
        if (opt > 0)
          options.add(opt);
      }
      countOptions.value = shuffleArray([...options]);
    }
    function initShapeGame() {
      const config = difficultyConfig[props.difficulty];
      const icon = shapes[Math.floor(Math.random() * shapes.length)];
      const color = colors[Math.floor(Math.random() * colors.length)];
      targetShape.value = { icon, color };
      const options = [{ icon, color }];
      while (options.length < config.optionCount) {
        const randIcon = shapes[Math.floor(Math.random() * shapes.length)];
        const randColor = colors[Math.floor(Math.random() * colors.length)];
        const isDuplicate = options.some((o) => o.icon === randIcon && o.color === randColor);
        if (!isDuplicate) {
          options.push({ icon: randIcon, color: randColor });
        }
      }
      shapeOptions.value = shuffleArray(options);
    }
    function initDiffGame() {
      const config = difficultyConfig[props.difficulty];
      const gridSize = Math.min(config.gridSize, 16);
      const mainIcon = fruits[Math.floor(Math.random() * fruits.length)];
      const diffIcon = fruits.filter((f) => f !== mainIcon)[Math.floor(Math.random() * (fruits.length - 1))];
      const grid = [];
      differentIndex.value = Math.floor(Math.random() * gridSize);
      for (let i = 0; i < gridSize; i++) {
        grid.push({
          icon: i === differentIndex.value ? diffIcon : mainIcon
        });
      }
      diffGrid.value = grid;
    }
    function shuffleArray(array) {
      const newArray = [...array];
      for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
      }
      return newArray;
    }
    function selectCount(option) {
      if (showResult.value)
        return;
      selectedAnswer.value = option;
      showResult.value = true;
      if (option === correctCount.value) {
        emit("correct", 10);
      } else {
        emit("wrong");
      }
      setTimeout(nextRound, 600);
    }
    function selectShape(index, shape) {
      if (showResult.value)
        return;
      selectedShapeIndex.value = index;
      showResult.value = true;
      if (shape.icon === targetShape.value.icon && shape.color === targetShape.value.color) {
        emit("correct", 10);
      } else {
        emit("wrong");
      }
      setTimeout(nextRound, 600);
    }
    function selectDiff(index) {
      if (showResult.value)
        return;
      selectedDiffIndex.value = index;
      showResult.value = true;
      if (index === differentIndex.value) {
        emit("correct", 10);
      } else {
        emit("wrong");
      }
      setTimeout(nextRound, 600);
    }
    function nextRound() {
      if (currentRound.value < totalRounds.value) {
        currentRound.value++;
        initRound();
      } else {
        emit("complete");
      }
    }
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: __props.gameId === "identify_count"
      }, __props.gameId === "identify_count" ? {
        b: common_vendor.t(targetIcon.value),
        c: common_vendor.f(iconGrid.value, (item, index, i0) => {
          return {
            a: common_vendor.t(item),
            b: index
          };
        }),
        d: common_vendor.f(countOptions.value, (option, k0, i0) => {
          return {
            a: common_vendor.t(option),
            b: option,
            c: showResult.value && option === correctCount.value ? 1 : "",
            d: showResult.value && selectedAnswer.value === option && option !== correctCount.value ? 1 : "",
            e: common_vendor.o(($event) => selectCount(option), option)
          };
        }),
        e: common_vendor.t(currentRound.value),
        f: common_vendor.t(totalRounds.value)
      } : __props.gameId === "identify_shape" ? {
        h: common_vendor.t(targetShape.value.icon),
        i: common_vendor.s(targetStyle.value),
        j: common_vendor.f(shapeOptions.value, (shape, index, i0) => {
          return {
            a: common_vendor.t(shape.icon),
            b: index,
            c: shape.color,
            d: showResult.value && shape.icon === targetShape.value.icon && shape.color === targetShape.value.color ? 1 : "",
            e: showResult.value && selectedShapeIndex.value === index && (shape.icon !== targetShape.value.icon || shape.color !== targetShape.value.color) ? 1 : "",
            f: common_vendor.o(($event) => selectShape(index, shape), index)
          };
        }),
        k: common_vendor.t(currentRound.value),
        l: common_vendor.t(totalRounds.value)
      } : {
        m: common_vendor.f(diffGrid.value, (item, index, i0) => {
          return {
            a: common_vendor.t(item.icon),
            b: index,
            c: showResult.value && index === differentIndex.value ? 1 : "",
            d: showResult.value && selectedDiffIndex.value === index && index !== differentIndex.value ? 1 : "",
            e: common_vendor.o(($event) => selectDiff(index), index)
          };
        }),
        n: common_vendor.t(currentRound.value),
        o: common_vendor.t(totalRounds.value)
      }, {
        g: __props.gameId === "identify_shape"
      });
    };
  }
};
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-13787bc5"]]);
wx.createComponent(Component);
