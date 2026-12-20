(() => {
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Project overview cards → each links to its own detail page
  document.getElementById("project-list").innerHTML = window.PROJECTS.map((p, i) => `
    <a class="pcard reveal${i === 0 ? " wide" : ""}" href="project.html?p=${p.slug}">
      <div class="thumb">
        <img src="media/${p.slug}.jpg" alt="" loading="lazy" />
        <video data-src="media/${p.slug}.webm" muted loop playsinline preload="none" aria-hidden="true"></video>
      </div>
      <div class="pbody">
        <div class="pmeta"><span class="tag ${p.status.kind}">${p.status.kind === "wip" ? "In progress" : "Shipped"}</span><span class="period">${esc(p.period)}</span></div>
        <h3>${esc(p.name)}</h3>
        <p>${esc(p.summary)}</p>
        <div class="stack">${p.stack.slice(0, 4).map((s) => `<span>${esc(s)}</span>`).join("")}</div>
        <span class="more-link">View project <span aria-hidden="true">→</span></span>
      </div>
    </a>`).join("");

  // Hover preview: load the demo video on first hover, play while hovered
  if (!reduce) {
    document.querySelectorAll(".pcard").forEach((card) => {
      const v = card.querySelector("video");
      card.addEventListener("mouseenter", () => {
        if (!v.src) { v.src = v.dataset.src; v.addEventListener("playing", () => v.classList.add("ready"), { once: true }); }
        v.play().catch(() => {});
      });
      card.addEventListener("mouseleave", () => v.pause());
    });
  }

  document.getElementById("more-list").innerHTML = window.MORE.map((m) => `
    <a class="reveal" href="${m.href}" target="_blank" rel="noopener">
      <h4>${esc(m.title)} <span class="muted">↗</span></h4>
      <p>${esc(m.text)}</p>
      <div class="stack">${m.stack.map((s) => `<span>${esc(s)}</span>`).join("")}</div>
    </a>`).join("");

  document.getElementById("skill-list").innerHTML = window.SKILLS.map((g) => `
    <div class="skill-group reveal">
      <h3>${esc(g.group)}</h3>
      <div class="chips">${g.items.map((i) => `<span>${esc(i)}</span>`).join("")}</div>
    </div>`).join("");

  // Reveal on scroll
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  const nav = document.querySelector(".nav");
  addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 8), { passive: true });
})();
