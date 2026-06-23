/* ==========================================================
   SkillCraft Technology - Responsive Landing Page
   script.js
   ========================================================== */

// -----------------------------
// Navbar Scroll Effect
// -----------------------------
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
    if (window.scrollY > 60) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});

// -----------------------------
// User Personalization
// -----------------------------
const form = document.getElementById("themeForm");
const usernameInput = document.getElementById("username");
const themeSelect = document.getElementById("themeSelect");

const heroTitle = document.getElementById("heroTitle");
const heroSubtitle = document.getElementById("heroSubtitle");
const footerText = document.getElementById("footerText");

// Theme class mapping
const themes = [
    "theme-pink",
    "theme-purple",
    "theme-blue",
    "theme-green"
];

// Handle form submission
form.addEventListener("submit", function (event) {
    event.preventDefault();

    // Get entered name
    const name = usernameInput.value.trim();

    // Get selected theme
    const selectedTheme = themeSelect.value;

    // Remove previous theme classes
    document.body.classList.remove(...themes);

    // Apply new theme
    switch (selectedTheme) {
        case "purple":
            document.body.classList.add("theme-purple");
            break;

        case "blue":
            document.body.classList.add("theme-blue");
            break;

        case "green":
            document.body.classList.add("theme-green");
            break;

        default:
            document.body.classList.add("theme-pink");
            break;
    }

    // Personalize the page if a name is entered
    if (name !== "") {
        heroTitle.textContent = `Welcome, ${name}!`;

        heroSubtitle.textContent =
            "Your personalized landing page is now active. Explore the interactive navigation, responsive design, and your selected color theme.";

        footerText.textContent =
            `Thank you for visiting, ${name}! • SkillCraft Technology Responsive Landing Page`;
    }

    // Smoothly scroll back to the hero section
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// -----------------------------
// Highlight Active Navigation Link
// -----------------------------
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-menu a");

window.addEventListener("scroll", () => {
    let currentSectionId = "";

    sections.forEach((section) => {
        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {
            currentSectionId = section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove("active");

        if (link.getAttribute("href") === `#${currentSectionId}`) {
            link.classList.add("active");
        }
    });
});

// -----------------------------
// Welcome Message in Console
// -----------------------------
console.log(
    "SkillCraft Technology - Interactive Responsive Landing Page Loaded Successfully!"
);