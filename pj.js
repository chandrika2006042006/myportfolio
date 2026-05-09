// ===============================
// DARK / LIGHT MODE TOGGLE
// ===============================

const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    // Change icon
    if (document.body.classList.contains("light-mode")) {
        themeToggle.innerHTML = `<i class="fa-solid fa-sun"></i>`;
    } 
    else {
        themeToggle.innerHTML = `<i class="fa-solid fa-moon"></i>`;
    }
});


// ===============================
// TYPING ANIMATION
// ===============================

const typingText = document.querySelector(".typing");

const words = [
    "Full Stack Developer",
    "Frontend Developer",
    "Web Designer"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    let currentWord = words[wordIndex];

    // Typing
    if (!deleting) {

        typingText.textContent =
            currentWord.substring(0, charIndex + 1);

        charIndex++;

        // Word completed
        if (charIndex === currentWord.length) {

            deleting = true;

            setTimeout(typeEffect, 1500);

            return;
        }
    }

    // Deleting
    else {

        typingText.textContent =
            currentWord.substring(0, charIndex - 1);

        charIndex--;

        // Move to next word
        if (charIndex === 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex >= words.length) {
                wordIndex = 0;
            }
        }
    }

    setTimeout(typeEffect, deleting ? 60 : 120);
}

typeEffect();


// ===============================
// CONTACT FORM BUTTON
// ===============================

const contactForm =
    document.getElementById("contact-form");

contactForm.addEventListener("submit", function (e) {

    e.preventDefault();

    alert("Message sent (demo)");

    contactForm.reset();
});


// ===============================
// SMOOTH FADE-IN ANIMATION
// ===============================

const fadeElements =
    document.querySelectorAll(".fade-in");

const observer = new IntersectionObserver(

    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");
            }
        });
    },

    {
        threshold: 0.2,
    }
);

fadeElements.forEach((element) => {

    observer.observe(element);
});


// ===============================
// PROJECT BUTTONS
// ===============================

const projectButtons =
    document.querySelectorAll(".project-btn");

projectButtons.forEach((button) => {

    button.addEventListener("click", () => {

        alert("Project preview coming soon!");
    });
});