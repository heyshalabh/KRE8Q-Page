document.documentElement.classList.add("js");
const $ = s => document.querySelector(s);
const el = (tag, text, props = {}) => Object.assign(document.createElement(tag), { textContent: text }, props);
const external = { target: "_blank", rel: "noopener" };

CONFIG.projects.forEach(p => {
  const card = el("article", "", { className: "reveal" });
  card.append(
    el("img", "", { src: p.image, alt: p.title + " preview", loading: "lazy" }),
    el("small", p.category), el("h3", p.title), el("p", p.description),
    p.link ? el("a", "View project", { className: "btn", href: p.link, ...external }) : el("span", "Link coming soon")
  );
  $("#projects").append(card);
});

const contacts = [
  ["Email 📩", CONFIG.email, "mailto:" + CONFIG.email],
  ["WhatsApp ", CONFIG.whatsapp, CONFIG.whatsapp],
  ["Instagram", CONFIG.instagram, CONFIG.instagram],
];
document.querySelectorAll("[data-contacts]").forEach(list => contacts.forEach(([name, value, href]) => {
  const li = el("li", "");
  li.append(value ? el("a", name, { href, ...external }) : el("span", name + ": coming soon"));
  list.append(li);
}));

const form = $("#form"), status = $(".status"), button = form.querySelector("button");
document.querySelectorAll(".services li").forEach(li => form.service.add(new Option(li.textContent)));
form.noValidate = true;
const say = (text, type) => { status.textContent = text; status.className = "status full " + type; };
form.addEventListener("input", e => e.target.removeAttribute("aria-invalid"));
form.addEventListener("submit", async e => {
  e.preventDefault();
  const fields = [...form.querySelectorAll("[required]")];
  fields.forEach(f => f.setAttribute("aria-invalid", !f.value.trim() || !f.checkValidity()));
  const bad = fields.find(f => f.getAttribute("aria-invalid") === "true");
  if (bad) { bad.focus(); return say("Check the highlighted fields. All except business name are required, with at least 10 characters of project details.", "err"); }
  if (CONFIG.formspree.includes("YOUR_FORM_ID")) return say("This form isn’t connected yet, so your enquiry was not sent.", "err");
  button.disabled = true; button.textContent = "Sending…"; say("", "");
  try {
    const res = await fetch(CONFIG.formspree, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
    if (!res.ok) throw new Error();
    form.reset(); say("Enquiry sent. Thank you, we’ll be in touch.", "ok");
  } catch { say("Your enquiry didn’t send. Check your connection and try again.", "err"); }
  button.disabled = false; button.textContent = "Send enquiry";
});

const burger = $(".burger"), menu = $("#menu");
const setMenu = open => { menu.classList.toggle("open", open); burger.setAttribute("aria-expanded", open); burger.textContent = open ? "Close" : "Menu"; document.body.classList.toggle("locked", open); };
matchMedia("(min-width:901px)").addEventListener("change", () => setMenu(false));
burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
addEventListener("scroll", () => $(".nav").classList.toggle("stuck", scrollY > 20), { passive: true });

const seen = new IntersectionObserver(list => list.forEach(x => { if (x.isIntersecting) { x.target.classList.add("in"); seen.unobserve(x.target); } }), { threshold: .1 });
document.querySelectorAll(".reveal").forEach(x => seen.observe(x));
