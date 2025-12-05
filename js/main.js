document.getElementById("addBtn").addEventListener("click", agregarTarea);

function agregarTarea() {
    const texto = prompt("Escribe la nueva tarea:");

    if (!texto || texto.trim() === "") {
        alert("Debes escribir una tarea.");
        return;
    }

    let prioridad = prompt("Selecciona prioridad: Alta, Media o Baja").toLowerCase();
    const validas = ["alta", "media", "baja"];

    while (!validas.includes(prioridad)) {
        prioridad = prompt("Prioridad inválida. Debe ser: Alta, Media o Baja").toLowerCase();
    }

    const li = document.createElement("li");

    // Texto visible
    li.textContent = `${texto} — Prioridad: ${prioridad.charAt(0).toUpperCase() + prioridad.slice(1)}`;

    // 🔥 Esto activa los colores de tu CSS
    li.dataset.prioridad = prioridad;

    // Clic sobre la tarea para completarla
    li.addEventListener("click", function () {
        moverARealizadas(li);
    });

    document.getElementById("pendingList").appendChild(li);
    actualizarContadores();
}

function moverARealizadas(tarea) {
    tarea.classList.add("completed");
    tarea.style.pointerEvents = "none"; // Evita clics adicionales
    document.getElementById("completedList").appendChild(tarea);
    actualizarContadores();
}

function actualizarContadores() {
    const pendientes = document.getElementById("pendingList").children.length;
    const realizadas = document.getElementById("completedList").children.length;

    document.getElementById("countPending").textContent = pendientes;
    document.getElementById("countCompleted").textContent = realizadas;
}
