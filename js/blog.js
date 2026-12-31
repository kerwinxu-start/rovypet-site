/* ============================================================
   RovyPet — Blog renderer (no build step, zero dependencies)
   Reads /content/blog/posts.json — the same file edited in Sveltia CMS.
   ============================================================ */

const BLOG_DATA_URL = "/content/blog/posts.json";

function escHtml(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function safeUrl(u) {
  const v = String(u).trim();
  if (/^(\/|https:\/\/|mailto:)/.test(v)) return escHtml(v);
  return "#";
}

function inlineMd(text) {
  let t = escHtml(text);
  t = t.replace(/`([^`]+)`/g, "<code>$1</code>");
  t = t.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, label, url) =>
    `<a href="${safeUrl(url)}">${label}</a>`);
  t = t.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  t = t.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  return t;
}

function mdToHtml(md) {
  const lines = String(md || "").replace(/\r\n/g, "\n").split("\n");
  const out = [];
  let i = 0;

  const isTableRow = (l) => /^\s*\|/.test(l) && /\|\s*$/.test(l);
  const isDivider = (l) => /^\s*\|[\s:|-]+\|\s*$/.test(l) && l.includes("-");
  const cells = (l) => l.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim());

  while (i < lines.length) {
    const line = lines[i];

    if (!line.trim()) { i++; continue; }

    /* Table */
    if (isTableRow(line) && i + 1 < lines.length && isDivider(lines[i + 1])) {
      const head = cells(line);
      i += 2;
      const rows = [];
      while (i < lines.length && isTableRow(lines[i])) {
        rows.push(cells(lines[i]));
        i++;
      }
      out.push("<table><thead><tr>" + head.map((c) => `<th>${inlineMd(c)}</th>`).join("") + "</tr></thead><tbody>");
      rows.forEach((r) => out.push("<tr>" + head.map((_, k) => `<td>${inlineMd(r[k] || "")}</td>`).join("") + "</tr>"));
      out.push("</tbody></table>");
      continue;
    }

    /* Heading */
    const h = line.match(/^(#{1,4})\s+(.*)$/);
    if (h) {
      const level = h[1].length;
      out.push(`<h${level}>${inlineMd(h[2])}</h${level}>`);
      i++;
      continue;
    }

    /* Horizontal rule */
    if (/^\s*(-{3,}|\*{3,})\s*$/.test(line)) { out.push("<hr>"); i++; continue; }

    /* Blockquote */
    if (/^\s*>/.test(line)) {
      const buf = [];
      while (i < lines.length && /^\s*>/.test(lines[i])) {
        buf.push(lines[i].replace(/^\s*>\s?/, ""));
        i++;
      }
      out.push(`<blockquote>${inlineMd(buf.join(" "))}</blockquote>`);
      continue;
    }

    /* Lists */
    if (/^\s*(?:[-*]|\d+\.)\s+/.test(line)) {
      const ordered = /^\s*\d+\.\s+/.test(line);
      const tag = ordered ? "ol" : "ul";
      out.push(`<${tag}>`);
      while (i < lines.length && /^\s*(?:[-*]|\d+\.)\s+/.test(lines[i])) {
        const item = lines[i].replace(/^\s*(?:[-*]|\d+\.)\s+/, "");
        out.push(`<li>${inlineMd(item)}</li>`);
        i++;
      }
      out.push(`</${tag}>`);
      continue;
    }

    /* Paragraph */
    const buf = [line.trim()];
    i++;
    while (i < lines.length && lines[i].trim()
      && !/^(#{1,4})\s+/.test(lines[i])
      && !isTableRow(lines[i])
      && !/^\s*(?:[-*]|\d+\.)\s+/.test(lines[i])
      && !/^\s*>/.test(lines[i])
      && !/^\s*(-{3,}|\*{3,})\s*$/.test(lines[i])) {
      buf.push(lines[i].trim());
      i++;
    }
    out.push(`<p>${inlineMd(buf.join(" "))}</p>`);
  }
  return out.join("\n");
}

function formatDate(d) {
  if (!d) return "";
  const s = String(d).slice(0, 10);
  const parts = s.split("-");
  if (parts.length !== 3) return s;
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const m = months[parseInt(parts[1], 10) - 1] || parts[1];
  return `${m} ${parseInt(parts[2], 10)}, ${parts[0]}`;
}

function readTime(body) {
  const words = String(body || "").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200)) + " min read";
}

async function loadPosts() {
  try {
    const res = await fetch(BLOG_DATA_URL, { cache: "no-store" });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    return Array.isArray(data) ? data : (Array.isArray(data?.posts) ? data.posts : []);
  } catch (e) {
    return [];
  }
}

function renderBlogList(posts) {
  const grid = document.getElementById("blogGrid");
  if (!grid) return;
  if (!posts.length) {
    grid.innerHTML = '<div class="blog-empty">Articles are being prepared. Please check back soon.</div>';
    return;
  }
  grid.innerHTML = posts.map((p) => {
    const url = `/blog/${encodeURIComponent(p.slug)}`;
    const img = p.image || "/assets/images/hero-main.jpg";
    return `<article class="blog-card">
      <a class="blog-card-img" href="${url}"><img src="${escHtml(img)}" alt="${escHtml(p.title)}" loading="lazy"></a>
      <div class="blog-card-body">
        <div class="blog-meta"><span class="blog-tag">${escHtml(p.category || "Guide")}</span><span>${escHtml(formatDate(p.date))}</span><span>·</span><span>${escHtml(readTime(p.body))}</span></div>
        <h2><a href="${url}">${escHtml(p.title)}</a></h2>
        <p>${escHtml(p.description || "")}</p>
        <a class="blog-read" href="${url}">Read article →</a>
      </div>
    </article>`;
  }).join("");
}

function syncArticleSeo(post) {
  const origin = "https://rovypet.com";
  const url = `${origin}/blog/${encodeURIComponent(post.slug)}`;
  document.title = `${post.title} | Rovy Pet Products`;
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute("content", post.description || "");
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute("content", post.title);
  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute("content", post.description || "");
  const ogUrl = document.querySelector('meta[property="og:url"]');
  if (ogUrl) ogUrl.setAttribute("content", url);
  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) canonical.setAttribute("href", url);

  const ld = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "description": post.description || "",
    "image": (post.image || "/assets/images/hero-main.jpg").startsWith("http")
      ? post.image : origin + (post.image || "/assets/images/hero-main.jpg"),
    "datePublished": String(post.date || "").slice(0, 10),
    "dateModified": String(post.date || "").slice(0, 10),
    "mainEntityOfPage": url,
    "author": { "@type": "Organization", "name": "Rovy Pet Products" },
    "publisher": { "@type": "Organization", "name": "Rovy Pet Products" }
  };
  const script = document.getElementById("articleJsonLd");
  if (script) script.textContent = JSON.stringify(ld, null, 2);
}

function renderArticle(posts) {
  const parts = location.pathname.split("/").filter(Boolean);
  const slug = decodeURIComponent(parts[parts.length - 1] || "");
  const post = posts.find((p) => p.slug === slug);
  const body = document.getElementById("articleBody");
  if (!body) return;
  if (!post) {
    body.innerHTML = '<div class="blog-empty">This article could not be found. <a href="/blog">Back to all articles</a>.</div>';
    return;
  }
  syncArticleSeo(post);
  const head = document.getElementById("articleHead");
  if (head) {
    head.innerHTML = `<div class="blog-meta"><span class="blog-tag">${escHtml(post.category || "Guide")}</span><span>${escHtml(formatDate(post.date))}</span><span>·</span><span>${escHtml(readTime(post.body))}</span></div>
      <h1>${escHtml(post.title)}</h1><p>${escHtml(post.description || "")}</p>`;
  }
  const cover = document.getElementById("articleCover");
  if (cover && post.image) {
    cover.innerHTML = `<img src="${escHtml(post.image)}" alt="${escHtml(post.title)}">`;
  } else if (cover) {
    cover.remove();
  }
  body.innerHTML = mdToHtml(post.body);
}

function initBlogUI() {
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => nav.classList.toggle("open"));
    nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => nav.classList.remove("open")));
  }
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
  const header = document.getElementById("header");
  if (header) window.addEventListener("scroll", () => {
    header.style.boxShadow = window.scrollY > 10 ? "0 4px 20px rgba(14,59,50,.08)" : "none";
  });
}

document.addEventListener("DOMContentLoaded", async () => {
  initBlogUI();
  const posts = await loadPosts();
  if (document.getElementById("blogGrid")) renderBlogList(posts);
  if (document.getElementById("articleBody")) renderArticle(posts);
});
