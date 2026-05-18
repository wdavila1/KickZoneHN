// Middleware para verificar si el usuario está autenticado
function verificarAutenticacion(req, res, next) {
  if (req.session.usuario) {
    next()
  } else {
    res.redirect("/auth/login?mensaje=Debes iniciar sesión para continuar")
  }
}

// Middleware para verificar si el usuario es administrador
function verificarAdmin(req, res, next) {
  if (req.session.usuario && req.session.usuario.rol === "admin") {
    next()
  } else {
    res.status(403).render("403", {
      titulo: "Acceso Denegado",
      mensaje: "No tienes permisos para acceder a esta sección",
    })
  }
}

module.exports = {
  verificarAutenticacion,
  verificarAdmin,
}
