// =====================================
//   SCRIPT DE INTERACCIÓN CON EVENTOS
// =====================================

// --- REFERENCIAS A ELEMENTOS DEL DOM ---
const panel = document.getElementById("panelLog");
const btnSimple = document.getElementById("btnSimple");
const btnCarga = document.getElementById("btnCarga");
const campoTexto = document.getElementById("campoTexto");
const zona = document.getElementById("zona");


// --- FUNCIÓN PARA ESCRIBIR EN EL LOG ---
function registrar(msg) {
  panel.textContent += `→ ${msg}\n`;
  panel.scrollTop = panel.scrollHeight; // Auto-scroll al final
}


// --- EVENTO: CLICK SIMPLE ---
btnSimple.addEventListener("click", () => {
  registrar("Botón presionado");
});


// --- EVENTO: CLICK ASÍNCRONO (SIMULANDO PROCESO) ---
btnCarga.addEventListener("click", async () => {
  registrar("Iniciando tarea...");
  
  // Simula una carga de datos o proceso lento
  await new Promise(res => setTimeout(res, 800));

  registrar("Tarea completada ✔");
});


// --- EVENTO: CAMBIO EN INPUT ---
campoTexto.addEventListener("input", (e) => {
  registrar(`Escribiendo: "${e.target.value}"`);
});


// --- EVENTOS DE MOUSE ---
zona.addEventListener("mouseenter", () => registrar("Mouse dentro de la zona"));
zona.addEventListener("mouseleave", () => registrar("Mouse fuera de la zona"));


// --- EVENTOS DE FOCO ---
zona.addEventListener("focus", () => registrar("La zona recibió foco"));
zona.addEventListener("blur", () => registrar("La zona perdió foco"));


// --- EVENTOS DE LA VENTANA ---
window.addEventListener("DOMContentLoaded", () => {
  registrar("Página cargada correctamente");
});

window.addEventListener("resize", () => {
  registrar(`Ventana: ${window.innerWidth}px × ${window.innerHeight}px`);
});


