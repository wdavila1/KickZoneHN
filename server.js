const express = require("express")
const session = require("express-session")
const path = require("path")
require("dotenv").config()

const app = express()
const PORT = process.env.PORT || 3000

// Configuración de EJS
app.set("view engine", "ejs")
app.set("views", path.join(__dirname, "views"))

// Middlewares
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(express.static(path.join(__dirname, "public")))

// Configuración de sesiones
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: false, // Cambiar a true en producción con HTTPS
      maxAge: 1000 * 60 * 60 * 24, // 24 horas
    },
  }),
)

// Middleware para hacer disponible el usuario en todas las vistas
app.use((req, res, next) => {
  res.locals.usuario = req.session.usuario || null
  res.locals.carrito = req.session.carrito || []
  res.locals.paginaActual = req.path || "" // Agregando paginaActual para evitar error en navbar
  next()
})

// Rutas
const rutasInicio = require("./routes/inicio")
const rutasAutenticacion = require("./routes/autenticacion")
const rutasProductos = require("./routes/productos")
const rutasCarrito = require("./routes/carrito")
const rutasAdmin = require("./routes/admin")

app.use("/", rutasInicio)
app.use("/auth", rutasAutenticacion)
app.use("/productos", rutasProductos)
app.use("/carrito", rutasCarrito)
app.use("/admin", rutasAdmin)

// Manejo de errores 404
app.use((req, res) => {
  res.status(404).render("404", {
    titulo: "Página no encontrada",
    paginaActual: "",
  })
})

// Iniciar servidor
app.listen(PORT, () => {
  console.log(` Servidor corriendo en http://localhost:${PORT}`)
})
