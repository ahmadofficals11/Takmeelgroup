/* =========================================================
   TAKMEEL GROUP — Shared layout + interactions
   ========================================================= */
document.documentElement.classList.add("js");

const ICON = {
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  left: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>',
  right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
  up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6-6 6 6"/></svg>',
  close: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 22s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.6"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M5 3h3.5l2 5-2.5 1.5a11 11 0 005.5 5.5l1.5-2.5 5 2V18a2 2 0 01-2 2A16 16 0 013 5a2 2 0 012-2z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M3.5 6l8.5 7 8.5-7"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  fb: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8.5V6.8c0-.8.5-1 1-1h2V2.2h-2.8C11 2.2 10.3 4.4 10.3 6v2.5H8V12h2.3v9.8H14V12h2.7l.4-3.5H14z"/></svg>',
  in: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 11-.02 5 2.5 2.5 0 01.02-5zM3 9.8h4v11H3zM9.5 9.8h3.8v1.6c.6-1 1.9-1.9 3.9-1.9 4 0 4.8 2.5 4.8 5.9v5.4h-4v-4.8c0-1.2 0-2.7-1.7-2.7s-1.9 1.3-1.9 2.6v4.9h-4z"/></svg>',
  ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/></svg>',
  yt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 8.2a3 3 0 00-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 002 8.2 31 31 0 001.6 12 31 31 0 002 15.8a3 3 0 002.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 002.1-2.1 31 31 0 00.4-3.8 31 31 0 00-.4-3.8zM10 15V9l5.2 3L10 15z"/></svg>',
};

const LOGO_MARK = `
<svg class="logo-mark" viewBox="0 0 64 70" fill="none" aria-hidden="true">
  <defs><linearGradient id="lg-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ecd09a"/><stop offset=".5" stop-color="#c59b5f"/><stop offset="1" stop-color="#9a7139"/></linearGradient></defs>
  <path d="M6 10c10-6 30-8 52-4-6 1-12 2-17 4" stroke="url(#lg-gold)" stroke-width="3" stroke-linecap="round"/>
  <path d="M41 10c-6 10-10 22-12 40" stroke="url(#lg-gold)" stroke-width="5" stroke-linecap="round"/>
  <path d="M16 18h8" stroke="url(#lg-gold)" stroke-width="2"/>
  <g stroke="url(#lg-gold)" stroke-width="1.6">
    <path d="M8 64V40h9v24M17 64V30h10v34M37 64V34h9v30M46 64V44h9v20"/>
    <path d="M11 45h3M11 50h3M11 55h3M20 35h4M20 40h4M20 45h4M20 50h4M20 55h4M40 39h3M40 44h3M40 49h3M40 54h3M49 49h3M49 54h3"/>
    <path d="M3 64h58"/>
  </g>
</svg>`;

const LOGO = (href = "index.html") => `
<a href="${href}" class="logo" aria-label="Takmeel Group home">
  ${LOGO_MARK}
  <span class="logo-text"><b>TAKMEEL</b><small>GROUP</small></span>
</a>`;

const NAV = [
  ["index.html", "Home"],
  ["about.html", "About Us"],
  ["services.html", "Services"],
  ["projects.html", "Projects"],
  ["portfolio.html", "Portfolio"],
  ["contact.html", "Contact"],
];

const page = document.body.dataset.page || "index";
const navLinks = NAV.map(
  ([href, label]) => `<li><a href="${href}" class="${href === page + ".html" ? "active" : ""}">${label}</a></li>`
).join("");

const SOCIALS = `
<div class="socials">
  <a href="#" aria-label="Facebook">${ICON.fb}</a>
  <a href="#" aria-label="LinkedIn">${ICON.in}</a>
  <a href="#" aria-label="Instagram">${ICON.ig}</a>
  <a href="#" aria-label="YouTube">${ICON.yt}</a>
</div>`;

/* ---------- Header ---------- */
const headerEl = document.getElementById("site-header");
if (headerEl) {
  headerEl.className = "site-header";
  headerEl.innerHTML = `
  <div class="container">
    ${LOGO()}
    <nav class="main-nav" aria-label="Primary"><ul>${navLinks}</ul></nav>
    <div class="header-actions">
      <a href="contact.html" class="btn btn-sm">Get a Consultation ${ICON.arrow}</a>
      <button class="burger" aria-label="Open menu"><span></span><span></span><span></span></button>
    </div>
  </div>`;

  document.body.insertAdjacentHTML(
    "beforeend",
    `<div class="offcanvas-overlay"></div>
    <aside class="offcanvas" aria-label="Menu">
      <div class="offcanvas-top">${LOGO()}<button class="offcanvas-close" aria-label="Close menu">${ICON.close}</button></div>
      <nav class="offcanvas-nav">${NAV.map(([h, l]) => `<a href="${h}" class="${h === page + ".html" ? "active" : ""}">${l}</a>`).join("")}<a href="blog.html" class="${page === "blog" ? "active" : ""}">News &amp; Insights</a></nav>
      <div><h5>Get in touch</h5>
        <ul class="contact-list">
          <li>${ICON.pin}<span>123 Business Avenue, Gulberg III, Lahore, Pakistan</span></li>
          <li>${ICON.phone}<a href="tel:+923001234567">+92 300 1234567</a></li>
          <li>${ICON.mail}<a href="mailto:info@takmeelgroup.com">info@takmeelgroup.com</a></li>
        </ul>
      </div>
      <div><h5>Follow us</h5>${SOCIALS}</div>
    </aside>
    <button class="back-top" aria-label="Back to top">${ICON.up}</button>`
  );
}

/* ---------- Footer ---------- */
const footerEl = document.getElementById("site-footer");
if (footerEl) {
  footerEl.className = "site-footer";
  footerEl.innerHTML = `
  <div class="container">
    <div class="footer-grid">
      <div>
        ${LOGO()}
        <p>Building value through premium properties, renovations, and unforgettable experiences.</p>
        ${SOCIALS}
      </div>
      <div>
        <h4>Quick Links</h4>
        <ul class="footer-links">${NAV.map(([h, l]) => `<li><a href="${h}">${l}</a></li>`).join("")}<li><a href="blog.html">News &amp; Insights</a></li></ul>
      </div>
      <div>
        <h4>Our Services</h4>
        <ul class="footer-links">
          <li><a href="services.html#property">Property Dealing</a></li>
          <li><a href="services.html#renovation">Renovation</a></li>
          <li><a href="services.html#events">Event Management</a></li>
          <li><a href="services.html#investment">Investment Opportunities</a></li>
        </ul>
      </div>
      <div>
        <h4>Get In Touch</h4>
        <ul class="contact-list">
          <li>${ICON.pin}<span>123 Business Avenue, Lahore, Pakistan</span></li>
          <li>${ICON.phone}<a href="tel:+923001234567">+92 300 1234567</a></li>
          <li>${ICON.mail}<a href="mailto:info@takmeelgroup.com">info@takmeelgroup.com</a></li>
        </ul>
        <form class="newsletter" onsubmit="event.preventDefault(); this.querySelector('input').value=''; this.querySelector('input').placeholder='Thank you for subscribing!';">
          <input type="email" placeholder="Your email address" required aria-label="Email" />
          <button type="submit" aria-label="Subscribe">${ICON.arrow}</button>
        </form>
      </div>
    </div>
  </div>
  <div class="container footer-bottom">
    <span>© ${new Date().getFullYear()} Takmeel Group. All rights reserved.</span>
    <div class="links"><a href="#">Privacy Policy</a><a href="#">Terms &amp; Conditions</a></div>
  </div>`;
}

/* ---------- Header scroll + back to top ---------- */
const header = document.querySelector(".site-header");
const backTop = document.querySelector(".back-top");
const onScroll = () => {
  const y = window.scrollY;
  header && header.classList.toggle("scrolled", y > 40);
  backTop && backTop.classList.toggle("show", y > 600);
};
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();
backTop && backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

/* ---------- Off-canvas menu ---------- */
const toggleMenu = (open) => document.body.classList.toggle("menu-open", open);
document.querySelector(".burger")?.addEventListener("click", () => toggleMenu(true));
document.querySelector(".offcanvas-close")?.addEventListener("click", () => toggleMenu(false));
document.querySelector(".offcanvas-overlay")?.addEventListener("click", () => toggleMenu(false));
document.addEventListener("keydown", (e) => e.key === "Escape" && toggleMenu(false));

/* ---------- Image fallback (keeps layout elegant if a photo fails) ---------- */
document.querySelectorAll("img").forEach((img) => {
  img.addEventListener("error", () => { img.style.opacity = "0"; img.parentElement?.classList.add("img-fallback"); }, { once: true });
});

/* ---------- Reveal on scroll ---------- */
const io = new IntersectionObserver(
  (entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }),
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

/* ---------- Counters ---------- */
const counterIO = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    const el = en.target, end = +el.dataset.count, suffix = el.dataset.suffix || "+";
    const dur = 1800, t0 = performance.now();
    const tick = (t) => {
      const p = Math.min((t - t0) / dur, 1), eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(end * eased) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    counterIO.unobserve(el);
  });
}, { threshold: 0.6 });
document.querySelectorAll("[data-count]").forEach((el) => counterIO.observe(el));

/* ---------- Hero slider ---------- */
(function heroSlider() {
  const hero = document.querySelector(".hero");
  if (!hero) return;
  const slides = [...hero.querySelectorAll(".hero-slide")];
  const dots = [...hero.querySelectorAll(".hero-dots button")];
  const anim = hero.querySelector(".hero-anim");
  const texts = slides.map((s) => s.dataset);
  let i = 0, timer;
  const go = (n) => {
    i = (n + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle("active", k === i));
    dots.forEach((d, k) => { d.classList.remove("active"); if (k === i) { void d.offsetWidth; d.classList.add("active"); } });
    if (anim && texts[i].eyebrow) {
      anim.classList.remove("go"); void anim.offsetWidth;
      anim.querySelector(".eyebrow").textContent = texts[i].eyebrow;
      anim.querySelector("h1").innerHTML = texts[i].title;
      anim.querySelector("p").textContent = texts[i].text;
      anim.classList.add("go");
    }
    clearInterval(timer);
    timer = setInterval(() => go(i + 1), 6000);
  };
  hero.querySelector(".hero-prev")?.addEventListener("click", () => go(i - 1));
  hero.querySelector(".hero-next")?.addEventListener("click", () => go(i + 1));
  dots.forEach((d, k) => d.addEventListener("click", () => go(k)));
  go(0);
})();

/* ---------- Card sliders (testimonials etc.) ---------- */
document.querySelectorAll("[data-slider]").forEach((wrap) => {
  const track = wrap.querySelector(".slider-track");
  const items = track.children;
  let idx = 0;
  const perView = () => (innerWidth <= 640 ? 1 : innerWidth <= 960 ? 2 : 3);
  const update = () => {
    const max = Math.max(0, items.length - perView());
    idx = Math.min(Math.max(idx, 0), max);
    const w = items[0].getBoundingClientRect().width + 28;
    track.style.transform = `translateX(${-idx * w}px)`;
  };
  const scope = wrap.closest("section") || document;
  scope.querySelector("[data-prev]")?.addEventListener("click", () => { idx--; update(); });
  scope.querySelector("[data-next]")?.addEventListener("click", () => {
    idx = idx >= items.length - perView() ? 0 : idx + 1; update();
  });
  addEventListener("resize", update);
  setInterval(() => { idx = idx >= items.length - perView() ? 0 : idx + 1; update(); }, 7000);
});

/* ---------- Filters ---------- */
document.querySelectorAll("[data-filter-group]").forEach((group) => {
  const target = document.querySelector(group.dataset.filterGroup);
  group.querySelectorAll("button").forEach((btn) =>
    btn.addEventListener("click", () => {
      group.querySelector(".active")?.classList.remove("active");
      btn.classList.add("active");
      const f = btn.dataset.filter;
      target.querySelectorAll(".filter-item").forEach((it) => {
        const show = f === "all" || it.dataset.cat.split(" ").includes(f);
        it.classList.toggle("hide", !show);
        if (show) { it.classList.remove("in"); void it.offsetWidth; it.classList.add("in"); }
      });
    })
  );
});

/* ---------- FAQ accordion ---------- */
document.querySelectorAll(".faq-item").forEach((item) => {
  const q = item.querySelector(".faq-q"), a = item.querySelector(".faq-a");
  q.addEventListener("click", () => {
    const open = item.classList.toggle("open");
    a.style.maxHeight = open ? a.scrollHeight + "px" : 0;
  });
  if (item.classList.contains("open")) a.style.maxHeight = a.scrollHeight + "px";
});

/* ---------- Lightbox ---------- */
(function lightbox() {
  const items = [...document.querySelectorAll(".g-item")];
  if (!items.length) return;
  document.body.insertAdjacentHTML("beforeend", `
    <div class="lightbox" role="dialog" aria-modal="true">
      <button class="round-btn lb-close" aria-label="Close">${ICON.close}</button>
      <button class="round-btn lb-prev" aria-label="Previous">${ICON.left}</button>
      <img alt="" />
      <button class="round-btn lb-next" aria-label="Next">${ICON.right}</button>
      <div class="lb-cap"></div>
    </div>`);
  const lb = document.querySelector(".lightbox"), img = lb.querySelector("img"), cap = lb.querySelector(".lb-cap");
  let cur = 0;
  const visible = () => items.filter((i) => !i.classList.contains("hide"));
  const show = (n) => {
    const v = visible(); cur = (n + v.length) % v.length;
    const el = v[cur];
    img.src = el.dataset.full || el.querySelector("img").src;
    cap.textContent = el.querySelector("h4")?.textContent || "";
    lb.classList.add("open");
  };
  items.forEach((it) => it.addEventListener("click", (e) => { e.preventDefault(); show(visible().indexOf(it)); }));
  lb.querySelector(".lb-close").onclick = () => lb.classList.remove("open");
  lb.querySelector(".lb-prev").onclick = () => show(cur - 1);
  lb.querySelector(".lb-next").onclick = () => show(cur + 1);
  lb.addEventListener("click", (e) => e.target === lb && lb.classList.remove("open"));
  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") lb.classList.remove("open");
    if (e.key === "ArrowLeft") show(cur - 1);
    if (e.key === "ArrowRight") show(cur + 1);
  });
})();

/* ---------- Contact form ---------- */
document.querySelectorAll("form[data-contact]").forEach((form) =>
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const note = form.querySelector(".form-note");
    const btn = form.querySelector("button[type=submit]");
    btn.disabled = true; btn.style.opacity = ".7";
    setTimeout(() => {
      note.classList.add("show"); form.reset(); btn.disabled = false; btn.style.opacity = "";
    }, 700);
  })
);

/* ---------- Preloader ---------- */
window.addEventListener("load", () => document.querySelector(".preloader")?.classList.add("done"));
setTimeout(() => document.querySelector(".preloader")?.classList.add("done"), 2500);
