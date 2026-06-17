// ============================================================
// Akanksha Sahu — Personal Portfolio
// script.js
// ============================================================

/* ── Typed Text ─────────────────────────────────────────── */
const typedStrings = [
  "Web Developer",
  "UI/UX Enthusiast",
  "Python Programmer",
  "Problem Solver",
  "Creative Thinker"
];

let strIndex = 0, charIndex = 0, isDeleting = false;
const typedEl = document.getElementById("typed-text");

function typeLoop() {
  if (!typedEl) return;
  const current = typedStrings[strIndex];
  const speed = isDeleting ? 60 : 110;

  if (!isDeleting && charIndex <= current.length) {
    typedEl.textContent = current.slice(0, charIndex++);
  } else if (isDeleting && charIndex >= 0) {
    typedEl.textContent = current.slice(0, charIndex--);
  }

  if (!isDeleting && charIndex > current.length) {
    isDeleting = true;
    setTimeout(typeLoop, 1600);
    return;
  }

  if (isDeleting && charIndex < 0) {
    isDeleting = false;
    strIndex = (strIndex + 1) % typedStrings.length;
    charIndex = 0;
    setTimeout(typeLoop, 400);
    return;
  }

  setTimeout(typeLoop, speed);
}

/* ── Theme Toggle ───────────────────────────────────────── */
const themeBtn = document.getElementById("theme-toggle");
const body = document.body;

const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
if (savedTheme === "light") {
  body.classList.add("light");
  themeBtn.textContent = "🌙";
} else {
  themeBtn.textContent = "☀️";
}

themeBtn.addEventListener("click", () => {
  body.classList.toggle("light");
  const isLight = body.classList.contains("light");
  themeBtn.textContent = isLight ? "🌙" : "☀️";
  localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
});

/* ── Navbar: scroll + active links ─────────────────────── */
const navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll(".nav-link[data-section]");
const sections = document.querySelectorAll("section[id]");

function updateNavbar() {
  const scrollY = window.scrollY;

  // scrolled style
  navbar.classList.toggle("scrolled", scrollY > 40);

  // active link
  let current = "";
  sections.forEach(sec => {
    if (scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navLinks.forEach(link => {
    link.classList.toggle("active", link.dataset.section === current);
  });

  // progress bar
  const docH = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docH ? (scrollY / docH) * 100 : 0;
  document.getElementById("progress-bar").style.width = pct + "%";

  // back-to-top
  document.getElementById("back-to-top").classList.toggle("visible", scrollY > 400);
}

window.addEventListener("scroll", updateNavbar, { passive: true });

/* ── Smooth Scroll for all anchor links ─────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", e => {
    const target = document.querySelector(anchor.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      // close mobile nav if open
      mobileNav.classList.remove("open");
      hamburger.classList.remove("open");
    }
  });
});

/* ── Hamburger / Mobile Nav ─────────────────────────────── */
const hamburger = document.getElementById("hamburger");
const mobileNav = document.getElementById("mobile-nav");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("open");
  mobileNav.classList.toggle("open");
});

/* ── Skill Bar Animation ────────────────────────────────── */
const skillObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const bar = entry.target.querySelector(".skill-bar");
      if (bar) bar.style.width = bar.dataset.pct + "%";
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll(".skill-card").forEach(card => skillObserver.observe(card));

/* ── Reveal on Scroll ────────────────────────────────────── */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add("visible"), i * 80);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

/* ── Counter Animation ───────────────────────────────────── */
function animateCounter(el, target, suffix = "+") {
  const duration = 1800;
  const step = Math.ceil(target / (duration / 16));
  let current = 0;
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = current + suffix;
    if (current >= target) clearInterval(timer);
  }, 16);
}

const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.dataset.target, 10);
      const suffix = el.dataset.suffix || "+";
      animateCounter(el, target, suffix);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll("[data-target]").forEach(el => counterObserver.observe(el));

/* ── Particle Canvas ─────────────────────────────────────── */
(function () {
  const canvas = document.getElementById("particle-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let W, H, particles = [];

  function resize() {
    W = canvas.width = canvas.parentElement.offsetWidth;
    H = canvas.height = canvas.parentElement.offsetHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  const COUNT = 55;

  function rand(min, max) { return Math.random() * (max - min) + min; }

  for (let i = 0; i < COUNT; i++) {
    particles.push({
      x: rand(0, 1) * W,
      y: rand(0, 1) * H,
      r: rand(1, 2.5),
      vx: rand(-0.3, 0.3),
      vy: rand(-0.3, 0.3),
      alpha: rand(0.2, 0.7)
    });
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    const isDark = !document.body.classList.contains("light");
    const colour = isDark ? "108,99,255" : "108,99,255";

    particles.forEach((p, i) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${colour},${p.alpha})`;
      ctx.fill();

      // lines
      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x, dy = p.y - q.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(${colour},${0.12 * (1 - dist / 100)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    });

    requestAnimationFrame(draw);
  }
  draw();
})();

/* ── Contact Form ────────────────────────────────────────── */
const form = document.getElementById("contact-form");
if (form) {
  form.addEventListener("submit", e => {
    e.preventDefault();
    const btn = form.querySelector(".btn-submit");
    btn.textContent = "Sending…";
    btn.disabled = true;

    setTimeout(() => {
      form.reset();
      btn.textContent = "Send Message ✉️";
      btn.disabled = false;
      const success = document.getElementById("form-success");
      if (success) {
        success.classList.add("show");
        setTimeout(() => success.classList.remove("show"), 4000);
      }
    }, 1500);
  });
}

/* ── Back To Top ─────────────────────────────────────────── */
document.getElementById("back-to-top").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ── Init ─────────────────────────────────────────────────── */
window.addEventListener("DOMContentLoaded", () => {
  updateNavbar();
  setTimeout(typeLoop, 700);
});
