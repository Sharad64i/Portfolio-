import "./style.css";
import { ENTRIES, IMG, RESUME_URL, SKILLS, type Entry } from "./data";

type Dir = 1 | -1;
interface DownloadsAPI { save(o: { filename: string; data: Blob }): Promise<unknown>; }
declare global { interface Window { claude?: { use?: (name: string) => Promise<unknown> } } }

const ORDER = ["home", "about", "concept", "work", "experience", "skills", "education", "contact"] as const;
const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector(sel) as T;
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => [...root.querySelectorAll<T>(sel)];
const pv = $("#proj");
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- skills notes ---------- */
$(".notes").innerHTML = SKILLS.map(([name, items, tilt], i) => {
  const list = items.split(items.includes("|") ? "|" : " ");
  return `<div class="note pop" style="--r:${tilt}deg;--d:${i * 0.07}s"><h3>${name}</h3>${list.map((x) => `<span>${x}</span>`).join("")}</div>`;
}).join("");

/* ---------- seamless conveyor belts ---------- */
$$(".belt").forEach((b) => { b.textContent = (b.textContent ?? "").repeat(4); });

/* ---------- project / experience detail ---------- */
function fill(id: string): void {
  const p: Entry = ENTRIES[id];
  const exp = p.k === "exp";
  $<HTMLImageElement>(".cimg", pv).src = IMG[p.c];
  const frame = $(".frame", pv);
  frame.style.display = p.ph ? "" : "none";
  if (p.ph) $<HTMLImageElement>("img", frame).src = IMG[p.ph];
  $(".kind", pv).textContent = exp ? (id === "bb" ? "INTERNSHIP" : "AI CODING REVIEW") : "PROJECT";
  $(".role", pv).textContent = p.r ?? "";
  $("[data-back]", pv).textContent = exp ? "← All experience" : "← All projects";
  $(".pinfo h2", pv).textContent = p.t;
  $(".desc", pv).textContent = p.d;
  $(".sub", pv).textContent = p.s;
  $(".pills", pv).innerHTML = p.p.map((x) => `<span class="pill">${x}</span>`).join("");
  $(".details h2", pv).textContent = p.dt;
  $(".details p", pv).textContent = p.ds;
  $(".mods", pv).innerHTML = p.m.map(([t, d, imp], i) =>
    `<div class="pop" style="--d:${i * 0.06}s"><b>0${i + 1}</b><h4>${t}</h4><p>${d}</p>${imp ? `<em>Impact: ${imp}</em>` : ""}</div>`).join("");
  pv.scrollTop = 0;
}

/* ---------- router with sideways slide transitions ---------- */
let current: HTMLElement | null = null;
let pendingDir: Dir | null = null;
const viewFor = (h: string) => (ENTRIES[h] ? "proj" : (ORDER as readonly string[]).includes(h) ? h : "home");
const rank = (h: string) => { const e = ENTRIES[h]; return e ? ORDER.indexOf(e.k === "exp" ? "experience" : "work") + 0.5 : ORDER.indexOf(viewFor(h) as typeof ORDER[number]); };
let lastHash = location.hash.slice(1) || "home";

function replay(v: HTMLElement): void { v.classList.remove("on"); void v.offsetWidth; v.classList.add("on"); }

function show(): void {
  const h = location.hash.slice(1) || "home";
  const dir: Dir = pendingDir ?? (rank(h) >= rank(lastHash) ? 1 : -1);
  pendingDir = null; lastHash = h;
  if (ENTRIES[h]) fill(h);
  const next = document.getElementById(viewFor(h))!;
  const prev = current;
  $$(".view").forEach((v) => { if (v !== next && v !== prev) v.classList.remove("on", "leave", "from-r", "from-l", "to-l", "to-r"); });
  if (prev && prev !== next && !reduced) {
    prev.classList.remove("on", "from-r", "from-l");
    prev.classList.add("leave", dir === 1 ? "to-l" : "to-r");
    setTimeout(() => prev.classList.remove("leave", "to-l", "to-r"), 650);
  } else if (prev && prev !== next) prev.classList.remove("on");
  next.classList.remove("leave", "to-l", "to-r", "from-r", "from-l");
  if (prev && prev !== next && !reduced) next.classList.add(dir === 1 ? "from-r" : "from-l");
  replay(next);
  current = next;
  const navKey = ENTRIES[h] ? (ENTRIES[h].k === "exp" ? "experience" : "work") : next.id;
  $$("nav a").forEach((a) => a.toggleAttribute("aria-current", a.getAttribute("href") === "#" + navKey));
}

function step(d: Dir): void {
  const h = location.hash.slice(1) || "home";
  pendingDir = d;
  const e = ENTRIES[h];
  if (e) {
    const keys = Object.keys(ENTRIES).filter((k) => ENTRIES[k].k === e.k);
    location.hash = keys[(keys.indexOf(h) + d + keys.length) % keys.length];
    return;
  }
  const i = Math.max(0, ORDER.indexOf(viewFor(h) as typeof ORDER[number]));
  const j = Math.max(0, Math.min(ORDER.length - 1, i + d));
  if (j === i) { pendingDir = null; return; }
  location.hash = ORDER[j];
}

addEventListener("hashchange", show);
show();

/* ---------- scroll down = next (slides in from the right), up = back ---------- */
let locked = false;
const lock = () => { locked = true; setTimeout(() => (locked = false), 900); };
const atEdge = (v: HTMLElement, d: Dir) =>
  v.scrollHeight <= v.clientHeight + 2 || (d === 1 ? v.scrollTop + v.clientHeight >= v.scrollHeight - 2 : v.scrollTop <= 0);

addEventListener("wheel", (e) => {
  if (locked || !current || Math.abs(e.deltaY) < 25 || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
  const d: Dir = e.deltaY > 0 ? 1 : -1;
  if (current.id === "proj") return; // detail pages scroll normally
  if (!atEdge(current, d)) return;
  lock(); step(d);
}, { passive: true });

let touchY = 0;
addEventListener("touchstart", (e) => { touchY = e.touches[0].clientY; }, { passive: true });
addEventListener("touchend", (e) => {
  const dy = touchY - e.changedTouches[0].clientY;
  if (locked || !current || current.id === "proj" || Math.abs(dy) < 70) return;
  const d: Dir = dy > 0 ? 1 : -1;
  if (!atEdge(current, d)) return;
  lock(); step(d);
}, { passive: true });

addEventListener("keydown", (e) => {
  if ((e.target as HTMLElement).closest("input,textarea")) return;
  if (e.key === "ArrowRight") step(1);
  if (e.key === "ArrowLeft") step(-1);
});
$("#prev").onclick = () => step(-1);
$("#next").onclick = () => step(1);

/* ---------- clicks ---------- */
$$("[data-go]").forEach((b) => (b.onclick = () => { pendingDir = 1; location.hash = b.dataset.go!; }));
$("[data-back]", pv).onclick = () => {
  pendingDir = -1;
  location.hash = ENTRIES[location.hash.slice(1)]?.k === "exp" ? "experience" : "work";
};
$(".cue", pv).onclick = () => $(".details", pv).scrollIntoView({ behavior: "smooth" });

/* ---------- resume download ---------- */
const toast = (t: string) => {
  const el = $(".toast"); el.textContent = t; el.style.display = "block";
  setTimeout(() => (el.style.display = "none"), 3000);
};
async function resumeBlob(): Promise<Blob> {
  if (RESUME_URL.startsWith("data:")) {
    const bin = Uint8Array.from(atob(RESUME_URL.split(",")[1]), (c) => c.charCodeAt(0));
    return new Blob([bin], { type: "application/pdf" });
  }
  return (await fetch(RESUME_URL)).blob();
}
$$(".dl").forEach((b) => (b.onclick = async () => {
  try {
    const api = (await window.claude?.use?.("downloads")) as DownloadsAPI | null | undefined;
    if (api) { await api.save({ filename: "Sharad_Krishna_Singh_Resume.pdf", data: await resumeBlob() }); return; }
    const a = document.createElement("a");
    a.href = RESUME_URL; a.download = "Sharad_Krishna_Singh_Resume.pdf";
    document.body.appendChild(a); a.click(); a.remove();
  } catch (err) {
    if ((err as { code?: string })?.code !== "declined") toast("Couldn’t save the resume. Try again.");
  }
}));
