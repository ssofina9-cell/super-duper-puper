const burger = document.getElementById("burger");
const nav = document.getElementById("nav");

burger.addEventListener("click", () => {
    nav.classList.toggle("active");
});

// КНОПКА "Дізнатись більше" -> ПРО НАС
const learnBtn = document.querySelector(".btn-outline");
if (learnBtn) {
    learnBtn.addEventListener("click", () => {
        window.location.href = "about.html";
    });
}

// КНОПКА "Переглянути розклад" -> РОЗКЛАД
const scheduleBtn = document.querySelector(".btn-main");
if (scheduleBtn) {
    scheduleBtn.addEventListener("click", () => {
        window.location.href = "schedule.html";
    });
}