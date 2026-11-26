// Para agregar un proyecto: copia un bloque { ... }, pégalo al final y cambia los datos.
// "image" es opcional: pon la captura en la carpeta img/ y escribe "img/nombre.png".
const PROJECTS = [
  {
    title: "MoneyApp — App de finanzas",
    image: "",
    problem: "App móvil para registrar ingresos y gastos y ver en qué se va el dinero.",
    tech: ["React Native", "Expo", "Expo Router", "Supabase"],
    learned: "[ESCRIBE AQUÍ: lo más difícil o lo que aprendiste, p. ej. autenticación con Supabase]",
    demo: "",
    code: "https://github.com/ZapataSantiago/MoneyApp",
  },
  {
    title: "Planner personal",
    image: "",
    problem: "App de escritorio local para organizar tareas, calendario, kanban, hábitos, estudio y finanzas.",
    tech: ["Electron", "React", "FullCalendar", "ExcelJS"],
    learned: "[ESCRIBE AQUÍ: lo más difícil o lo que aprendiste]",
    demo: "",
    code: "https://github.com/ZapataSantiago/PLANNER-",
  },
];

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

document.getElementById("project-list").innerHTML = PROJECTS.map((p) => `
  <article class="card">
    ${p.image ? `<img src="${esc(p.image)}" alt="Captura de ${esc(p.title)}" loading="lazy">` : ""}
    <div class="card-body">
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.problem)}</p>
      <ul class="tags">${p.tech.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
      <p class="learned"><strong>Reto / aprendizaje:</strong> ${esc(p.learned)}</p>
      <div class="links">
        ${p.demo ? `<a href="${esc(p.demo)}" target="_blank" rel="noopener">Ver demo</a>` : ""}
        ${p.code ? `<a href="${esc(p.code)}" target="_blank" rel="noopener">Ver código</a>` : ""}
      </div>
    </div>
  </article>`).join("");
