"use strict";
const common_vendor = require("../../../common/vendor.js");
const _sfc_main = {
  __name: "CalculateGame",
  props: {
    difficulty: {
      type: String,
      default: "easy"
    },
    gameId: {
      type: String,
      default: "calc_basic"
    }
  },
  emits: ["correct", "wrong", "complete"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const questions = common_vendor.ref([]);
    const currentIndex = common_vendor.ref(0);
    const selectedAnswer = common_vendor.ref(null);
    const showResult = common_vendor.ref(false);
    const inputValue = common_vendor.ref("");
    const difficultyConfig = {
      easy: { count: 10, maxNum: 20, operators: ["+", "-"] },
      medium: { count: 15, maxNum: 50, operators: ["+", "-", "×"] },
      hard: { count: 20, maxNum: 100, operators: ["+", "-", "×", "÷"] }
    };
    const totalQuestions = common_vendor.computed(() => difficultyConfig[props.difficulty].count);
    const currentQuestion = common_vendor.computed(() => questions.value[currentIndex.value] || { text: "", options: [], answer: null });
    common_vendor.onMounted(() => {
      generateQuestions();
    });
    function generateQuestions() {
      const config = difficultyConfig[props.difficulty];
      const newQuestions = [];
      for (let i = 0; i < config.count; i++) {
        newQuestions.push(generateQuestion(config));
      }
      questions.value = newQuestions;
    }
    function generateQuestion(config) {
      const operator = config.operators[Math.floor(Math.random() * config.operators.length)];
      let num1, num2, answer;
      switch (operator) {
        case "+":
          num1 = Math.floor(Math.random() * config.maxNum) + 1;
          num2 = Math.floor(Math.random() * config.maxNum) + 1;
          answer = num1 + num2;
          break;
        case "-":
          num1 = Math.floor(Math.random() * config.maxNum) + 1;
          num2 = Math.floor(Math.random() * num1) + 1;
          answer = num1 - num2;
          break;
        case "×":
          num1 = Math.floor(Math.random() * 12) + 1;
          num2 = Math.floor(Math.random() * 12) + 1;
          answer = num1 * num2;
          break;
        case "÷":
          num2 = Math.floor(Math.random() * 12) + 1;
          answer = Math.floor(Math.random() * 12) + 1;
          num1 = num2 * answer;
          break;
      }
      const text = `${num1} ${operator} ${num2} = ?`;
      const options = generateOptions(answer);
      return { text, answer, options, num1, num2, operator };
    }
    function generateOptions(correctAnswer) {
      const options = /* @__PURE__ */ new Set([correctAnswer]);
      while (options.size < 4) {
        const offset = Math.floor(Math.random() * 10) - 5;
        const wrongAnswer = correctAnswer + offset;
        if (wrongAnswer > 0 && wrongAnswer !== correctAnswer) {
          options.add(wrongAnswer);
        }
      }
      return shuffleArray([...options]);
    }
    function shuffleArray(array) {
      for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
      }
      return array;
    }
    function selectAnswer(option) {
      if (showResult.value)
        return;
      selectedAnswer.value = option;
      showResult.value = true;
      if (option === currentQuestion.value.answer) {
        emit("correct", 10);
      } else {
        emit("wrong");
      }
      setTimeout(() => {
        nextQuestion();
      }, 600);
    }
    function inputNumber(num) {
      if (inputValue.value.length < 4) {
        inputValue.value += num.toString();
      }
    }
    function deleteNumber() {
      inputValue.value = inputValue.value.slice(0, -1);
    }
    function confirmAnswer() {
      if (!inputValue.value)
        return;
      const answer = parseInt(inputValue.value);
      if (answer === currentQuestion.value.answer) {
        emit("correct", 10);
      } else {
        emit("wrong");
      }
      inputValue.value = "";
      nextQuestion();
    }
    function nextQuestion() {
      showResult.value = false;
      selectedAnswer.value = null;
      if (currentIndex.value < totalQuestions.value - 1) {
        currentIndex.value++;
      } else {
        emit("complete");
      }
    }
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.t(currentQuestion.value.text),
        b: common_vendor.t(currentIndex.value + 1),
        c: common_vendor.t(totalQuestions.value),
        d: common_vendor.f(currentQuestion.value.options, (option, index, i0) => {
          return {
            a: common_vendor.t(option),
            b: index,
            c: showResult.value && option === currentQuestion.value.answer ? 1 : "",
            d: showResult.value && selectedAnswer.value === option && option !== currentQuestion.value.answer ? 1 : "",
            e: common_vendor.o(($event) => selectAnswer(option), index)
          };
        }),
        e: __props.gameId === "calc_fill"
      }, __props.gameId === "calc_fill" ? {
        f: common_vendor.t(inputValue.value || "?"),
        g: common_vendor.f([1, 2, 3, 4, 5, 6, 7, 8, 9, 0], (num, k0, i0) => {
          return {
            a: common_vendor.t(num),
            b: num,
            c: common_vendor.o(($event) => inputNumber(num), num)
          };
        }),
        h: common_vendor.o(deleteNumber),
        i: common_vendor.o(confirmAnswer)
      } : {});
    };
  }
};
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-e3e5a861"]]);
wx.createComponent(Component);
