/* ============================================================
   RovyPet — product detail page renderer
   Reads data-slug from <body> and loads ../content/product-details/<slug>.json
   plus ../content/site.json for contact info.
   ============================================================ */

const slug = document.body.getAttribute("data-slug");

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

async function loadJSON(path) {
  try {
    const res = await fetch(path, { cache: "no-store" });
    if (!res.ok) throw new Error("HTTP " + res.status);
    return await res.json();
  } catch (e) {
    return null;
  }
}

function renderDetail(d) {
  if (!d) return;
  if (d.intro) {
    const el = document.getElementById("detailIntro");
    if (el) el.textContent = d.intro;
  }
  if (d.quickFacts) {
    const el = document.getElementById("detailQuick");
    if (el) el.innerHTML = d.quickFacts.map((f) => `<div><span>${esc(f.label)}</span><strong>${esc(f.value)}</strong></div>`).join("");
  }
  if (d.specs) {
    const el = document.querySelector("#specTable tbody") || document.getElementById("specTable");
    if (el) el.innerHTML = d.specs.map((s) => `<tr><th>${esc(s.label)}</th><td>${esc(s.value)}</td></tr>`).join("");
  }
  if (d.customOptions) {
    const el = document.getElementById("customOptions");
    if (el) el.innerHTML = d.customOptions.map((o) => `<li><span>✓</span>${esc(o)}</li>`).join("");
  }
  if (d.faq) {
    const el = document.getElementById("faqList");
    if (el) el.innerHTML = d.faq.map((f) => `<div class="faq-item"><h3>${esc(f.q)}</h3><p>${esc(f.a)}</p></div>`).join("");
  }
  if (d.related) {
    const el = document.getElementById("relatedGrid");
    if (el) el.innerHTML = d.related.map((r) => `
      <article class="product-card">
        <div class="product-img"><img src="../${esc(r.image)}" alt="${esc(r.name)}" loading="lazy"></div>
        <div class="product-body">
          <div class="product-cat">${esc(r.category)}</div>
          <h3 class="product-name">${esc(r.name)}</h3>
          <p class="product-desc">${esc(r.shortDesc)}</p>
          <a href="/products/${esc(r.slug)}" class="product-action">View details <span>→</span></a>
        </div>
      </article>`).join("");
  }
}

function applySite(site) {
  if (!site) return;
  document.querySelectorAll("[data-site]").forEach((el) => {
    const key = el.getAttribute("data-site");
    if (site[key]) el.textContent = site[key];
  });
  const emails = [site.email, site.email2].filter(Boolean);
  const allRecipients = emails.join(",");
  const wrap = document.getElementById("contactMethods");
  if (wrap && emails.length) {
    wrap.innerHTML = emails.map((email) => {
      const name = email.split("@")[0].replace(/^./, (c) => c.toUpperCase());
      return `<a class="contact-method" href="mailto:${esc(email)}">`
        + `<span class="method-icon">@</span>`
        + `<span><small>Direct Contact — ${esc(name)}</small><strong>${esc(email)}</strong></span></a>`;
    }).join("");
  }
  ["contactLink", "contactFloat"].forEach((id) => {
    const el = document.getElementById(id);
    if (el && allRecipients) el.href = "mailto:" + allRecipients;
  });
  const footerMails = document.getElementById("footerMails");
  if (footerMails && emails.length) footerMails.textContent = "Contact: " + emails.join(" · ");
}

function initGallery() {
  const main = document.getElementById("detailMainImg");
  const thumbs = document.querySelectorAll(".detail-gallery img");
  if (!main || !thumbs.length) return;
  thumbs.forEach((img) => {
    img.addEventListener("click", () => {
      main.src = img.src;
      main.alt = img.alt;
      thumbs.forEach((t) => t.classList.remove("active"));
      img.classList.add("active");
    });
  });
}

function initUI() {
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");
  toggle.addEventListener("click", () => nav.classList.toggle("open"));
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => nav.classList.remove("open")));
  document.getElementById("year").textContent = new Date().getFullYear();
  initGallery();
}

async function init() {
  initUI();
  const [detail, site] = await Promise.all([
    loadJSON(`../content/product-details/${slug}.json`),
    loadJSON("../content/site.json")
  ]);
  renderDetail(detail);
  applySite(site);
}

document.addEventListener("DOMContentLoaded", init);
