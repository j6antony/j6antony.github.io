(() => {
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const list = window.PROJECTS;
  const slug = new URLSearchParams(location.search).get("p");
  const i = Math.max(0, list.findIndex((p) => p.slug === slug));
  const p = list[i];
  const prev = list[(i - 1 + list.length) % list.length], next = list[(i + 1) % list.length];
  document.title = `${p.name} · Johan Antony`;

  const ul = (items) => `<ul class="bullets">${items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;

  document.getElementById("detail").innerHTML = `
    <a class="back" href="index.html#projects">← All projects</a>
    <header class="d-head">
      <div class="d-tags"><span class="tag ${p.status.kind}">${esc(p.status.label)}</span><span class="period">${esc(p.period)}</span></div>
      <h1>${esc(p.title)}</h1>
      <p class="lede">${esc(p.pitch)}</p>
    </header>

    <div class="player">
      <video src="media/${p.slug}.webm" poster="media/${p.slug}.jpg" controls autoplay muted loop playsinline
        aria-label="Demo walkthrough of ${esc(p.name)}"></video>
    </div>

    <div class="d-grid">
      <div class="d-main">
        <section><h2>The problem</h2><p>${esc(p.problem)}</p></section>
        <section><h2>What I built</h2>${ul(p.points)}</section>
        <section><h2>Results</h2>${ul(p.results)}</section>
        ${p.next ? `<section><h2>What's next</h2><p>${esc(p.next)}</p></section>` : ""}
      </div>
      <aside class="d-side">
        <div class="d-box">
          <h3>At a glance</h3>
          <div class="kv">${p.metrics.map((m) => `<div><b>${esc(m.v)}</b><span>${esc(m.k)}</span></div>`).join("")}</div>
        </div>
        <div class="d-box">
          <dl class="facts">
            <div><dt>Role</dt><dd>${esc(p.role)}</dd></div>
            <div><dt>Timeline</dt><dd>${esc(p.period)}</dd></div>
          </dl>
        </div>
        <div class="d-box">
          <h3>Stack</h3>
          <div class="stack">${p.stack.map((s) => `<span>${esc(s)}</span>`).join("")}</div>
        </div>
        ${p.links.length ? `<div class="d-box"><h3>Links</h3><div class="cta-row">${p.links.map((l) => `<a class="btn btn-ghost btn-sm" href="${l.href}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("")}</div></div>` : ""}
      </aside>
    </div>

    <nav class="next-nav" aria-label="More projects">
      <a href="project.html?p=${prev.slug}"><span>← Previous</span><b>${esc(prev.name)}</b></a>
      <a href="project.html?p=${next.slug}"><span>Next →</span><b>${esc(next.name)}</b></a>
    </nav>`;

  const nav = document.querySelector(".nav");
  addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 8), { passive: true });
})();
