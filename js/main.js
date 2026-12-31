/* ============================================================
   RovyPet — front-end logic
   Loads content/site.json and content/products.json and renders.
   All editable text lives in the JSON files (managed via the CMS).
   ============================================================ */

const state = { site: null, products: [] };

/* Fallback data so the page still works if opened directly as a file
   (file:// blocks fetch). When hosted on Cloudflare Pages, JSON loads normally. */
const FALLBACK_SITE = {
  brandName: "RovyPet",
  brandTagline: "Certified Compostable Pet Packaging — Made in Our Factory",
  heroKicker: "OUR FACTORY · CERTIFIED COMPOSTABLE PET PACKAGING",
  heroTitle: "Eco-Friendly Biodegradable Pet Poop Bags & Dispensers",
  heroText: "We manufacture certified home & industrial compostable pet waste bags and solid-top bag dispensers in our factory. Custom logo printing, retail packaging and flexible MOQs — directly from our production line to your brand.",
  heroPrimaryCta: "View Products",
  heroSecondaryCta: "Custom Label",
  email: "daniel@rovypet.com",
  email2: "kerwin@rovypet.com",
  productSectionTitle: "Our Product Range",
  productSectionText: "Five manufacture-to-order lines from our factory: certified compostable bags, EPI and PE bags, bag dispensers and drawstring cat litter liners.",
  aboutTitle: "Our Factory",
  aboutText: "RovyPet is a pet packaging manufacturer with our own production lines for compostable bags, printed rolls and bag dispensers. From raw film extrusion and water-based printing to bag making, inspection and retail packing, every step is handled in our factory.",
  statYears: "OK compost",
  statYearsLabel: "HOME Certified (TÜV Austria)",
  statClients: "EN 13432",
  statClientsLabel: "DIN CERTCO Certified",
  statCountries: "24h",
  statCountriesLabel: "Typical Quote Reply",
  contactTitle: "Start Your Custom Order",
  contactText: "Send Daniel or Kerwin your size, material, quantity and artwork. They reply within 24 hours and can arrange factory samples before bulk production.",
  footerNote: "RovyPet | Biodegradable Pet Poop Bags & Portable Dispensers — Made in Our Factory",
  footerCompany: "Rovy Pet Products"
};
const FALLBACK_PRODUCTS = [
  { slug: "biodegradable-poop-bags", name: "Biodegradable Dog Poop Bags", category: "Biodegradable", shortDesc: "Plant-based compostable bags made in our factory with OK compost HOME and DIN CERTCO certification. Leak-proof, custom printed, available on rolls or in retail boxes.", image: "assets/images/bag-compostable-rolls.jpg", badge: "Certified Compostable", featured: true },
  { slug: "bag-dispenser", name: "Portable Bag Dispenser", category: "Dispensers", shortDesc: "Capsule-shaped bag dispenser with a solid closed top, matching lanyard and visible stock window. Eight stock colors, custom logo and combo packaging.", image: "assets/images/dispenser-colors.jpg", badge: "8 Stock Colors", featured: true },
  { slug: "epi-poop-bags", name: "EPI Dog Poop Bags", category: "EPI & PE", shortDesc: "HDPE/LDPE bags with EPI additive produced on our standard film lines. An economical custom-printed option for cost-sensitive programs.", image: "assets/images/bag-epi-colorrolls.jpg", badge: "", featured: true },
  { slug: "pe-poop-bags", name: "PE Dog Poop Bags", category: "EPI & PE", shortDesc: "Classic polyethylene waste bags with strong tear resistance and leak protection, made to your size, thickness, color and print for high-volume programs.", image: "assets/images/bag-pe-greenrolls.jpg", badge: "Best Value", featured: true },
  { slug: "drawstring-cat-litter-bags", name: "Drawstring Cat Litter Bags", category: "Cat Litter", shortDesc: "Heavy-duty cat litter liners with reinforced easy-tie drawstring handles and odor sealing. Fully customizable in size, thickness, color and print.", image: "assets/images/cat-litter-drawstring.jpg", badge: "", featured: true }
];

async function loadJSON(path, fallback) {
  try {
    const res = await fetch(path, { cache: "no-store" });
    if (!res.ok) throw new Error("HTTP " + res.status);
    return await res.json();
  } catch (e) {
    return fallback;
  }
}

function applySite(site) {
  if (!site) return;
  document.querySelectorAll("[data-site]").forEach((el) => {
    const key = el.getAttribute("data-site");
    if (site[key] !== undefined && site[key] !== "") el.textContent = site[key];
  });
  /* Note: <title> is intentionally left static for SEO — never overwritten by JS */

  const emails = [site.email, site.email2].filter(Boolean);
  const allRecipients = emails.join(",");
  const wrap = document.getElementById("contactMethods");
  if (wrap && emails.length) {
    wrap.innerHTML = emails.map((email) => {
      const name = email.split("@")[0].replace(/^./, (c) => c.toUpperCase());
      return `<a class="contact-method" href="mailto:${escapeAttr(email)}">`
        + `<span class="method-icon">@</span>`
        + `<span><small>Direct Contact — ${escapeHtml(name)}</small><strong>${escapeHtml(email)}</strong></span></a>`;
    }).join("");
  }
  const contactFloat = document.getElementById("contactFloat");
  if (contactFloat && allRecipients) contactFloat.href = "mailto:" + allRecipients;
  const footerMails = document.getElementById("footerMails");
  if (footerMails && emails.length) footerMails.textContent = "Contact: " + emails.join(" · ");
}

function renderProducts(products) {
  const grid = document.getElementById("productGrid");
  const filterBar = document.getElementById("filterBar");
  if (!grid || !products) return;

  const categories = ["All", ...new Set(products.map((p) => p.category).filter(Boolean))];
  filterBar.innerHTML = categories
    .map((c, i) => `<button class="filter-btn ${i === 0 ? "active" : ""}" data-filter="${escapeHtml(c)}">${escapeHtml(c)}</button>`)
    .join("");

  function draw(filter) {
    const list = filter === "All" ? products : products.filter((p) => p.category === filter);
    grid.innerHTML = list.map((p) => `
      <article class="product-card">
        <div class="product-img">
          <img src="${escapeAttr(p.image)}" alt="${escapeAttr(p.name)}" loading="lazy">
          ${p.badge ? `<span class="product-badge">${escapeHtml(p.badge)}</span>` : ""}
        </div>
        <div class="product-body">
          <div class="product-cat">${escapeHtml(p.category || "Product")}</div>
          <h3 class="product-name">${escapeHtml(p.name)}</h3>
          <p class="product-desc">${escapeHtml(p.shortDesc || "")}</p>
          <a href="/products/${encodeURIComponent(p.slug || "")}" class="product-action">View details <span>→</span></a>
        </div>
      </article>`).join("");

    filterBar.querySelectorAll(".filter-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.filter === filter);
    });
  }

  draw("All");
  filterBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (btn) draw(btn.dataset.filter);
  });
}

function escapeHtml(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function escapeAttr(s) { return escapeHtml(s); }

function initUI() {
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");
  toggle.addEventListener("click", () => nav.classList.toggle("open"));
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => nav.classList.remove("open")));
  document.getElementById("year").textContent = new Date().getFullYear();

  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const recipients = [state.site?.email || FALLBACK_SITE.email, state.site?.email2 || FALLBACK_SITE.email2].filter(Boolean).join(",");
      const name = data.get("name") || "";
      const subject = data.get("subject") || "Website inquiry";
      const body = `${data.get("message") || ""}\n\n---\nFrom: ${name}\nEmail: ${data.get("email") || ""}`;
      window.location.href = `mailto:${recipients}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
  }

  const header = document.getElementById("header");
  window.addEventListener("scroll", () => {
    header.style.boxShadow = window.scrollY > 10 ? "0 4px 20px rgba(14,59,50,.08)" : "none";
  });
}

async function init() {
  initUI();
  const [site, products] = await Promise.all([
    loadJSON("content/site.json", FALLBACK_SITE),
    loadJSON("content/products.json", FALLBACK_PRODUCTS)
  ]);
  state.site = site;
  state.products = Array.isArray(products)
    ? products
    : Array.isArray(products && products.products)
      ? products.products
      : [];
  applySite(site);
  renderProducts(state.products);
}

document.addEventListener("DOMContentLoaded", init);
// ===== Cross-page hash alignment =====
(function () {
  let done = false;
  let userMoved = false;
  function align() {
    if (done || userMoved) return;
    const hash = window.location.hash;
    if (!hash || hash.length < 2) return;
    let target = null;
    try { target = document.getElementById(decodeURIComponent(hash.slice(1))); } catch (e) {}
    if (!target) return;
    const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 92);
    const prev = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = "auto";
    window.scrollTo(0, top);
    document.documentElement.style.scrollBehavior = prev;
  }
  ["wheel", "touchstart", "keydown"].forEach(function (ev) {
    window.addEventListener(ev, function () { userMoved = true; done = true; }, { once: true, passive: true });
  });
  const grid = document.getElementById("productGrid");
  if (grid && window.MutationObserver) {
    const mo = new window.MutationObserver(function () {
      if (grid.children.length) { align(); mo.disconnect(); }
    });
    mo.observe(grid, { childList: true });
  }
  window.addEventListener("load", function () {
    align();
    setTimeout(function () { align(); done = true; }, 600);
  });
})();

