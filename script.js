const $ = (s) => document.querySelector(s);

/* ---------- Header + mobile nav ---------- */
const header = $("#header");
const navToggle = $("#navToggle");
const navLinks = $("#navLinks");

addEventListener("scroll", () => header.classList.toggle("scrolled", scrollY > 20));

function setNav(open) {
  navLinks.classList.toggle("open", open);
  navToggle.classList.toggle("open", open);
  navToggle.setAttribute("aria-expanded", open);
}
navToggle.addEventListener("click", () => setNav(!navLinks.classList.contains("open")));
navLinks.addEventListener("click", (e) => { if (e.target.tagName === "A") setNav(false); });

/* ---------- Offers (India time) ---------- */
function indiaHour() {
  return Number(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", hourCycle: "h23", timeZone: "Asia/Kolkata" }).format(new Date()));
}

function renderOffers() {
  const hour = indiaHour();
  const isLive = (o) => hour >= o.start && hour < o.end;

  $("#offerGrid").innerHTML = OFFERS.map((o) => `
    <li class="offer ${isLive(o) ? "live" : ""}">
      <span class="offer-time">${o.time}</span>
      <div class="offer-name">
        <h3>${o.name}</h3>
        ${isLive(o) ? '<span class="badge">Available now</span>' : ""}
      </div>
      <strong>${o.price}</strong>
    </li>`).join("");

  const live = OFFERS.filter(isLive);
  const next = OFFERS.find((o) => o.start > hour);
  const box = $("#liveOffer");
  const shown = live.length ? live : next ? [next] : [];

  box.hidden = !shown.length;
  box.classList.toggle("upcoming", !live.length);
  $("#liveLabel").textContent = live.length ? "Live offer right now" : next ? `Next offer · ${next.time}` : "";
  $("#liveText").textContent = shown.map((o) => `${o.name} @ ${o.price}`).join("  •  ");
}

/* ---------- Menu ---------- */
let type = "food";
let category = "all";
let query = "";

const price = (p) => (p == null ? "–" : `₹${p}`);

function renderChips() {
  const list = [{ id: "all", title: "All" }, ...MENU.filter((c) => c.type === type)];
  $("#chips").innerHTML = list
    .map((c) => `<button class="chip ${c.id === category ? "active" : ""}" data-id="${c.id}">${c.title}</button>`)
    .join("");
}

function renderMenu() {
  const q = query.trim().toLowerCase();

  // Search karte waqt food aur drinks dono mein dhoondo
  const cards = MENU
    .filter((c) => q || (c.type === type && (category === "all" || c.id === category)))
    .map((c) => {
      const items = !q || c.title.toLowerCase().includes(q)
        ? c.items
        : c.items.filter(([name]) => name.toLowerCase().includes(q));
      return { ...c, items };
    })
    .filter((c) => c.items.length);

  $("#menuGrid").innerHTML = cards.map((c) => `
    <article class="menu-card ${c.columns ? "two-col" : ""}">
      <div class="menu-title">
        <h3>${c.title}</h3>
        ${c.columns ? `<div class="cols">${c.columns.map((x) => `<span>${x}</span>`).join("")}</div>` : ""}
      </div>
      <ul>
        ${c.items.map(([name, ...prices]) => `
          <li>
            <span class="name">${name}</span>
            <span class="dots"></span>
            ${prices.map((p) => `<span class="price">${price(p)}</span>`).join("")}
          </li>`).join("")}
      </ul>
      ${c.note ? `<p class="note">+ ${c.note}</p>` : ""}
    </article>`).join("");

  $("#noResult").hidden = cards.length > 0;
  $("#chips").hidden = Boolean(q);
}

function setType(value, cat = "all") {
  type = value;
  category = cat;
  query = "";
  $("#search").value = "";
  document.querySelectorAll(".switch button").forEach((b) => b.classList.toggle("active", b.dataset.type === type));
  renderChips();
  renderMenu();
}

document.querySelectorAll(".switch button").forEach((b) => b.addEventListener("click", () => setType(b.dataset.type)));

$("#chips").addEventListener("click", (e) => {
  const chip = e.target.closest(".chip");
  if (chip) setType(type, chip.dataset.id);
});

$("#search").addEventListener("input", (e) => { query = e.target.value; renderMenu(); });

document.querySelectorAll("[data-go]").forEach((card) => card.addEventListener("click", () => {
  const cat = MENU.find((c) => c.id === card.dataset.go);
  setType(cat.type, cat.id);
  $("#menu").scrollIntoView({ behavior: "smooth" });
}));

/* ---------- Scroll reveal ---------- */
const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
  if (entry.isIntersecting) {
    entry.target.classList.add("visible");
    observer.unobserve(entry.target);
  }
}), { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

/* ---------- Init ---------- */
const track = $("#marquee");
track.innerHTML += track.innerHTML; // seamless loop
$("#year").textContent = new Date().getFullYear();
renderChips();
renderMenu();
renderOffers();
setInterval(renderOffers, 60000);
