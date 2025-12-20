"use strict";
const common_vendor = require("../../../common/vendor.js");
const _sfc_main = {
  __name: "MemoryCardGame",
  props: {
    difficulty: {
      type: String,
      default: "easy"
    },
    gameId: {
      type: String,
      default: "memory_card"
    }
  },
  emits: ["correct", "wrong", "complete"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const cards = common_vendor.ref([]);
    const flippedCards = common_vendor.ref([]);
    const matchedPairs = common_vendor.ref(0);
    const flipCount = common_vendor.ref(0);
    const isLocked = common_vendor.ref(false);
    const icons = ["🍎", "🍊", "🍋", "🍇", "🍓", "🍑", "🥝", "🍍", "🥭", "🍒", "🫐", "🍌"];
    const colors = ["#FF6B6B", "#4ECDC4", "#FFE66D", "#6B5CE7", "#FF9F43", "#A29BFE", "#FD79A8", "#00B894"];
    const gridConfig = {
      easy: { pairs: 6, cols: 3 },
      medium: { pairs: 8, cols: 4 },
      hard: { pairs: 12, cols: 4 }
    };
    const totalPairs = common_vendor.computed(() => gridConfig[props.difficulty].pairs);
    const gridClass = common_vendor.computed(() => `grid-${gridConfig[props.difficulty].cols}`);
    const tipText = common_vendor.computed(() => {
      if (matchedPairs.value === totalPairs.value) {
        return "恭喜完成!";
      }
      return "找出相同的卡片配对";
    });
    common_vendor.onMounted(() => {
      initGame();
    });
    function initGame() {
      const config = gridConfig[props.difficulty];
      const selectedIcons = icons.slice(0, config.pairs);
      const cardPairs = [];
      selectedIcons.forEach((icon, index) => {
        const color = colors[index % colors.length];
        cardPairs.push(
          { icon, color, flipped: false, matched: false, id: index * 2 },
          { icon, color, flipped: false, matched: false, id: index * 2 + 1 }
        );
      });
      cards.value = shuffleArray(cardPairs);
      matchedPairs.value = 0;
      flipCount.value = 0;
      flippedCards.value = [];
    }
    function shuffleArray(array) {
      const newArray = [...array];
      for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
      }
      return newArray;
    }
    function flipCard(index) {
      if (isLocked.value)
        return;
      const card = cards.value[index];
      if (card.flipped || card.matched)
        return;
      card.flipped = true;
      flippedCards.value.push(index);
      flipCount.value++;
      if (flippedCards.value.length === 2) {
        checkMatch();
      }
    }
    function checkMatch() {
      isLocked.value = true;
      const [index1, index2] = flippedCards.value;
      const card1 = cards.value[index1];
      const card2 = cards.value[index2];
      if (card1.icon === card2.icon) {
        setTimeout(() => {
          card1.matched = true;
          card2.matched = true;
          matchedPairs.value++;
          flippedCards.value = [];
          isLocked.value = false;
          emit("correct", 15);
          if (matchedPairs.value === totalPairs.value) {
            setTimeout(() => {
              emit("complete");
            }, 500);
          }
        }, 300);
      } else {
        setTimeout(() => {
          card1.flipped = false;
          card2.flipped = false;
          flippedCards.value = [];
          isLocked.value = false;
          emit("wrong");
        }, 800);
      }
    }
    return (_ctx, _cache) => {
      return {
        a: common_vendor.t(tipText.value),
        b: common_vendor.f(cards.value, (card, index, i0) => {
          return {
            a: common_vendor.t(card.icon),
            b: card.color,
            c: index,
            d: card.flipped ? 1 : "",
            e: card.matched ? 1 : "",
            f: common_vendor.o(($event) => flipCard(index), index)
          };
        }),
        c: common_vendor.n(gridClass.value),
        d: common_vendor.t(matchedPairs.value),
        e: common_vendor.t(totalPairs.value),
        f: common_vendor.t(flipCount.value)
      };
    };
  }
};
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-28338036"]]);
wx.createComponent(Component);
