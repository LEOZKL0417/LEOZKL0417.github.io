// Desk homepage: hotspots, pop-up cards, typing screen, lamp night mode.
const IMG_W = 1672;
const IMG_H = 941;

// Boxes are in image pixels: [left, top, width, height].
const HOTSPOTS = [
  { id: "camera", box: [1222, 458, 208, 134], label: "Photos", href: "portfolio.html" },
  { id: "books", box: [110, 445, 295, 165], label: "Notes & reading", href: "interesting.html" },
  { id: "lamp", box: [1418, 302, 200, 252], label: "Lamp", action: "lamp" },
  { id: "headphones", box: [1098, 615, 156, 182], label: "On repeat", pop: "music" },
  { id: "owl", box: [1298, 618, 204, 190], label: "日本語", pop: "owl" },
  { id: "car", box: [218, 620, 346, 210], label: "Red Bull Racing", pop: "f1" },
  { id: "jerseys", box: [710, 50, 372, 228], label: "Warriors · Pistons", pop: "nba", below: true },
  { id: "lion", box: [1122, 82, 186, 192], label: "Columbia Lions", href: "#about", below: true },
  { id: "wolverine", box: [1330, 82, 188, 192], label: "Michigan Wolverines", href: "#about", below: true },
  { id: "figures", box: [442, 328, 215, 124], label: "Windowsill crew", pop: "figures" },
  { id: "window", box: [105, 60, 545, 265], label: "New York", pop: "nyc", below: true },
];

const POPS = {
  music: {
    kicker: "On repeat",
    title: "Song coming soon",
    body: "<p>The headphones will play whatever I'm listening to lately.</p>",
  },
  owl: {
    kicker: "日本語",
    title: "毎日少しずつ",
    body: "<p>Learning Japanese a little every day, with a very persistent green owl.</p>",
  },
  f1: {
    kicker: "Formula 1",
    title: "Red Bull Racing",
    body: "<p>Race weekends are booked.</p>",
  },
  nba: {
    kicker: "NBA",
    title: "Warriors & Pistons",
    body: "<p>Steph Curry and Cade Cunningham fan.</p>",
  },
  figures: {
    kicker: "On the windowsill",
    title: "The crew",
    body: "<p>A few characters from anime I grew up with.</p>",
  },
  nyc: {
    kicker: "Currently in",
    title: "New York",
    body: '<p class="clock" id="nyc-clock">--:--</p><p>local time, near Columbia.</p>',
  },
};

const scene = document.getElementById("scene");
const scroller = document.getElementById("scroller");
const pop = document.getElementById("pop");
const pct = (v, total) => `${(v / total) * 100}%`;

for (const h of HOTSPOTS) {
  const el = document.createElement(h.href ? "a" : "button");
  el.className = "hot" + (h.below ? " below" : "");
  if (h.href) el.href = h.href;
  else el.type = "button";
  el.setAttribute("aria-label", h.label);
  const [x, y, w, hgt] = h.box;
  Object.assign(el.style, {
    left: pct(x, IMG_W),
    top: pct(y, IMG_H),
    width: pct(w, IMG_W),
    height: pct(hgt, IMG_H),
  });
  el.innerHTML = `<span class="tag">${h.label}</span><span class="dot"></span>`;
  if (h.action === "lamp") el.addEventListener("click", toggleLamp);
  if (h.pop) el.addEventListener("click", () => openPop(h.pop));
  scene.appendChild(el);
}

scene.addEventListener("pointerdown", () => scene.classList.add("touched"), { once: true });

// pop-up cards
let clockTimer = null;
function openPop(key) {
  const p = POPS[key];
  document.getElementById("pop-kicker").textContent = p.kicker;
  document.getElementById("pop-title").textContent = p.title;
  document.getElementById("pop-body").innerHTML = p.body;
  pop.showModal();
  if (key === "nyc") {
    const tick = () => {
      const el = document.getElementById("nyc-clock");
      if (el) {
        el.textContent = new Date().toLocaleTimeString("en-US", {
          timeZone: "America/New_York",
          hour: "numeric",
          minute: "2-digit",
        });
      }
    };
    tick();
    clockTimer = setInterval(tick, 10000);
  }
}
pop.addEventListener("close", () => clearInterval(clockTimer));
pop.querySelector(".pop-close").addEventListener("click", () => pop.close());
pop.addEventListener("click", (e) => {
  if (e.target === pop) pop.close();
});

// lamp: day <-> night (preload the night image so the first switch is smooth)
new Image().src = "assets/desk/desk-night.jpg";
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem("desk-theme", theme);
  } catch {}
}
function toggleLamp() {
  setTheme(document.documentElement.dataset.theme === "night" ? "day" : "night");
}
try {
  const saved = localStorage.getItem("desk-theme");
  if (saved) document.documentElement.dataset.theme = saved;
} catch {}
document.querySelectorAll('[data-action="lamp"]').forEach((b) => b.addEventListener("click", toggleLamp));

// typing line on the laptop screen
const typed = document.getElementById("typed");
const line = "> hello, world";
let i = 0;
(function type() {
  typed.textContent = line.slice(0, i);
  if (i++ < line.length) setTimeout(type, 90);
})();

// phones: start the scene centered on the laptop
function centerScene() {
  if (scroller.scrollWidth > scroller.clientWidth) {
    const laptopCenter = (890 / IMG_W) * scene.clientWidth;
    scroller.scrollLeft = laptopCenter - scroller.clientWidth / 2;
  }
}
window.addEventListener("load", centerScene);

// top bar turns solid once past the desk
const bar = document.querySelector(".topbar");
const stage = document.querySelector(".stage");
new IntersectionObserver(([entry]) => bar.classList.toggle("solid", !entry.isIntersecting), {
  rootMargin: "-60px 0px 0px 0px",
}).observe(stage);

document.getElementById("year").textContent = new Date().getFullYear();
