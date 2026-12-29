/* ===== EDIT YOUR DETAILS HERE ===== */
const SHOP_WHATSAPP = "971508243258";
const STAFF = [
  {name:"Muhammed Shihab", phone:"0521483700", photo:"staff-shihab.jpg", email:"shihabahlan@icloud.com", web:"https://shihabp-dot.github.io/shihabp"},
  {name:"Shaheem",     phone:"0589371182", photo:"staff-shaheem.jpg"},
  {name:"Esmat",       phone:"0563740709", photo:"staff-esmat.jpg"},
  {name:"Nasrudheen",  phone:"0557906713"},
  {name:"Anzar",       phone:"0508243258"},
  {name:"Sultan",      phone:"0547982596", photo:"staff-sultan.jpg"}
];
const PRODUCTS = [
  ["⚙️","Engine Parts",["Piston","Piston Ring","Engine Full Kit","Valve"]],
  ["🏷️","Engine Part Brands",["Teikin","Art","Eristic","TOP","Guide","Rocky (valve)"]],
  ["🛑","Brake Pads",["MK","FBL","Mintayi","Kanso"]],
  ["🔩","Shock Absorbers",["KYB","Powertech","Fix"]],
  ["🔋","Batteries",["Car batteries"]],
  ["🛢️","Engine Oil",["Castrol","ADNOC","Total","Shell","All grades"]],
  ["❄️","Coolant",["ACDelco","ProGuard"]],
  ["🚗","Car Parts",["Toyota","Nissan","Mitsubishi","Korean cars"]]
];
/* ================================== */

const $ = s => document.querySelector(s);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const BLANK = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><rect width="400" height="500" fill="#2b2b2e"/><g fill="#6d6d73"><circle cx="200" cy="190" r="85"/><path d="M50 500c0-125 67-200 150-200s150 75 150 200z"/></g></svg>');
const intl = p => "971" + p.slice(1);
const pretty = p => p.replace(/(\d{3})(\d{3})(\d{4})/, "$1 $2 $3");

// gears
document.querySelectorAll(".gear").forEach(g => {
  let teeth = "";
  for (let i = 0; i < 10; i++) teeth += `<rect x="-7" y="-49" width="14" height="18" rx="2" transform="rotate(${i*36})"/>`;
  g.innerHTML = `<g fill="#ffc61a">${teeth}</g><circle r="27" fill="none" stroke="#ffc61a" stroke-width="15"/>`;
});

$("#products").innerHTML = PRODUCTS.map(([icon, title, list]) => `
  <article class="card"><div class="ico">${icon}</div><h3>${title}</h3>
  <div class="chips">${list.map(x => `<span>${x}</span>`).join("")}</div>
  <a class="ask" target="_blank" rel="noopener" href="https://wa.me/${SHOP_WHATSAPP}?text=${encodeURIComponent("Hello, I need a price for: " + title)}">Ask price on WhatsApp →</a></article>`).join("");

$("#cards").innerHTML = STAFF.map((s, i) => `
  <div class="swiper-slide">
    <img class="photo" src="${s.photo || BLANK}" alt="${s.photo ? s.name : "No photo"}">
    <div class="info"><h3>${s.name}</h3><a class="num" href="tel:+${intl(s.phone)}">${pretty(s.phone)}</a>
      <div class="acts">
        <a class="call" href="tel:+${intl(s.phone)}">📞 Call</a>
        <a class="wa" href="https://wa.me/${intl(s.phone)}" target="_blank" rel="noopener">💬 WhatsApp</a>
        ${s.email ? `<a class="wide" href="mailto:${s.email}">✉️ ${s.email}</a>` : ""}
        ${s.web ? `<a class="wide" href="${s.web}" target="_blank" rel="noopener">🌐 My website</a>` : ""}
        <button class="wide" data-save="${i}">➕ Save contact</button>
      </div></div></div>`).join("");

$("#picker").innerHTML = STAFF.map((s, i) => `
  <button role="tab" aria-selected="${!i}" data-go="${i}"><img src="${s.photo || BLANK}" alt="">${s.name.replace("Muhammed ", "")}</button>`).join("");

const tabs = [...document.querySelectorAll("#picker button")];
const slider = new Swiper("#slider", {
  effect: "coverflow", centeredSlides: true, slidesPerView: 1, spaceBetween: 16, grabCursor: true, speed: 600,
  coverflowEffect: {rotate: 28, stretch: 0, depth: 160, modifier: 1, slideShadows: false},
  navigation: {prevEl: ".prev", nextEl: ".next"},
  on: {slideChange(sw) {
    tabs.forEach((t, i) => t.setAttribute("aria-selected", i === sw.activeIndex));
    if (!calm) gsap.fromTo(sw.slides[sw.activeIndex].querySelectorAll(".info > *, .acts > *"),
      {y: 22, opacity: 0}, {y: 0, opacity: 1, duration: .45, stagger: .06, delay: .2, overwrite: true});
  }}
});
tabs.forEach(t => t.onclick = () => { slider.slideTo(+t.dataset.go); slider.el.scrollIntoView({behavior: calm ? "auto" : "smooth", block: "center"}); });

document.addEventListener("click", e => {
  const b = e.target.closest("[data-save]");
  if (!b) return;
  const s = STAFF[b.dataset.save];
  const card = ["BEGIN:VCARD","VERSION:3.0",`FN:${s.name} (Public Spare Parts Br.1)`,"ORG:Public Spare Parts Br.1",
    `TEL;TYPE=CELL:+${intl(s.phone)}`, s.email && `EMAIL:${s.email}`, s.web && `URL:${s.web}`, "END:VCARD"].filter(Boolean).join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([card], {type: "text/vcard"}));
  a.download = s.name.replace(/\s+/g, "-") + ".vcf";
  a.click();
});

new Swiper("#gallery", {loop: true, spaceBetween: 10, autoplay: calm ? false : {delay: 3000}, pagination: {el: ".swiper-pagination", clickable: true}});

// background slideshow
const shots = document.querySelectorAll("#bg div");
let n = 0;
if (!calm) setInterval(() => {
  shots[n].classList.remove("on");
  n = (n + 1) % shots.length;
  shots[n].classList.add("on");
}, 6000);

// music
const audio = $("#bgm"), btn = $("#music");
audio.volume = .35;
let wanted = false;
const sync = () => { btn.classList.toggle("on", !audio.paused); btn.setAttribute("aria-pressed", !audio.paused); };
audio.onplay = audio.onpause = sync;
const play = () => audio.play().catch(() => {});
btn.onclick = () => { wanted = audio.paused; wanted ? play() : audio.pause(); };
document.addEventListener("visibilitychange", () => document.hidden ? audio.pause() : wanted && play());

// animations
document.querySelectorAll("[data-split]").forEach(el => {
  el.setAttribute("aria-label", el.textContent);
  el.innerHTML = [...el.textContent].map(c => `<span class="ch" style="display:inline-block" aria-hidden="true">${c}</span>`).join("");
});
function intro() {
  if (calm) return;
  gsap.from(".ch", {y: -90, rotateX: 90, opacity: 0, duration: .8, stagger: .05, ease: "back.out(2)"});
  gsap.from(".t3", {x: -200, opacity: 0, delay: .8, duration: .6});
  gsap.from(".arabic, .lead, .hero .row", {y: 30, opacity: 0, delay: 1, stagger: .15});
}
function enter(music) {
  wanted = music;
  if (music) play();
  document.body.classList.remove("locked");
  gsap.to("#splash", {yPercent: -100, duration: calm ? 0 : .7, ease: "power3.inOut", onComplete: () => $("#splash").remove()});
  intro();
}
$("#enter").onclick = () => enter(true);
$("#enter-quiet").onclick = () => enter(false);

gsap.registerPlugin(ScrollTrigger);
if (!calm) {
  gsap.utils.toArray("h2, .card, .tile").forEach(el =>
    gsap.from(el, {y: 50, opacity: 0, duration: .6, ease: "power2.out", clearProps: "all", scrollTrigger: {trigger: el, start: "top 92%"}}));
  gsap.from("#picker button", {scale: 0, stagger: .08, ease: "back.out(2)", clearProps: "all", scrollTrigger: {trigger: "#picker", start: "top 90%"}});
}
new IntersectionObserver(([e]) => $("#fab").classList.toggle("hide", e.isIntersecting), {threshold: .08}).observe($("#team"));
$("#year").textContent = new Date().getFullYear();

// suggestions and feedback by email
const FEEDBACK_EMAIL = "publicbr1@proton.me";
const chat = $("#chat"), toggle = $("#chat-toggle");
function setChat(open) {
  chat.classList.toggle("open", open); toggle.classList.toggle("open", open); chat.inert = !open;
  toggle.setAttribute("aria-expanded", open);
  toggle.setAttribute("aria-label", open ? "Close" : "Send suggestions or feedback");
}
toggle.onclick = () => setChat(!chat.classList.contains("open"));
document.addEventListener("keydown", e => e.key === "Escape" && setChat(false));
let rating = 0;
$("#stars").innerHTML = [1,2,3,4,5].map(i => `<button type="button" aria-label="${i} star">★</button>`).join("");
const stars = [...$("#stars").children];
stars.forEach((s, i) => s.onclick = () => { rating = i + 1; stars.forEach((x, j) => x.classList.toggle("lit", j <= i)); });
$("#fb").onsubmit = e => {
  e.preventDefault();
  const body = `Type: ${$("#ftype").value}\nName: ${$("#fname").value}\nPhone: ${$("#fphone").value}\nRating: ${rating ? rating + "/5" : "-"}\n\n${$("#ftext").value}`;
  location.href = `mailto:${FEEDBACK_EMAIL}?subject=${encodeURIComponent("Customer " + $("#ftype").value.toLowerCase() + " - Br.1 website")}&body=${encodeURIComponent(body)}`;
};
$("#copy").onclick = () => navigator.clipboard?.writeText(FEEDBACK_EMAIL).then(() => $("#copy").textContent = "Copied").catch(() => {});
