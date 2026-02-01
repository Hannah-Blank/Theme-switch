const button = document.getElementById("theme-btn");

// Array of theme classes
const themes = ["dark", "darkblue", "bordeaux"];
let current = 0;

button.addEventListener("click", () => {
  // Remove the current theme class
  document.body.classList.remove(themes[current]);

  // Move to the next theme
  current = (current + 1) % themes.length;

  // Add the next theme class
  document.body.classList.add(themes[current]);
});
