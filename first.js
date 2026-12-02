
// Mobile Menu
const menuIcon = document.getElementById("menuIcon");
const menu = document.getElementById("menu");

menuIcon.addEventListener("click", function() {
    menu.classList.toggle("show");
});

// Close menu after clicking a link
const navLinks = document.querySelectorAll("#menu a");

navLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        menu.classList.remove("show");
    });
});

// About Section Tabs
const tabs = document.querySelectorAll(".tab");
const tabContents = document.querySelectorAll(".tab-content");

tabs.forEach(function(tab) {
    tab.addEventListener("click", function() {

        tabs.forEach(function(item) {
            item.classList.remove("active");
        });

        tabContents.forEach(function(content) {
            content.classList.add("hidden");
        });

        tab.classList.add("active");

        const selectedTab = tab.getAttribute("data-tab");

        document.getElementById(selectedTab).classList.remove("hidden");
    });
});

// Contact Form Demo
const contactForm = document.getElementById("contactForm");
const successMessage = document.getElementById("successMessage");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    successMessage.textContent =
        "Thank you! Your message has been entered.";

    contactForm.reset();
});