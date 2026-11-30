# Portafolio · Santiago Zapata

Portafolio personal de **Santiago Zapata**, desarrollador y QA Tester con más de un año de experiencia y estudiante de Ingeniería de Software en la Universidad de La Salle (grado 2029).

Hecho a mano con **HTML, CSS y JavaScript puros**, sin frameworks ni dependencias.

## Páginas

| Página | Qué muestra |
|---|---|
| **Inicio** (`index.html`) | Presentación, trayectoria con el certificado *Programador Junior 2026* y accesos a las demás páginas |
| **Proyectos** (`proyectos.html`) | Proyectos personales y para clientes, con una **demo interactiva de Planner** (kanban y hábitos) |
| **Sobre mí** (`sobre-mi.html`) | Perfil en tarjetas, valores, aprendizaje continuo y tecnologías con logos de neón |
| **Contacto** (`contacto.html`) | WhatsApp, correo (con aviso para copiarlo), LinkedIn y GitHub |

## Detalles

- Cada página tiene su propia paleta de colores.
- Encabezado flotante que marca la página o sección actual.
- Muñecos pixelados que caminan por la pantalla y saltan al hacer clic.
- Diseño adaptado a computador y celular.
- Respeta la opción del sistema *reducir movimiento*.
- El correo y el número de WhatsApp **no están en texto plano** en el código: se guardan codificados y solo se arman cuando alguien hace clic. Esto frena a los robots que recolectan datos de contacto.

## Estructura

```
index.html        Inicio
proyectos.html    Proyectos
sobre-mi.html     Sobre mí
contacto.html     Contacto
styles.css        Estilos y paletas de todas las páginas
main.js           Encabezado, animaciones, muñecos y contacto
projects.js       Lista de proyectos y demo de Planner
img/              Foto e ícono de Planner
```

## Verlo en tu computador

No necesita instalación. Abre `index.html` en el navegador.

Si prefieres un servidor local:

```bash
npx serve .
```

## Agregar un proyecto

En `projects.js`, copia un bloque `{ ... }` del arreglo `PROJECTS`, pégalo al final y cambia los datos. Si le pones una captura en `image`, se muestra en lugar de la maqueta.

## Publicación

El sitio se publica en **Vercel** desde la rama `main`. Cada cambio que llega a `main` se publica solo. El trabajo del día a día se hace en `devops` y luego se lleva a `main`.

## Créditos

Los logos de las tecnologías son de [Simple Icons](https://simpleicons.org) (licencia CC0).
