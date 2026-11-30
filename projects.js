// Para agregar un proyecto: copia un bloque { ... }, pégalo al final y cambia los datos.
// Vista previa del proyecto:
//   - image: "img/captura.png"  → muestra tu captura real (recomendado)
//   - si no hay imagen, mockup: "planner" muestra una mini app que el visitante puede usar;
//     "phone" | "desktop" dibujan una maqueta decorativa
//   - sin ninguna de las dos, muestra las iniciales del proyecto
const PROJECTS = [
  {
    title: "Planner personal",
    kind: "App de escritorio · Productividad",
    image: "",
    mockup: "planner",
    icon: "img/planner-icon.png",
    problem: "Tareas, calendario, kanban, hábitos, estudio y finanzas en una app de Windows, con Gabo, un asistente que entiende frases en español colombiano. 100 % sin internet.",
    tech: ["Electron", "React 19", "TypeScript", "SQLite", "FullCalendar", "three.js", "ExcelJS"],
    learned: "Que Gabo entendiera «mañana a las 3» o «después del puente» sin IA, calculando los festivos de Colombia y corrigiendo errores de tipeo.",
    // Lo que aprendí por tecnología: [tecnología, frase corta]. Si existe, reemplaza las etiquetas de "tech".
    lessons: [
      ["Electron", "IPC seguro e instalador"],
      ["React + TS", "Interfaz grande por módulos"],
      ["SQLite", "Migraciones y respaldos"],
      ["FullCalendar", "Vistas y arrastrar eventos"],
      ["three.js", "Piezas 3D interactivas"],
      ["Pruebas", "~180 pruebas automáticas"],
    ],
    demo: "",
  },
];

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const initials = (t) => t.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
const icon = (id) => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;

const MOCKUPS = {
  phone: () => `
    <div class="phone">
      <div class="notch"></div>
      <div class="screen">
        <p class="m-label">Saldo total</p>
        <p class="m-balance">$ 2.450.000</p>
        <div class="m-chart">${[40, 65, 50, 80, 55, 90, 70].map((h, i) => `<span style="--h:${h}%;--d:${i * 80}ms"></span>`).join("")}</div>
        <ul class="m-list">
          <li><i class="in"></i>Salario<b class="pos">+3.000.000</b></li>
          <li><i></i>Mercado<b>-320.000</b></li>
          <li><i></i>Transporte<b>-85.000</b></li>
          <li><i class="in"></i>Freelance<b class="pos">+450.000</b></li>
        </ul>
      </div>
    </div>`,
  desktop: (p) => `
    <div class="window">
      <div class="code-bar"><i></i><i></i><i></i><span>${esc(p.title)}</span></div>
      <div class="win-body">
        <aside class="win-side">
          ${p.icon ? `<img src="${esc(p.icon)}" alt="">` : ""}
          ${["Tareas", "Calendario", "Kanban", "Hábitos", "Finanzas"].map((t, i) => `<span class="${i === 2 ? "on" : ""}">${t}</span>`).join("")}
        </aside>
        <div class="kanban">
          ${[["Por hacer", 3], ["En curso", 2], ["Hecho", 2]].map(([t, n], c) => `
            <div class="col"><p>${t}</p>${Array.from({ length: n }, (_, i) => `<div class="kcard c${(c + i) % 3}"><span></span><span></span></div>`).join("")}</div>`).join("")}
        </div>
      </div>
    </div>`,
};

// Mini Planner que el visitante puede usar (la lógica está en initPlannerDemo, al final)
MOCKUPS.planner = (p) => `
    <div class="window planner-demo" role="region" aria-label="Demo de ${esc(p.title)}">
      <div class="code-bar"><i></i><i></i><i></i><span class="live">● Demo en vivo · pruébalo</span></div>
      <div class="win-body">
        <aside class="win-side">
          ${p.icon ? `<img src="${esc(p.icon)}" alt="">` : ""}
          <button type="button" class="on" data-view="kanban">Kanban</button>
          <button type="button" data-view="habitos">Hábitos</button>
        </aside>
        <div class="pd-main">
          <div class="pd-view" data-view="kanban">
            <form class="pd-add">
              <input name="t" maxlength="40" placeholder="Nueva tarea…" aria-label="Nueva tarea" autocomplete="off">
              <button type="submit" aria-label="Agregar tarea">+</button>
            </form>
            <div class="kanban">
              ${["Por hacer", "En curso", "Hecho"].map((t, c) => `<div class="col" data-col="${c}"><p>${t}</p><div class="drop"></div></div>`).join("")}
            </div>
            <div class="pd-foot"><span class="pd-count"></span><div class="pd-bar"><i></i></div></div>
          </div>
          <div class="pd-view" data-view="habitos" hidden>
            <div class="habits"></div>
          </div>
        </div>
      </div>
      <p class="pd-tip">Arrastra una tarea o tócala para avanzarla. En "Hecho", tócala para borrarla.</p>
    </div>`;

const media = (p) => {
  if (p.image) return `<img class="shot" src="${esc(p.image)}" alt="Captura de ${esc(p.title)}" loading="lazy">`;
  if (MOCKUPS[p.mockup]) return MOCKUPS[p.mockup](p);
  return `<div class="initials">${esc(initials(p.title))}</div>`;
};

document.getElementById("project-list").innerHTML = PROJECTS.map((p, i) => `
  <article class="project">
    <div class="project-media" aria-hidden="${p.image || p.mockup === "planner" ? "false" : "true"}">${media(p)}</div>
    <div class="project-info">
      <p class="kind"><span>${String(i + 1).padStart(2, "0")}</span> ${esc(p.kind || "")}</p>
      <h3>${esc(p.title)}</h3>
      <div class="project-desc">
        <p>${esc(p.problem)}</p>
        <p class="learned"><strong>Reto:</strong> ${esc(p.learned)}</p>
      </div>
      ${p.lessons?.length ? `
      <div class="lessons">
        <h4>Lo que aprendí</h4>
        <ul>${p.lessons.map(([t, text]) => `<li><strong>${esc(t)}</strong><span>${esc(text)}</span></li>`).join("")}</ul>
      </div>` : `
      <ul class="tags">${p.tech.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`}
      <div class="links">
        ${p.demo ? `<a href="${esc(p.demo)}" target="_blank" rel="noopener">${icon("i-external")}Ver demo</a>` : ""}
      </div>
    </div>
  </article>`).join("");

// ---------- Lógica del mini Planner ----------
document.querySelectorAll(".planner-demo").forEach((app) => {
  const cols = [...app.querySelectorAll(".col .drop")];
  const tasks = [
    { t: "Estudiar para el parcial", c: 0 }, { t: "Leer docs de React", c: 0 },
    { t: "Diseñar mi portafolio", c: 1 }, { t: "Configurar el repositorio", c: 2 },
  ];
  const habits = [
    { name: "Programar", days: [1, 1, 0, 1, 1, 0, 0] },
    { name: "Leer 20 min", days: [1, 0, 1, 1, 0, 0, 0] },
    { name: "Ejercicio", days: [0, 1, 0, 1, 0, 0, 0] },
  ];
  let dragged = null;

  const renderTasks = () => {
    cols.forEach((col) => col.replaceChildren());
    tasks.forEach((task) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = `kcard c${task.c}`;
      card.draggable = true;
      card.textContent = task.t;
      card.addEventListener("click", () => {
        if (task.c === 2) tasks.splice(tasks.indexOf(task), 1); // en Hecho: se borra
        else task.c++;
        renderTasks();
      });
      card.addEventListener("dragstart", () => { dragged = task; card.classList.add("dragging"); });
      card.addEventListener("dragend", () => card.classList.remove("dragging"));
      cols[task.c].appendChild(card);
    });
    const done = tasks.filter((t) => t.c === 2).length;
    app.querySelector(".pd-count").textContent = `${done} de ${tasks.length} hechas`;
    app.querySelector(".pd-bar i").style.width = tasks.length ? `${(done / tasks.length) * 100}%` : "0";
  };

  cols.forEach((col, c) => {
    const box = col.parentElement;
    box.addEventListener("dragover", (e) => { e.preventDefault(); box.classList.add("over"); });
    box.addEventListener("dragleave", () => box.classList.remove("over"));
    box.addEventListener("drop", (e) => {
      e.preventDefault(); box.classList.remove("over");
      if (dragged) { dragged.c = c; dragged = null; renderTasks(); }
    });
  });

  app.querySelector(".pd-add").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = e.target.elements.t;
    const t = input.value.trim();
    if (t && tasks.length < 12) { tasks.push({ t, c: 0 }); renderTasks(); }
    input.value = "";
  });

  const renderHabits = () => {
    const box = app.querySelector(".habits");
    box.replaceChildren();
    const head = document.createElement("div");
    head.className = "h-row h-head";
    head.innerHTML = "<span></span>" + "LMMJVSD".split("").map((d) => `<b>${d}</b>`).join("") + "<em>Total</em>";
    box.appendChild(head);
    habits.forEach((h) => {
      const row = document.createElement("div");
      row.className = "h-row";
      const name = document.createElement("span");
      name.textContent = h.name;
      row.appendChild(name);
      h.days.forEach((on, i) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "h-day" + (on ? " on" : "");
        b.setAttribute("aria-pressed", on ? "true" : "false");
        b.setAttribute("aria-label", `${h.name}, día ${i + 1}`);
        b.addEventListener("click", () => { h.days[i] = h.days[i] ? 0 : 1; renderHabits(); });
        row.appendChild(b);
      });
      const total = document.createElement("em");
      total.textContent = `${h.days.reduce((a, b) => a + b, 0)}/7`;
      row.appendChild(total);
      box.appendChild(row);
    });
  };

  app.querySelectorAll(".win-side button").forEach((btn) => btn.addEventListener("click", () => {
    app.querySelectorAll(".win-side button").forEach((b) => b.classList.toggle("on", b === btn));
    app.querySelectorAll(".pd-view").forEach((v) => (v.hidden = v.dataset.view !== btn.dataset.view));
    app.querySelector(".pd-tip").textContent = btn.dataset.view === "habitos"
      ? "Toca un día para marcar o desmarcar el hábito."
      : 'Arrastra una tarea o tócala para avanzarla. En "Hecho", tócala para borrarla.';
  }));

  renderTasks();
  renderHabits();
});
