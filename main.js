import { increment, reset } from "./counter.js";

document.addEventListener("DOMContentLoaded", () => {
  const count = document.getElementById("count");
  const incrementBtn = document.getElementById("increment");
  const resetBtn = document.getElementById("reset");
  const form = document.getElementById("form");
  const textInput = document.getElementById("text-input");
  const message = document.getElementById("message");

  incrementBtn.addEventListener("click", () => {
    const newCount = increment();
    count.textContent = newCount;
  });

  resetBtn.addEventListener("click", () => {
    const newCount = reset();
    count.textContent = newCount;
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let value = textInput.value.trim();
    if (value.length >= 3) {
      message.textContent = `Welcome ${value}`;
      message.style.color = "black";
      textInput.value = "";
    } else {
      message.textContent = "Text must contain at least 3 chars!";
      message.style.color = "red";
    }
  });
});
