// ---------- Idioma ----------
// Cada texto traducible tiene la versión en inglés en el atributo data-en.

const boton = document.getElementById("idioma");
const traducibles = document.querySelectorAll("[data-en]");

// Guardo el texto original en español para poder volver.
traducibles.forEach((el) => {
  el.dataset.es = el.textContent;
});

function cambiarIdioma(idioma) {
  traducibles.forEach((el) => {
    el.textContent = idioma === "en" ? el.dataset.en : el.dataset.es;
  });

  document.documentElement.lang = idioma;
  boton.textContent = idioma === "en" ? "ES" : "EN";
  boton.setAttribute("aria-label", idioma === "en" ? "Cambiar a español" : "Switch to English");

  try {
    localStorage.setItem("idioma", idioma);
  } catch {
    // Si el navegador no deja guardar, no pasa nada.
  }
}

boton.addEventListener("click", () => {
  const actual = document.documentElement.lang;
  cambiarIdioma(actual === "en" ? "es" : "en");
});

// Si la persona ya había elegido inglés, se lo muestro así.
let guardado = null;
try {
  guardado = localStorage.getItem("idioma");
} catch {
  guardado = null;
}
if (guardado === "en") {
  cambiarIdioma("en");
}

// ---------- Visor de imágenes ----------
// Al tocar una captura se abre grande. Se cierra con la X, con Esc o tocando afuera.

const visor = document.getElementById("visor");
const visorImg = document.getElementById("visor-img");
const visorCerrar = document.getElementById("visor-cerrar");

function abrirVisor(img) {
  visorImg.src = img.src;
  visorImg.alt = img.alt;
  visor.hidden = false;
  visorCerrar.focus();
}

function cerrarVisor() {
  visor.hidden = true;
  visorImg.src = "";
}

document.querySelectorAll("[data-ampliable]").forEach((img) => {
  img.addEventListener("click", () => abrirVisor(img));
});

visorCerrar.addEventListener("click", cerrarVisor);

visor.addEventListener("click", (evento) => {
  if (evento.target === visor) cerrarVisor();
});

document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape" && !visor.hidden) cerrarVisor();
});
