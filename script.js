// ===== GEX FLOW — interactions =====

// Mobile nav toggle
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
  // Close menu after clicking a link
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });
}

// Current year in footer
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Discord link — set your real invite here
const DISCORD_INVITE = "#"; // e.g. "https://discord.gg/your-invite"
document.querySelectorAll('a[href="#discord"], #discordBtn').forEach((el) => {
  if (DISCORD_INVITE !== "#") {
    // Only the actual "join" buttons get the external invite, not in-page nav anchors
    if (el.id === "discordBtn") el.setAttribute("href", DISCORD_INVITE);
  }
});

// Reveal-on-scroll animation
const revealEls = document.querySelectorAll(
  ".hero-card, .plan, .gex-card, .feature, .cta-card, .hero-stats div"
);
revealEls.forEach((el) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(18px)";
  el.style.transition = "opacity .6s ease, transform .6s ease";
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = (Array.prototype.indexOf.call(revealEls, el) % 3) * 80;
        setTimeout(() => {
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
        }, delay);
        observer.unobserve(el);
      }
    });
  },
  { threshold: 0.12 }
);
revealEls.forEach((el) => observer.observe(el));
