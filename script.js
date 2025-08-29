// =========================
// Part 1: Basics
// =========================

// Variable declarations
let userName = "Martha";
let age = 21;
let isStudent = true;

// Conditional
if (age >= 18) {
  document.getElementById("output").textContent = userName + " is an adult.";
} else {
  document.getElementById("output").textContent = userName + " is a minor.";
}

// =========================
// Part 2: Functions
// =========================

// Function to calculate total price
function calculateTotal(price, quantity) {
  return price * quantity;
}

function showTotal() {
  let total = calculateTotal(50, 3); // example: 50 * 3
  document.getElementById("totalResult").textContent = "Total = $" + total;
}

// =========================
// Part 3: Loops
// =========================
let colors = ["Red", "Blue", "Green", "Purple"];

for (let i = 0; i < colors.length; i++) {
  let li = document.createElement("li");
  li.textContent = colors[i];
  document.getElementById("colorList").appendChild(li);
}

// =========================
// Part 4: DOM
// =========================

// Toggle visibility of text
document.getElementById("toggleBtn").addEventListener("click", function () {
  let text = document.getElementById("toggleText");
  if (text.style.display === "none") {
    text.style.display = "block";
  } else {
    text.style.display = "none";
  }
});
