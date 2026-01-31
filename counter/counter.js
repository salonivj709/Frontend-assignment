let count = 0;

const countDisplay = document.getElementById("count");
const increaseBtn = document.getElementById("increase");
const decreaseBtn = document.getElementById("decrease");
const resetBtn = document.getElementById("reset");

increaseBtn.addEventListener("click", () => {
  count++;
  update();
});

decreaseBtn.addEventListener("click", () => {
  if(count > 0) {
    count--;
    update();
  }
});

resetBtn.addEventListener("click", () => {
  count = 0;
  update();
});

function update() {
  countDisplay.textContent = count;
  countDisplay.style.transform = "scale(1.2)";
  setTimeout(() => {
    countDisplay.style.transform = "scale(1)";
  }, 150);
}
