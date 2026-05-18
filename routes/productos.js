const express = require("express")
const router = express.Router()
const { obtenerConexion, sql } = require("../config/database")

// Catálogo de productos con filtros
router.get("/", async (req, res) => {
  try {
    const { categoria, subcategoria, busqueda, pagina = 1 } = req.query
    const productosPorPagina = 12 // 12 productos por página (4 columnas x 3 filas)
    const offset = (Number.parseInt(pagina) - 1) * productosPorPagina

    const pool = await obtenerConexion()

    let countQuery = `
      SELECT COUNT(*) as total
      FROM Productos p
      WHERE 1=1
    `

    const countRequest = pool.request()

    // Aplicar filtro de categoría
    if (categoria) {
      countQuery += " AND p.id_categoria = @categoria"
      countRequest.input("categoria", sql.Int, Number.parseInt(categoria))
    }

    // Aplicar filtro de subcategoría
    if (subcategoria) {
      countQuery += " AND p.id_subcategoria = @subcategoria"
      countRequest.input("subcategoria", sql.Int, Number.parseInt(subcategoria))
    }

    // Aplicar búsqueda por nombre
    if (busqueda) {
      countQuery += " AND p.nombre LIKE @busqueda"
      countRequest.input("busqueda", sql.VarChar, `%${busqueda}%`)
    }

    const countResult = await countRequest.query(countQuery)
    const totalProductos = countResult.recordset[0].total
    const totalPaginas = Math.ceil(totalProductos / productosPorPagina)

    let query = `
      SELECT 
        p.id_producto,
        p.nombre,
        p.descripcion,
        p.precio_base,
        p.stock,
        p.id_categoria,
        c.nombre as categoria_nombre,
        p.id_subcategoria,
        s.nombre as subcategoria_nombre,
        (SELECT TOP 1 ruta_imagen FROM ImagenProducto WHERE id_producto = p.id_producto) as imagen_principal
      FROM Productos p
      INNER JOIN Categorias c ON p.id_categoria = c.id_categoria
      LEFT JOIN Subcategorias s ON p.id_subcategoria = s.id_subcategoria
      WHERE 1=1
    `

    const request = pool.request()

    // Aplicar filtro de categoría
    if (categoria) {
      query += " AND p.id_categoria = @categoria"
      request.input("categoria", sql.Int, Number.parseInt(categoria))
    }

    // Aplicar filtro de subcategoría
    if (subcategoria) {
      query += " AND p.id_subcategoria = @subcategoria"
      request.input("subcategoria", sql.Int, Number.parseInt(subcategoria))
    }

    // Aplicar búsqueda por nombre
    if (busqueda) {
      query += " AND p.nombre LIKE @busqueda"
      request.input("busqueda", sql.VarChar, `%${busqueda}%`)
    }

    query += " ORDER BY p.nombre OFFSET @offset ROWS FETCH NEXT @limit ROWS ONLY"
    request.input("offset", sql.Int, offset)
    request.input("limit", sql.Int, productosPorPagina)

    const resultado = await request.query(query)

    // Obtener todas las categorías para el filtro
    const categorias = await pool.request().query("SELECT * FROM Categorias ORDER BY nombre")

    // Obtener subcategorías si hay una categoría seleccionada
    let subcategorias = []
    if (categoria) {
      subcategorias = await pool
        .request()
        .input("categoriaId", sql.Int, Number.parseInt(categoria))
        .query("SELECT * FROM Subcategorias WHERE id_categoria = @categoriaId ORDER BY nombre")
    }

    res.render("productos/catalogo", {
      titulo: "Catálogo de Productos - KickZone HN",
      paginaActual: "productos",
      productos: resultado.recordset,
      categorias: categorias.recordset,
      subcategorias: subcategorias.recordset || [],
      filtros: {
        categoria: categoria || "",
        subcategoria: subcategoria || "",
        busqueda: busqueda || "",
      },
      paginacion: {
        paginaActual: Number.parseInt(pagina),
        totalPaginas: totalPaginas,
        totalProductos: totalProductos,
      },
    })
  } catch (error) {
    console.error(" Error al obtener productos:", error)
    res.status(500).render("error", {
      titulo: "Error",
      paginaActual: "",
      mensaje: "Error al cargar los productos. Por favor intenta nuevamente.",
    })
  }
})

// Detalle de producto
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params
    const pool = await obtenerConexion()

    // Obtener información del producto
    const producto = await pool
      .request()
      .input("id", sql.Int, Number.parseInt(id))
      .query(`
        SELECT 
          p.id_producto,
          p.nombre,
          p.descripcion,
          p.precio_base,
          p.stock,
          p.id_categoria,
          p.id_subcategoria,
          p.materiales,
          p.peso,
          p.anio,
          c.nombre as categoria_nombre,
          s.nombre as subcategoria_nombre
        FROM Productos p
        INNER JOIN Categorias c ON p.id_categoria = c.id_categoria
        LEFT JOIN Subcategorias s ON p.id_subcategoria = s.id_subcategoria
        WHERE p.id_producto = @id
      `)

    if (producto.recordset.length === 0) {
      return res.status(404).render("error", {
        titulo: "Producto no encontrado",
        paginaActual: "productos",
        mensaje: "El producto que buscas no existe.",
      })
    }

    // Obtener todas las imágenes del producto
    const imagenes = await pool
      .request()
      .input("id", sql.Int, Number.parseInt(id))
      .query("SELECT * FROM ImagenProducto WHERE id_producto = @id ORDER BY id_imagen")

    res.render("productos/detalle", {
      titulo: `${producto.recordset[0].nombre} - KickZone HN`,
      paginaActual: "productos",
      producto: producto.recordset[0],
      imagenes: imagenes.recordset,
    })
  } catch (error) {
    console.error(" Error al obtener detalle del producto:", error)
    res.status(500).render("error", {
      titulo: "Error",
      paginaActual: "productos",
      mensaje: "Error al cargar el producto. Por favor intenta nuevamente.",
    })
  }
})

module.exports = router
