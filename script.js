const buttons = document.querySelectorAll(".rating button");
const submit = document.querySelector(".submit");
const ratingCard = document.getElementById("rating-card");
const thankCard = document.getElementById("thankyou-card");
const selected = document.getElementById("selected");

let value = null;

buttons.forEach(btn => {
  btn.onclick = () => {
    buttons.forEach(b => b.classList.remove("selected"));
    btn.classList.add("selected");
    value = btn.textContent;
  };
});

submit.onclick = () => {
  if (!value) return;

  ratingCard.classList.add("hidden");
  thankCard.classList.remove("hidden");
  selected.textContent = value;
};