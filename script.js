const toggleBtn = document.getElementById("langToggle");
const enText = document.querySelectorAll(".en");
const taText = document.querySelectorAll(".ta");

let isTamil = false;

toggleBtn.addEventListener("click", () => {
    isTamil = !isTamil;

    enText.forEach(el => el.style.display = isTamil ? "none" : "block");
    taText.forEach(el => el.style.display = isTamil ? "block" : "none");

    toggleBtn.textContent = isTamil ? "English" : "தமிழ்";
});
