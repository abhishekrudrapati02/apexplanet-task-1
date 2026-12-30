const greetBtn = document.getElementById("greetBtn");
const themeBtn = document.getElementById("themeBtn");
const countText = document.getElementById("count");
const greeting = document.getElementById("greeting");

// Greeting based on the time of day
const hour = new Date().getHours();
if (hour < 12) {
  greeting.textContent = "Good Morning!";
} else if (hour < 17) {
  greeting.textContent = "Good Afternoon!";
} else {
  greeting.textContent = "Good Evening!";
}

// Alert message and click counter
let clicks = 0;
greetBtn.addEventListener("click", function () {
  clicks++;
  countText.textContent = "Button clicked " + clicks + (clicks === 1 ? " time" : " times");
  alert("Hello! Thanks for visiting my webpage.");
});

// Dark / light mode switch
themeBtn.addEventListener("click", function () {
  const isDark = document.body.classList.toggle("dark");
  themeBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
});
