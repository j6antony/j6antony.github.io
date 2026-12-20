// Tiny animation toolkit for scripted product walkthroughs.
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function type(el, text, cps = 30) {
  el.classList.add("caret");
  for (const ch of text) { el.textContent += ch; await sleep(1000 / cps * (ch === " " ? 0.6 : 1)); }
  el.classList.remove("caret");
}
async function streamWords(el, html, wps = 22) {
  // html may contain <tags>; stream by tokens
  const tokens = html.match(/<(\w+)[^>]*>[^<]*<\/\1>\s*|<[^>]+>|[^\s<]+\s*|\s+/g) || [];
  for (const t of tokens) { el.insertAdjacentHTML("beforeend", t); await sleep(1000 / wps); }
}
const show = (el) => (typeof el === "string" ? $(el) : el).classList.add("on");
async function showAll(sel, gap = 180) { for (const el of $$(sel)) { el.classList.add("on"); await sleep(gap); } }
async function countTo(el, to, ms = 1000, dec = 0, suffix = "") {
  const t0 = performance.now();
  return new Promise((res) => {
    const f = (t) => {
      const k = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - k, 3);
      el.textContent = (to * e).toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suffix;
      k < 1 ? requestAnimationFrame(f) : res();
    };
    requestAnimationFrame(f);
  });
}

// Fake cursor
const cursor = document.createElement("div");
cursor.id = "cursor";
cursor.innerHTML = `<svg viewBox="0 0 24 24" width="22" height="22"><path d="M4 2l16 9-7 1.6L9.6 20z" fill="#fff" stroke="#000" stroke-width="1.2" stroke-linejoin="round"/></svg>`;
document.addEventListener("DOMContentLoaded", () => document.body.append(cursor));
async function moveTo(target, dx = 0, dy = 0) {
  const el = typeof target === "string" ? $(target) : target;
  const r = el.getBoundingClientRect();
  cursor.style.left = r.left + r.width / 2 + dx + "px";
  cursor.style.top = r.top + r.height / 2 + dy + "px";
  await sleep(850);
}
async function click(target) {
  if (target) await moveTo(target);
  const d = document.createElement("div");
  d.className = "ripple";
  d.style.left = cursor.style.left; d.style.top = cursor.style.top;
  document.body.append(d);
  setTimeout(() => d.remove(), 600);
  await sleep(250);
}

async function titleCard(title, sub, ms = 1600) {
  const c = document.createElement("div");
  c.className = "title-card";
  c.innerHTML = `<div><h1>${title}</h1><p>${sub}</p></div>`;
  document.body.append(c);
  await sleep(ms);
  c.classList.add("gone");
  await sleep(600);
  c.remove();
}

// Recorder hook: run(script) then flag completion.
function run(script) {
  window.DEMO_DONE = false;
  const go = async () => {
    await document.fonts.ready;
    await sleep(300);
    await script();
    await sleep(1200);
    window.DEMO_DONE = true;
  };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", go) : go();
}
