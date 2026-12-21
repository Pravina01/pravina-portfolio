
// Contact Button Interaction
function showMessage() {
    alert("Hello Pravina! Thank you for visiting my portfolio.");
}

// Hamburger Menu Function
function toggleMenu() {
    const navMenu = document.getElementById("nav-menu");
    const menuButton = document.getElementById("menu-toggle");

    navMenu.classList.toggle("active");

    const isOpen = navMenu.classList.contains("active");

    menuButton.innerHTML = isOpen ? "✕" : "☰";
    menuButton.setAttribute("aria-expanded", isOpen);
}

// Close Menu After Clicking a Link
function closeMenu() {
    const navMenu = document.getElementById("nav-menu");
    const menuButton = document.getElementById("menu-toggle");

    navMenu.classList.remove("active");
    menuButton.innerHTML = "☰";
    menuButton.setAttribute("aria-expanded", "false");
}

// Contact Form Function
document.addEventListener("DOMContentLoaded", function () {

    const contactForm = document.getElementById("contact-form");
    const successMessage = document.getElementById("success-message");

    if (contactForm && successMessage) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.getElementById("name").value.trim();

            successMessage.textContent =
                "Thank you " + name +
                "! Your message has been submitted successfully.";

            successMessage.style.display = "block";

            contactForm.reset();
        });
    }
});
