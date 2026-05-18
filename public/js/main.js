// Funciones JavaScript generales

// Confirmación antes de eliminar
function confirmarEliminacion(mensaje) {
  return confirm(mensaje || "¿Estás seguro de que deseas eliminar este elemento?")
}

// Mostrar notificación temporal
function mostrarNotificacion(mensaje, tipo = "info") {
  // Implementaremos notificaciones toast más adelante
  console.log(`[${tipo.toUpperCase()}] ${mensaje}`)
}

// Validación de formularios
document.addEventListener("DOMContentLoaded", () => {
  // Agregar validación de Bootstrap a todos los formularios
  const formularios = document.querySelectorAll(".necesita-validacion")

  Array.from(formularios).forEach((formulario) => {
    formulario.addEventListener(
      "submit",
      (evento) => {
        if (!formulario.checkValidity()) {
          evento.preventDefault()
          evento.stopPropagation()
        }

        formulario.classList.add("was-validated")
      },
      false,
    )
  })
})
