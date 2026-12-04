// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Theme toggle (remembers choice when storage is available)
const root = document.documentElement;
const toggle = document.getElementById("themeToggle");
function setTheme(t) {
  root.setAttribute("data-theme", t);
  toggle.textContent = t === "dark" ? "☀️" : "🌙";
  try { localStorage.setItem("theme", t); } catch (e) {}
}
let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) {}
setTheme(saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
toggle.addEventListener("click", () => {
  setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
});

// Rotating greetings
const greetings = [
  ["नमस्ते", "Namaste"],
  ["Hello", "English"],
  ["नमस्ते", "Hindi"],
];
const word = document.getElementById("greetWord");
const lang = document.getElementById("greetLang");
let g = 0;
setInterval(() => {
  g = (g + 1) % greetings.length;
  word.style.opacity = 0;
  setTimeout(() => {
    word.textContent = greetings[g][0];
    lang.textContent = greetings[g][1];
    word.style.opacity = 1;
  }, 300);
}, 2600);

// Scroll reveal + one-off animations
function countUp(el) {
  const target = +el.dataset.count;
  const plus = el.dataset.plus === "true";
  const start = performance.now();
  const dur = 1600;
  (function tick(now) {
    const p = Math.min((now - start) / dur, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(target * eased).toLocaleString() + (p === 1 && plus ? "+" : "");
    if (p < 1) requestAnimationFrame(tick);
  })(start);
}

const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    el.classList.add("in");
    const num = el.querySelector("[data-count]");
    if (num) countUp(num);
    io.unobserve(el);
  });
}, { threshold: 0.18 });

document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// Parallax on hero layers
const layers = document.querySelectorAll("[data-speed]");
let ticking = false;
window.addEventListener("scroll", () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const y = window.scrollY;
    if (y < window.innerHeight * 1.2) {
      layers.forEach((l) => {
        l.style.transform = `translateY(${y * l.dataset.speed}px)`;
      });
    }
    ticking = false;
  });
});
