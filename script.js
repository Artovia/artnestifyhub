// =====================================
// Art Nestify Hub
// script.js
// =====================================

// Back to Top Button

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

// =====================================
// FAQ Accordion
// =====================================

const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(question => {

    question.addEventListener("click", () => {

        const answer = question.nextElementSibling;

        const icon = question.querySelector("span");

        if (answer.style.maxHeight) {

            answer.style.maxHeight = null;

            icon.textContent = "+";

        } else {

            document.querySelectorAll(".faq-answer").forEach(item => {

                item.style.maxHeight = null;

            });

            document.querySelectorAll(".faq-question span").forEach(item => {

                item.textContent = "+";

            });

            answer.style.maxHeight = answer.scrollHeight + "px";

            icon.textContent = "−";

        }

    });

});

// =====================================
// Active Navigation Highlight
// =====================================

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

// =====================================
// Fade In Animation
// =====================================

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {

    threshold: 0.15

});

document.querySelectorAll(".why-card,.enroll-card,.course-chip,.contact-card,.faq-item").forEach(el => {

    el.classList.add("hidden");

    observer.observe(el);

});

// =====================================
// Button Ripple Effect
// =====================================

document.querySelectorAll(".btn,.price-button").forEach(button => {

    button.addEventListener("click", function(e) {

        const circle = document.createElement("span");

        circle.classList.add("ripple");

        const rect = this.getBoundingClientRect();

        circle.style.left = (e.clientX - rect.left) + "px";

        circle.style.top = (e.clientY - rect.top) + "px";

        this.appendChild(circle);

        setTimeout(() => {

            circle.remove();

        }, 600);

    });

});

// =====================================
// Current Year (optional)
// =====================================

const year = new Date().getFullYear();

const copyright = document.querySelector(".copyright");

if (copyright) {

    copyright.innerHTML = `© ${year} Art Nestify Hub. All Rights Reserved.`;

}

console.log("Art Nestify Hub Loaded Successfully");

/* =========================================
   SWIPEABLE ART GALLERY
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const wrapper = document.querySelector(".gallery-track-wrapper");
    const track = document.querySelector(".gallery-track");
    const items = document.querySelectorAll(".gallery-item");
    const prevButton = document.querySelector(".gallery-prev");
    const nextButton = document.querySelector(".gallery-next");
    const dotsContainer = document.querySelector(".gallery-dots");

    if (!wrapper || !track || !items.length) return;

    let currentIndex = 0;
    let startX = 0;
    let currentX = 0;
    let isDragging = false;

    function getItemsPerView() {

        if (window.innerWidth <= 600) {
            return 1;
        }

        if (window.innerWidth <= 900) {
            return 2;
        }

        return 3;
    }

    function getMaxIndex() {
        return Math.max(0, items.length - getItemsPerView());
    }

    function getSlideWidth() {

        const item = items[0];
        const itemWidth = item.getBoundingClientRect().width;

        const gap = parseFloat(
            window.getComputedStyle(track).gap
        ) || 0;

        return itemWidth + gap;
    }

    function updateGallery() {

        const maxIndex = getMaxIndex();

        if (currentIndex > maxIndex) {
            currentIndex = maxIndex;
        }

        const slideWidth = getSlideWidth();

        track.style.transform =
            `translateX(-${currentIndex * slideWidth}px)`;

        updateButtons();
        updateDots();
    }

    function updateButtons() {

        const maxIndex = getMaxIndex();

        prevButton.disabled = currentIndex === 0;
        nextButton.disabled = currentIndex >= maxIndex;
    }

    function createDots() {

        dotsContainer.innerHTML = "";

        const maxIndex = getMaxIndex();

        for (let i = 0; i <= maxIndex; i++) {

            const dot = document.createElement("button");

            dot.className = "gallery-dot";

            dot.setAttribute(
                "aria-label",
                `Go to gallery position ${i + 1}`
            );

            dot.addEventListener("click", function () {

                currentIndex = i;
                updateGallery();

            });

            dotsContainer.appendChild(dot);
        }

        updateDots();
    }

    function updateDots() {

        const dots =
            document.querySelectorAll(".gallery-dot");

        dots.forEach((dot, index) => {

            dot.classList.toggle(
                "active",
                index === currentIndex
            );

        });
    }

    /* NEXT */

    nextButton.addEventListener("click", function () {

        if (currentIndex < getMaxIndex()) {

            currentIndex++;

            updateGallery();
        }

    });

    /* PREVIOUS */

    prevButton.addEventListener("click", function () {

        if (currentIndex > 0) {

            currentIndex--;

            updateGallery();
        }

    });

    /* =========================================
       TOUCH SWIPE
    ========================================= */

    wrapper.addEventListener(
        "touchstart",
        function (event) {

            startX = event.touches[0].clientX;

        },
        { passive: true }
    );

    wrapper.addEventListener(
        "touchend",
        function (event) {

            const endX = event.changedTouches[0].clientX;

            const difference = startX - endX;

            const swipeThreshold = 50;

            if (Math.abs(difference) < swipeThreshold) {
                return;
            }

            if (difference > 0) {

                if (currentIndex < getMaxIndex()) {
                    currentIndex++;
                }

            } else {

                if (currentIndex > 0) {
                    currentIndex--;
                }

            }

            updateGallery();

        },
        { passive: true }
    );

    /* =========================================
       MOUSE DRAG
    ========================================= */

    wrapper.addEventListener("mousedown", function (event) {

        isDragging = true;
        startX = event.clientX;

        wrapper.style.cursor = "grabbing";

    });

    wrapper.addEventListener("mousemove", function (event) {

        if (!isDragging) return;

        currentX = event.clientX;

    });

    wrapper.addEventListener("mouseup", function () {

        if (!isDragging) return;

        isDragging = false;

        wrapper.style.cursor = "grab";

        const difference = startX - currentX;

        if (Math.abs(difference) < 50) {
            return;
        }

        if (difference > 0) {

            if (currentIndex < getMaxIndex()) {
                currentIndex++;
            }

        } else {

            if (currentIndex > 0) {
                currentIndex--;
            }

        }

        updateGallery();

    });

    wrapper.addEventListener("mouseleave", function () {

        isDragging = false;
        wrapper.style.cursor = "grab";

    });

    /* =========================================
       RESIZE
    ========================================= */

    window.addEventListener("resize", function () {

        createDots();
        updateGallery();

    });

    /* INITIALIZE */

    createDots();
    updateGallery();

});