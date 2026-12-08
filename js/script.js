// =====================================
// GREEN EARTH - JAVASCRIPT
// =====================================

// MOBILE NAVIGATION

const navToggle = document.getElementById("nav-toggle");
const primaryNav = document.getElementById("primary-nav");

if (navToggle && primaryNav) {
    navToggle.addEventListener("click", function () {
        primaryNav.classList.toggle("active");

        const isOpen = primaryNav.classList.contains("active");

        navToggle.setAttribute("aria-expanded", isOpen);
        navToggle.innerHTML = isOpen ? "✕" : "☰";
    });
}

// GREEN HABIT IDEAS

const habitButton = document.getElementById("habit-btn");
const habitText = document.getElementById("habit-text");

const greenHabits = [
    "Carry a reusable water bottle.",
    "Turn off lights when leaving a room.",
    "Plant a tree in your community.",
    "Use reusable shopping bags.",
    "Avoid wasting clean drinking water.",
    "Walk or cycle for short journeys.",
    "Separate recyclable household waste.",
    "Reduce unnecessary plastic packaging.",
    "Use natural light during the daytime.",
    "Keep your surroundings clean."
];

if (habitButton && habitText) {

    habitButton.addEventListener("click", function () {

        const randomIndex = Math.floor(
            Math.random() * greenHabits.length
        );

        habitText.textContent = greenHabits[randomIndex];

    });

}

// CURRENT YEAR

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}
