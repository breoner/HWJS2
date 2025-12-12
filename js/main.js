//  завдання 1

function debounce(func, delay) {
  let timeout;
  return function (...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(this, args), delay);
  };
}

const input = document.querySelector(".slider__input");
const image = document.querySelector(".slider__image");

const updateSize = debounce((value) => {
  image.style.width = value + "%";
}, 100);

input.addEventListener("input", (e) => {
  updateSize(e.target.value);
});


// завдання 2

const box = document.getElementById("box");

const moveBox = _.debounce((x, y) => {
  box.style.left = x + "px";
  box.style.top = y + "px";
}, 100);

document.addEventListener("mousemove", (e) => {
  moveBox(e.clientX, e.clientY);
});