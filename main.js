const selectButtons = document.querySelectorAll(".btn");
const button = document.querySelector(".submit_button");
const thanksContainer = document.querySelector(".thanks");
const thanksOutput = document.querySelector(".selected");
const ratingContainer = document.querySelector(".container");
const error = document.querySelector(".error");

selectButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    selectButtons.forEach((btnClicked) =>
      
      btnClicked.classList.remove("ratingselected"),
    );
    error.textContent = "";
    btn.classList.add("ratingselected");
  });
});
button.addEventListener("click", () => {
  const ratingSelectedBtn = document.querySelector(".ratingselected");

  if (ratingSelectedBtn == null) {
    error.classList.add("error");
    error.textContent = "You must select a rating!";
  } else {
    thanksContainer.classList.remove("hidden");
    ratingContainer.classList.add("hidden");
    const value = ratingSelectedBtn.textContent;
    thanksOutput.textContent = `You selected ${value} out of 5`;
  }
});
