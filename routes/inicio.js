const express = require("express")
const router = express.Router()
const { obtenerConexion, sql } = require("../config/database")

// Página principal
router.get("/", (req, res) => {
  res.render("inicio", {
    titulo: "KickZone HN - Tienda de Camisas de Fútbol",
    paginaActual: "inicio",
  })
})

// Página Quiénes Somos
router.get("/quienes-somos", (req, res) => {
  res.render("quienes-somos", {
    titulo: "Quiénes Somos - KickZone HN",
    paginaActual: "quienes-somos",
  })
})

// Página FAQ
router.get("/faq", (req, res) => {
  res.render("faq", {
    titulo: "Preguntas Frecuentes - KickZone HN",
    paginaActual: "faq",
  })
})

// Página Políticas
router.get("/politicas", (req, res) => {
  res.render("politicas", {
    titulo: "Políticas - KickZone HN",
    paginaActual: "politicas",
  })
})

// Página Blog
router.get("/blog", async (req, res) => {
  try {
    const pool = await obtenerConexion()
    const noticias = await pool.request().query(`
      SELECT 
        ID_Noticia,
        Titulo,
        Subtitulo,
        Contenido,
        Tiempo_Lectura,
        Imagen_Principal,
        Etiqueta,
        Fecha_Publicacion
      FROM Noticias
      WHERE Estado = 1
      ORDER BY Fecha_Publicacion DESC
    `)

    res.render("blog", {
      titulo: "Blog - KickZone HN",
      paginaActual: "blog",
      noticias: noticias.recordset,
    })
  } catch (error) {
    console.error("Error al cargar blog:", error)
    res.render("blog", {
      titulo: "Blog - KickZone HN",
      paginaActual: "blog",
      noticias: [],
    })
  }
})

router.get("/blog/:id", async (req, res) => {
  try {
    const pool = await obtenerConexion()
    const noticia = await pool
      .request()
      .input("id", sql.Int, req.params.id)
      .query(`
        SELECT 
          ID_Noticia,
          Titulo,
          Subtitulo,
          Contenido,
          Tiempo_Lectura,
          Imagen_Principal,
          Etiqueta,
          Fecha_Publicacion
        FROM Noticias
        WHERE ID_Noticia = @id AND Estado = 1
      `)

    if (noticia.recordset.length === 0) {
      return res.status(404).render("error", {
        titulo: "Noticia no encontrada",
        paginaActual: "blog",
        mensaje: "La noticia que buscas no existe o ha sido eliminada",
      })
    }

    res.render("blog-detalle", {
      titulo: noticia.recordset[0].Titulo + " - KickZone HN",
      paginaActual: "blog",
      noticia: noticia.recordset[0],
    })
  } catch (error) {
    console.error("Error al cargar noticia:", error)
    res.status(500).render("error", {
      titulo: "Error",
      paginaActual: "blog",
      mensaje: "Error al cargar la noticia",
    })
  }
})

// Legacy static routes - redirect to database version
router.get("/blog-detalle-1", (req, res) => {
  res.redirect("/blog/1")
})

router.get("/blog-detalle-2", (req, res) => {
  res.redirect("/blog/2")
})

router.get("/blog-detalle-3", (req, res) => {
  res.redirect("/blog/3")
})

// Página Contacto
router.get("/contacto", (req, res) => {
  res.render("contacto", {
    titulo: "Contacto - KickZone HN",
    paginaActual: "contacto",
  })
})

module.exports = router
