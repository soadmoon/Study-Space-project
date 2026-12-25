// Mobile navigation menu
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");
if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
  });
}

// Dark mode toggle
const themeToggle = document.querySelector("#themeToggle");
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
  });
}

// FAQ accordion
document.querySelectorAll(".faq-question").forEach((button) => {
  button.addEventListener("click", () => {
    const answer = button.nextElementSibling;
    const isOpen = answer.classList.toggle("open");
    button.setAttribute("aria-expanded", isOpen);
  });
});

// Contact form validation
const contactForm = document.querySelector("#contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const message = document.querySelector("#message").value.trim();

    document.querySelector("#nameError").textContent = "";
    document.querySelector("#emailError").textContent = "";
    document.querySelector("#messageError").textContent = "";
    document.querySelector("#formSuccess").textContent = "";

    let isValid = true;
    if (name === "") {
      document.querySelector("#nameError").textContent = "Please enter your name.";
      isValid = false;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      document.querySelector("#emailError").textContent = "Please enter a valid email address.";
      isValid = false;
    }
    if (message.length < 5) {
      document.querySelector("#messageError").textContent = "Please write at least 5 characters.";
      isValid = false;
    }
    if (isValid) {
      document.querySelector("#formSuccess").textContent = "Your form is valid. Thank you!";
      contactForm.reset();
    }
  });
}
