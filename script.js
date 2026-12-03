
/* =========================
   DARK MODE / LIGHT MODE
========================= */

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("light-mode");

    const isLight =
        document.body.classList.contains("light-mode");

    themeToggle.innerHTML = isLight
        ? '<i class="bi bi-moon-fill"></i>'
        : '<i class="bi bi-sun-fill"></i>';

    themeToggle.title = isLight
        ? "Ganti ke Dark Mode"
        : "Ganti ke Light Mode";

    localStorage.setItem("portfolioTheme",
        isLight ? "light" : "dark");
});

const savedTheme = localStorage.getItem("portfolioTheme");

if (savedTheme === "light") {
    document.body.classList.add("light-mode");
    themeToggle.innerHTML = '<i class="bi bi-moon-fill"></i>';
}


/* =========================
   TYPING ANIMATION
========================= */

const typingText = document.getElementById("typingText");

const words = [
    "Information System Student",
    "Web Developer",
    "Technology Enthusiast",
    "Creative Learner"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {

        typingText.textContent =
            currentWord.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentWord.length) {
            deleting = true;
            setTimeout(typeEffect, 1500);
            return;
        }

    } else {

        typingText.textContent =
            currentWord.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
        }

    }

    setTimeout(typeEffect, deleting ? 50 : 100);
}

typeEffect();


/* =========================
   SKILL INTERACTION
========================= */

const skillCards = document.querySelectorAll(".skill-card");

const skillDescription =
    document.getElementById("skillDescription");

skillCards.forEach(function (card) {

    card.addEventListener("click", function () {

        skillCards.forEach(function (item) {
            item.classList.remove("active");
        });

        card.classList.add("active");

        const description = card.dataset.description;

        skillDescription.innerHTML = `
            <i class="bi bi-stars"></i>
            <span>${description}</span>
        `;

        skillDescription.classList.remove("show");

        void skillDescription.offsetWidth;

        skillDescription.classList.add("show");

    });

});


/* =========================
   SCROLL REVEAL
========================= */

const revealElements = document.querySelectorAll(
    ".section-heading, .about-image, .about-content, .skill-card, .project-card, .contact-box"
);

revealElements.forEach(function (element) {
    element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver(
    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }

        });

    },
    {
        threshold: 0.15
    }
);

revealElements.forEach(function (element) {
    revealObserver.observe(element);
});


/* =========================
   NAVBAR ACTIVE LINK
========================= */

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", function () {

    let current = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});


/* =========================
   MUSIC PLAYER
========================= */

const musicToggle = document.getElementById("musicToggle");
const bgMusic = document.getElementById("bgMusic");

if (musicToggle && bgMusic) {

    bgMusic.src = "https://widiiiaa230706-dotcom.github.io/PortofolioWidia23/music.mp3";

    musicToggle.addEventListener("click", async function () {
        try {
            if (bgMusic.paused) {
                await bgMusic.play();
            } else {
                bgMusic.pause();
            }
        } catch (error) {
            console.error("Musik gagal:", error);
            alert(error.message);
        }
    });

    bgMusic.addEventListener("play", function () {
        musicToggle.innerHTML = '<i class="bi bi-pause-fill"></i>';
        musicToggle.title = "Pause Musik";
    });

    bgMusic.addEventListener("pause", function () {
        musicToggle.innerHTML = '<i class="bi bi-play-fill"></i>';
        musicToggle.title = "Putar Musik";
    });
}