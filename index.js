let body = document.body;
let colorName = document.getElementById("bg-heading");
let colors = ["green", "blue", "red", "aqua"];
let lastColor = null;

function changeBackground() {
  let randomColor;
  do {
    randomColor = colors[(Math.random() * colors.length) | 0];
  } while (lastColor === randomColor);
  lastColor = randomColor;
  body.style.backgroundColor = randomColor;
  colorName.textContent = "Background color: " + randomColor;
}
