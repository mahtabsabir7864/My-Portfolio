// ========== Scroll Reveal Animation ==========
window.addEventListener("scroll", revealSections);

function revealSections() {
  const reveals = document.querySelectorAll("section");

  reveals.forEach((sec) => {
    const windowHeight = window.innerHeight;
    const revealTop = sec.getBoundingClientRect().top;
    const revealPoint = 150;

    if (revealTop < windowHeight - revealPoint) {
      sec.classList.add("active");
    } else {
      sec.classList.remove("active");
    }
  });
}

// ========== Scroll to Top Button ==========
const scrollBtn = document.querySelector("footer i");

scrollBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// ========== Active Nav / Scroll Highlight (Optional) ==========
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

// ========== Typing Text Effect ==========
const textAnim = document.querySelector(".text-animation h2");
const textArray = ["Full Stack Developer", "Web Designer", "Programmer"];
let textIndex = 1;
let charIndex = 1;
let isDeleting = false;

function typingEffect() {
  const currentText = textArray[textIndex];
  if (isDeleting) {
    textAnim.textContent = currentText.substring(0, charIndex--);
  } else {
    textAnim.textContent = currentText.substring(0, charIndex++);
  }

  if (!isDeleting && charIndex === currentText.length) {
    isDeleting = true;
    setTimeout(typingEffect, 1200);
    return;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    textIndex = (textIndex + 1) % textArray.length;
  }

  setTimeout(typingEffect, isDeleting ? 80 : 120);
}
typingEffect();

// ========== Add Reveal Animation Style ==========
const style = document.createElement("style");
style.innerHTML = `
  section {
    opacity: 0;
    transform: translateY(50px);
    transition: all 0.6s ease-out;
  }
  section.active {
    opacity: 1;
    transform: translateY(0);
  }
`;
document.head.appendChild(style);