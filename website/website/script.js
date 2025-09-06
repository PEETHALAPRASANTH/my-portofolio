const user = "roy731025";
const domain = "gmail.com";
const email = `${user}@${domain}`;
const subject = "Hello from the site";
const body = "Hi, I’d like to connect.";

const link = `<a href="mailto:${email}?subject=${encodeURIComponent(
  subject
)}&body=${encodeURIComponent(body)}" class="email-button">Email Me</a>`;

document.querySelectorAll(".email-link").forEach((el) => {
  el.innerHTML = link;
});

// Main dropdown toggle
function toggleDropdown(button) {
  const dropdown = document.getElementById("dropdownLinks");
  button.classList.toggle("active");
  dropdown.classList.toggle("open");
}

// Project filter toggle for hamburger
function toggleProjectFilter(button) {
  const dropdown = document.getElementById("projectDropdown");
  button.classList.toggle("active");
  dropdown.classList.toggle("open");
}

// Project filtering logic
function filterProjects(category) {
  document.querySelectorAll(".app-card").forEach((card) => {
    const cardCategory = card.getAttribute("data-category");
    if (category === "all" || cardCategory === category) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });

  document.getElementById("projectDropdown").classList.remove("open");
  const button = document.querySelector(".hamburger-btn");
  if (button) button.classList.remove("active");
}

// Close dropdown on scroll
window.addEventListener("scroll", () => {
  const button = document.querySelector(".hamburger-btn");
  const dropdown = document.getElementById("dropdownLinks");
  const projectDropdown = document.getElementById("projectDropdown");

  if (dropdown?.classList.contains("open")) {
    dropdown.classList.remove("open");
    button.classList.remove("active");
  }

  if (projectDropdown?.classList.contains("open")) {
    projectDropdown.classList.remove("open");
    button?.classList.remove("active");
  }

  if (currentExpanded) {
    closeExpandedCard();
  }

  document.querySelectorAll(".card-popup").forEach((p) => p.classList.add("hidden"));
});

// Navigation anchor smooth scroll
document.querySelectorAll(".dropdown-links a").forEach((link) => {
  link.addEventListener("click", () => {
    setTimeout(() => {
      history.replaceState(
        null,
        document.title,
        window.location.pathname + window.location.search
      );
    }, 10);
  });
});

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth",
    });
  });
});

// Expand app card
let currentExpanded = null;
function expandCard(card) {
  if (currentExpanded && currentExpanded !== card) {
    currentExpanded.classList.remove("expanded");
  }

  card.classList.toggle("expanded");
  currentExpanded = card.classList.contains("expanded") ? card : null;

  document.getElementById("overlay").style.display = currentExpanded
    ? "block"
    : "none";
  document.body.style.overflow = currentExpanded ? "hidden" : "";
}

function closeExpandedCard() {
  if (currentExpanded) {
    currentExpanded.classList.remove("expanded");
    currentExpanded = null;
  }
  document.getElementById("overlay").style.display = "none";
  document.body.style.overflow = "";
}

window.addEventListener("wheel", () => {
  if (currentExpanded) closeExpandedCard();
}, { passive: true });

window.addEventListener("touchmove", () => {
  if (currentExpanded) closeExpandedCard();
}, { passive: true });

// Read More toggle
document.querySelectorAll(".read-more").forEach((button) => {
  button.addEventListener("click", function (e) {
    e.preventDefault();
    const card = this.closest(".blog-card");
    const content = card.querySelector("p");

    card.classList.toggle("expanded");
    content.classList.toggle("expanded");

    content.scrollIntoView({ behavior: "smooth", block: "nearest" });

    this.textContent = content.classList.contains("expanded") ? "Read Less" : "Read More";
  });
});

// Popup install button
document.addEventListener("DOMContentLoaded", () => {
  const popupButtons = document.querySelectorAll('[data-popup="true"]');
  popupButtons.forEach((button) => {
    button.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      const card = this.closest(".app-card");
      const popup = card.querySelector(".card-popup");
      popup.classList.remove("hidden");
    });
  });

  const closeButtons = document.querySelectorAll(".close-btn");
  closeButtons.forEach((btn) => {
    btn.addEventListener("click", function () {
      const popup = this.closest(".card-popup");
      popup.classList.add("hidden");
    });
  });
});
