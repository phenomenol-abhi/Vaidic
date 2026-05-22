// Typing headline
const phrases = ["Shorthand Mastery.", "Computer Typing.", "Career Skills.", "Certified Training."];
const el = document.getElementById("typed");
if (el) {
  let i = 0, t = "", del = false;
  (function tick() {
    const cur = phrases[i];
    if (!del && t === cur) { setTimeout(() => { del = true; tick(); }, 1400); return; }
    if (del && t === "") { del = false; i = (i + 1) % phrases.length; }
    t = del ? cur.slice(0, t.length - 1) : cur.slice(0, t.length + 1);
    el.textContent = t;
    setTimeout(tick, del ? 45 : 90);
  })();
}

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach((e, idx) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add("in"), idx * 120);
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll(".card, .tl-card").forEach(el => io.observe(el));
