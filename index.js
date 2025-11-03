console.log("hello world");

const debounce = (func, time) => {
  let timeId;

  return function (...args) {
    clearTimeout(timeId);
    const context = this;
    timeId = setTimeout(() => {
      func.apply(context, args);
    }, time);
  };
};
const handlInput = debounce((e) => {
  console.log(e.target.value);
}, 1000);
const inputEl = document.querySelector("input");
const b = inputEl.addEventListener("input", handlInput);
