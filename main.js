document.getElementById("year").textContent = new Date().getFullYear();

const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- Muñeco pixelado (estilo Claude Code) ----------
const SPRITE = `
  <svg class="bot" viewBox="0 0 16 11" shape-rendering="crispEdges">
    <rect class="body" x="1" y="0" width="14" height="7"/>
    <rect class="body" x="0" y="2" width="1" height="3"/>
    <rect class="body" x="15" y="2" width="1" height="3"/>
    <g class="eyes"><rect x="4" y="2" width="1" height="2"/><rect x="11" y="2" width="1" height="2"/></g>
    <g class="legs-a"><rect class="body" x="2" y="7" width="1" height="3"/><rect class="body" x="10" y="7" width="1" height="3"/></g>
    <g class="legs-b"><rect class="body" x="5" y="7" width="1" height="3"/><rect class="body" x="13" y="7" width="1" height="3"/></g>
  </svg>`;

document.querySelectorAll(".perch, .logo-bot, .avatar-bot").forEach((el) => (el.innerHTML = SPRITE));

// Varios muñecos caminando por la parte baja de la pantalla, cada uno a su ritmo
const layer = document.querySelector(".critters");
[
  { size: 46, speed: 42, delay: -4 },
  { size: 34, speed: 58, delay: -30 },
  { size: 40, speed: 75, delay: -60 },
].forEach(({ size, speed, delay }) => {
  const c = document.createElement("div");
  c.className = "critter";
  c.style.cssText = `--size:${size}px;--speed:${speed}s;--delay:${delay}s`;
  c.innerHTML = `<div class="critter-face">${SPRITE}</div>`;
  layer.appendChild(c);
});

// Clic en un muñeco: salta
document.addEventListener("click", (e) => {
  const bot = e.target.closest(".critter, .perch, .avatar-bot")?.querySelector(".bot");
  if (!bot || reduceMotion) return;
  bot.classList.remove("jump");
  void bot.offsetWidth; // reinicia la animación
  bot.classList.add("jump");
});

// ---------- Aparición suave de secciones ----------
const revealIO = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add("visible"); revealIO.unobserve(e.target); }
}), { threshold: 0.08 });
document.querySelectorAll(".reveal, .project").forEach((el) => revealIO.observe(el));

// ---------- Encabezado: resaltado que se desliza a la sección visible ----------
const links = [...document.querySelectorAll(".nav nav a")];
const pill = document.querySelector(".nav-pill");
const movePill = (a) => {
  if (!a) return;
  pill.style.width = a.offsetWidth + "px";
  pill.style.transform = `translateX(${a.offsetLeft}px)`;
  pill.style.opacity = 1;
};
const sections = [...document.querySelectorAll("main section[id]")];
const bar = document.querySelector(".progress");
let current = null;
const pageLink = links.find((l) => l.getAttribute("aria-current") === "page");
const onScroll = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  let a = pageLink; // en Proyectos / Sobre mí se marca la página
  if (!a) {
    // en Inicio: la última sección cuyo inicio ya pasó el 40% de la pantalla (al final de la página, la última)
    const atEnd = scrollY >= max - 2;
    const spied = sections.filter((s) => links.some((l) => l.getAttribute("href") === "#" + s.id));
    const sec = atEnd ? spied.at(-1) : spied.filter((s) => s.getBoundingClientRect().top <= innerHeight * 0.4).at(-1) || spied[0];
    a = links.find((l) => l.getAttribute("href") === "#" + sec.id);
  }
  if (a !== current) {
    links.forEach((l) => l.classList.toggle("active", l === a));
    current = a;
    movePill(a);
  }
  // barra de progreso de lectura
  bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
};
addEventListener("scroll", onScroll, { passive: true });
addEventListener("resize", () => movePill(current));
document.fonts?.ready.then(() => movePill(current));
onScroll();

// ---------- Texto que se escribe solo en el inicio ----------
const typed = document.querySelector(".typed");
if (typed && !reduceMotion) {
  const words = JSON.parse(typed.dataset.words);
  let w = 0, c = words[0].length, deleting = true;
  const tick = () => {
    const word = words[w];
    c += deleting ? -1 : 1;
    typed.textContent = word.slice(0, c);
    let delay = deleting ? 45 : 90;
    if (!deleting && c === word.length) { deleting = true; delay = 1800; }
    else if (deleting && c === 0) { deleting = false; w = (w + 1) % words.length; delay = 300; }
    setTimeout(tick, delay);
  };
  setTimeout(tick, 2000);
}

// ---------- Contacto: correo y WhatsApp ofuscados ----------
// No están en texto plano en el código: se guardan codificados (XOR + Base64) y se arman solo al hacer clic.
// Ojo: esto frena a los robots que recolectan correos/números; no es cifrado real (en una web estática no existe).
const CONTACT_KEY = "sz-portafolio-2026";
const CONTACT = { email: "GB9bGQEBFQ8SBg0OAAMDAhxBHAhGMAgfFQgKQQ8GAg==", whatsapp: "Rk0eQl1KQFBRX1VZ" };
const reveal = (b64) => [...atob(b64)].map((c, i) => String.fromCharCode(c.charCodeAt(0) ^ CONTACT_KEY.charCodeAt(i % CONTACT_KEY.length))).join("");

document.addEventListener("click", (e) => {
  const link = e.target.closest("[data-contact]");
  if (link) {
    e.preventDefault();
    const value = reveal(CONTACT[link.dataset.contact]);
    if (link.dataset.contact === "whatsapp") {
      const msg = encodeURIComponent("¡Hola Santiago! Vi tu portafolio y me gustaría hablar contigo.");
      window.open(`https://wa.me/${value}?text=${msg}`, "_blank", "noopener");
    } else {
      showEmail(value);
    }
    return;
  }
  const copy = e.target.closest("[data-copy]");
  if (copy) {
    const original = copy.textContent;
    navigator.clipboard?.writeText(reveal(CONTACT[copy.dataset.copy])).then(
      () => { copy.textContent = "¡Copiado!"; },
      () => { copy.textContent = "No se pudo copiar"; }
    ).finally(() => setTimeout(() => (copy.textContent = original), 1800));
  }
});

// Aviso con el correo para copiarlo (se crea al primer clic; el correo solo existe en pantalla mientras está abierto)
const copyText = (text, onDone) => {
  const ok = () => onDone(true), fail = () => onDone(false);
  if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).then(ok, fail);
  else fail();
};
function showEmail(email) {
  let d = document.querySelector(".mail-dialog");
  if (!d) {
    d = document.createElement("dialog");
    d.className = "mail-dialog";
    d.setAttribute("aria-labelledby", "md-title");
    d.innerHTML = `
      <button type="button" class="md-x" aria-label="Cerrar">×</button>
      <p class="md-kicker">Correo</p>
      <h2 id="md-title">¡Escríbeme!</h2>
      <p class="md-sub">Copia mi correo y envíame un mensaje cuando quieras.</p>
      <div class="md-box"><span class="md-email"></span><button type="button" class="md-copy" autofocus>Copiar</button></div>
      <a class="md-open" href="#">Abrir en mi app de correo</a>`;
    document.body.appendChild(d);
    d.querySelector(".md-x").addEventListener("click", () => d.close());
    d.addEventListener("click", (e) => { if (e.target === d) d.close(); }); // clic fuera del aviso
    d.addEventListener("close", () => { d.querySelector(".md-email").textContent = ""; });
    d.querySelector(".md-copy").addEventListener("click", (e) => {
      const btn = e.currentTarget, email = d.querySelector(".md-email");
      copyText(email.textContent, (done) => {
        if (!done) getSelection().selectAllChildren(email); // si el navegador no deja copiar, queda seleccionado
        btn.textContent = done ? "¡Copiado!" : "Selecciónalo";
        btn.classList.toggle("ok", done);
        setTimeout(() => { btn.textContent = "Copiar"; btn.classList.remove("ok"); }, 1800);
      });
    });
  }
  d.querySelector(".md-email").textContent = email;
  d.querySelector(".md-open").href = `mailto:${email}`;
  d.showModal();
}
