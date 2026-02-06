/* ===============================
   Shree Gadamai Farm Website JS
   =============================== */

/* Page Load Animation */
window.addEventListener("load", () => {
  document.body.style.opacity = "1";
  console.log("Website loaded successfully");
});

/* Fade-in Effect */
document.body.style.opacity = "0";
document.body.style.transition = "opacity 1s ease-in-out";

/* Active Navigation Highlight */
const navLinks = document.querySelectorAll("nav a");
const currentPage = window.location.pathname.split("/").pop();

navLinks.forEach(link => {
  if (link.getAttribute("href") === currentPage) {
    link.style.textDecoration = "underline";
    link.style.color = "#ffeb3b";
  }
});

/* Smooth Scroll for Internal Links */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  });
});

/* Image Hover Zoom Effect */
const images = document.querySelectorAll("img");

images.forEach(img => {
  img.style.transition = "transform 0.4s ease";

  img.addEventListener("mouseover", () => {
    img.style.transform = "scale(1.05)";
  });

  img.addEventListener("mouseout", () => {
    img.style.transform = "scale(1)";
  });
});

/* Scroll Reveal Animation */
const contentSections = document.querySelectorAll(".content");

const revealOnScroll = () => {
  const windowHeight = window.innerHeight;

  contentSections.forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;

    if (sectionTop < windowHeight - 100) {
      section.style.opacity = "1";
      section.style.transform = "translateY(0)";
    }
  });
};

contentSections.forEach(section => {
  section.style.opacity = "0";
  section.style.transform = "translateY(40px)";
  section.style.transition = "all 0.8s ease";
});

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

/* Pricing Page Interaction */
const priceItems = document.querySelectorAll("li");

priceItems.forEach(item => {
  item.addEventListener("click", () => {
    alert(
      "For confirmed price and availability, please contact Shree Gadamai Krishi Tatha Pashupalan Farm."
    );
  });
});

/* Future Contact Feature Placeholder */
function contactFarm() {
  alert(
    "Thank you for your interest! Please visit our farm in Chapagaun, Lalitpur, Nepal."
  );
}

/* Debug Info */
console.log("JavaScript features initialized");
