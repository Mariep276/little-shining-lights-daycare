// ==========================================
// LITTLE SHINING LIGHTS DAYCARE
// MAIN JAVASCRIPT
// ==========================================


// ==========================================
// 1. MOBILE NAVIGATION
// ==========================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

});

// Close mobile menu when a link is clicked

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");

    });

});


// ==========================================
// 2. INTERACTIVE FACILITY LIGHTBOX
// ==========================================

const galleryImages = Array.from(
    document.querySelectorAll(".lightbox-image")
);

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxDescription = document.getElementById("lightboxDescription");

const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");

let currentImageIndex = 0;
let previousFocus = null;


// Display the selected image and its description

function showImage(index) {

    currentImageIndex =
        (index + galleryImages.length) % galleryImages.length;

    const selectedImage = galleryImages[currentImageIndex];

    lightboxImage.src = selectedImage.src;
    lightboxImage.alt = selectedImage.alt;

    lightboxTitle.textContent =
        selectedImage.dataset.title || "";

    lightboxDescription.textContent =
        selectedImage.dataset.description || "";

}


// Open the lightbox

function openLightbox(index) {

    previousFocus = document.activeElement;

    showImage(index);

    lightbox.classList.add("active");

    lightbox.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    lightboxClose.focus();

}


// Close the lightbox

function closeLightbox() {

    lightbox.classList.remove("active");

    lightbox.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

    if (previousFocus) {
        previousFocus.focus();
    }

}


// Make every facility photograph clickable

galleryImages.forEach((image, index) => {

    image.setAttribute("tabindex", "0");
    image.setAttribute("role", "button");

    image.setAttribute(
        "aria-label",
        "View " + (image.dataset.title || image.alt)
    );

    image.addEventListener("click", () => {
        openLightbox(index);
    });

    image.addEventListener("keydown", event => {

        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openLightbox(index);
        }

    });

});


// Close button

lightboxClose.addEventListener("click", closeLightbox);


// Previous image

lightboxPrev.addEventListener("click", () => {

    showImage(currentImageIndex - 1);

});


// Next image

lightboxNext.addEventListener("click", () => {

    showImage(currentImageIndex + 1);

});


// Close when clicking outside the photograph

lightbox.addEventListener("click", event => {

    if (event.target === lightbox) {
        closeLightbox();
    }

});


// Keyboard controls

document.addEventListener("keydown", event => {

    if (!lightbox.classList.contains("active")) {
        return;
    }

    if (event.key === "Escape") {
        closeLightbox();
    }

    if (event.key === "ArrowRight") {
        showImage(currentImageIndex + 1);
    }

    if (event.key === "ArrowLeft") {
        showImage(currentImageIndex - 1);
    }

    // Keep keyboard focus inside the open lightbox

    if (event.key === "Tab") {

        const controls = [
            lightboxClose,
            lightboxPrev,
            lightboxNext
        ];

        const currentIndex = controls.indexOf(document.activeElement);

        if (event.shiftKey && currentIndex <= 0) {
            event.preventDefault();
            controls[controls.length - 1].focus();
        } else if (
            !event.shiftKey &&
            currentIndex === controls.length - 1
        ) {
            event.preventDefault();
            controls[0].focus();
        }

    }

});


