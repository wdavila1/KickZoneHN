const express = require("express")
const router = express.Router()
const bcrypt = require("bcrypt")
const { obtenerConexion, sql } = require("../config/database")

// Página de Login
router.get("/login", (req, res) => {
  const mensaje = req.query.mensaje || null
  const error = req.query.error || null
  res.render("auth/login", {
    titulo: "Iniciar Sesión - KickZone HN",
    paginaActual: "login",
    mensaje,
    error,
  })
})

// Procesar Login
router.post("/login", async (req, res) => {
  const { correo, contrasena } = req.body

  try {
    const pool = await obtenerConexion()

    const resultado = await pool
      .request()
      .input("correo", sql.NVarChar, correo)
      .query("SELECT * FROM Usuarios WHERE correo = @correo")

    if (resultado.recordset.length === 0) {
      return res.redirect("/auth/login?error=Correo o contraseña incorrectos")
    }

    const usuario = resultado.recordset[0]

    const contrasenaValida = await bcrypt.compare(contrasena, usuario.contrasena)

    if (!contrasenaValida) {
      return res.redirect("/auth/login?error=Correo o contraseña incorrectos")
    }

    req.session.usuario = {
      id: usuario.id_usuario,
      nombre: usuario.nombre,
      apellido: usuario.apellido,
      correo: usuario.correo,
      rol: usuario.rol,
    }

    if (usuario.rol === "admin") {
      res.redirect("/admin")
    } else {
      res.redirect("/productos")
    }
  } catch (error) {
    console.error(" Error en login:", error)
    res.redirect("/auth/login?error=Error al iniciar sesión. Intenta nuevamente.")
  }
})

// Página de Registro
router.get("/registro", (req, res) => {
  const error = req.query.error || null
  res.render("auth/registro", {
    titulo: "Registrarse - KickZone HN",
    paginaActual: "registro",
    error,
  })
})

// Procesar Registro
router.post("/registro", async (req, res) => {
  const { nombre, apellido, correo, contrasena, confirmarContrasena } = req.body

  if (!nombre || !correo || !contrasena) {
    return res.redirect("/auth/registro?error=Todos los campos obligatorios deben completarse")
  }

  if (contrasena !== confirmarContrasena) {
    return res.redirect("/auth/registro?error=Las contraseñas no coinciden")
  }

  if (contrasena.length < 6) {
    return res.redirect("/auth/registro?error=La contraseña debe tener al menos 6 caracteres")
  }

  try {
    const pool = await obtenerConexion()

    const verificarCorreo = await pool
      .request()
      .input("correo", sql.NVarChar, correo)
      .query("SELECT id_usuario FROM Usuarios WHERE correo = @correo")

    if (verificarCorreo.recordset.length > 0) {
      return res.redirect("/auth/registro?error=Este correo ya está registrado")
    }

    // Encriptar contraseña
    const contrasenaEncriptada = await bcrypt.hash(contrasena, 10)

    await pool
      .request()
      .input("nombre", sql.NVarChar, nombre)
      .input("apellido", sql.NVarChar, apellido || null)
      .input("correo", sql.NVarChar, correo)
      .input("contrasena", sql.NVarChar, contrasenaEncriptada)
      .input("rol", sql.NVarChar, "cliente")
      .query(`
        INSERT INTO Usuarios (nombre, apellido, correo, contrasena, rol)
        VALUES (@nombre, @apellido, @correo, @contrasena, @rol)
      `)

    res.redirect("/auth/login?mensaje=Registro exitoso. Ahora puedes iniciar sesión")
  } catch (error) {
    console.error(" Error en registro:", error)
    res.redirect("/auth/registro?error=Error al registrar usuario. Intenta nuevamente.")
  }
})

// Cerrar Sesión
router.get("/logout", (req, res) => {
  req.session.destroy((error) => {
    if (error) {
      console.error(" Error al cerrar sesión:", error)
    }
    res.redirect("/?mensaje=Sesión cerrada exitosamente")
  })
})

module.exports = router
