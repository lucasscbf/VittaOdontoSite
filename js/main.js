/* ==========================================================
   Vitta Odonto — interações da landing page (JS puro, sem libs)
   ========================================================== */

/* Número único de WhatsApp do site (DDI + DDD + número, só dígitos): (86) 99861-5161 */
const WHATSAPP_NUMBER = "5586998615161";

const waLink = (text) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

/* Header: fundo ao rolar */
const header = document.getElementById("header");
const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

/* Menu mobile */
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");
const scrim = document.getElementById("scrim");
const behind = document.querySelectorAll("main, .footer, .wa-float");
const setMenu = (open) => {
  nav.classList.toggle("is-open", open);
  burger.setAttribute("aria-expanded", String(open));
  burger.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  scrim.hidden = !open;
  document.body.classList.toggle("menu-open", open);
  behind.forEach((el) => (el.inert = open));
};
const isOpen = () => nav.classList.contains("is-open");
burger.addEventListener("click", () => setMenu(!isOpen()));
scrim.addEventListener("click", () => setMenu(false));
nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && isOpen()) {
    setMenu(false);
    burger.focus();
  }
});
window.matchMedia("(min-width: 1021px)").addEventListener("change", (e) => e.matches && setMenu(false));

/* Formulário -> mensagem no WhatsApp */
const form = document.getElementById("form");
const formError = document.getElementById("formError");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const nome = (data.get("nome") || "").toString().trim();
  const nameInput = form.elements.nome;

  if (!nome) {
    formError.hidden = false;
    nameInput.classList.add("is-invalid");
    nameInput.setAttribute("aria-invalid", "true");
    nameInput.focus();
    return;
  }
  formError.hidden = true;
  nameInput.classList.remove("is-invalid");
  nameInput.removeAttribute("aria-invalid");

  const msg =
    `Olá! Meu nome é ${nome}. Gostaria de agendar ${data.get("tratamento")}. ` +
    `Melhor período: ${data.get("periodo")}.`;
  window.open(waLink(msg), "_blank", "noopener");
});
form.elements.nome.addEventListener("input", (e) => {
  if (e.target.value.trim()) {
    e.target.classList.remove("is-invalid");
    e.target.removeAttribute("aria-invalid");
    formError.hidden = true;
  }
});

/* Animação de entrada ao rolar */
const items = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add("is-visible");
        io.unobserve(en.target);
      }
    }),
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  items.forEach((el) => io.observe(el));
} else {
  items.forEach((el) => el.classList.add("is-visible"));
}

/* Ano no rodapé */
document.getElementById("year").textContent = new Date().getFullYear();
