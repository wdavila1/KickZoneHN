const express = require("express")
const router = express.Router()
const multer = require("multer")
const path = require("path")
const { verificarAdmin } = require("../middleware/autenticacion")
const { obtenerConexion, sql } = require("../config/database")

const almacenamiento = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "public/images/products")
  },
  filename: (req, file, cb) => {
    const nombreOriginal = file.originalname.replace(/\s+/g, "-")
    const extension = path.extname(nombreOriginal)
    const nombreBase = path.basename(nombreOriginal, extension)
    cb(null, `${nombreBase}${extension}`)
  },
})

const upload = multer({
  storage: almacenamiento,
  fileFilter: (req, file, cb) => {
    const tiposPermitidos = /jpeg|jpg|png|gif|webp/
    const extname = tiposPermitidos.test(path.extname(file.originalname).toLowerCase())
    const mimetype = tiposPermitidos.test(file.mimetype)
    if (mimetype && extname) {
      return cb(null, true)
    } else {
      cb("Error: Solo se permiten imágenes")
    }
  },
})

const almacenamientoBlog = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "public/images/blog")
  },
  filename: (req, file, cb) => {
    const nombreOriginal = file.originalname.replace(/\s+/g, "-")
    const extension = path.extname(nombreOriginal)
    const nombreBase = path.basename(nombreOriginal, extension)
    const timestamp = Date.now()
    cb(null, `${nombreBase}-${timestamp}${extension}`)
  },
})

const uploadBlog = multer({
  storage: almacenamientoBlog,
  fileFilter: (req, file, cb) => {
    const tiposPermitidos = /jpeg|jpg|png|gif|webp/
    const extname = tiposPermitidos.test(path.extname(file.originalname).toLowerCase())
    const mimetype = tiposPermitidos.test(file.mimetype)
    if (mimetype && extname) {
      return cb(null, true)
    } else {
      cb("Error: Solo se permiten imágenes")
    }
  },
})

// Dashboard principal
router.get("/", verificarAdmin, async (req, res) => {
  try {
    const pool = await obtenerConexion()

    const totalProductos = await pool.request().query("SELECT COUNT(*) as total FROM Productos")
    const totalPedidos = await pool.request().query("SELECT COUNT(*) as total FROM Pedidos")
    const totalUsuarios = await pool.request().query("SELECT COUNT(*) as total FROM Usuarios WHERE rol = 'cliente'")
    const ventasTotales = await pool.request().query("SELECT SUM(total) as total FROM Pedidos")

    res.render("admin/dashboard", {
      titulo: "Panel de Administración",
      usuario: req.session.usuario,
      estadisticas: {
        productos: totalProductos.recordset[0].total,
        pedidos: totalPedidos.recordset[0].total,
        usuarios: totalUsuarios.recordset[0].total,
        ventas: ventasTotales.recordset[0].total || 0,
      },
    })
  } catch (error) {
    console.error(" Error en dashboard admin:", error)
    res.status(500).render("error", { titulo: "Error", mensaje: "Error al cargar el dashboard", paginaActual: "admin" })
  }
})

// ========== GESTIÓN DE PRODUCTOS ==========

// Listar productos
router.get("/productos", verificarAdmin, async (req, res) => {
  try {
    const pool = await obtenerConexion()
    const resultado = await pool.request().query(`
      SELECT 
        p.id_producto as ProductoID,
        p.nombre as Nombre,
        p.precio_base as Precio,
        p.stock as Stock,
        p.disponibilidad as Disponibilidad,
        c.nombre as NombreCategoria,
        s.nombre as NombreSubcategoria
      FROM Productos p
      LEFT JOIN Categorias c ON p.id_categoria = c.id_categoria
      LEFT JOIN Subcategorias s ON p.id_subcategoria = s.id_subcategoria
      ORDER BY p.id_producto ASC
    `)

    res.render("admin/productos/listar", {
      titulo: "Gestión de Productos",
      usuario: req.session.usuario,
      productos: resultado.recordset,
    })
  } catch (error) {
    console.error(" Error al listar productos:", error)
    res.status(500).render("error", { titulo: "Error", mensaje: "Error al cargar productos", paginaActual: "admin" })
  }
})

// Formulario crear producto
router.get("/productos/crear", verificarAdmin, async (req, res) => {
  try {
    const pool = await obtenerConexion()
    const categorias = await pool.request().query(`
      SELECT 
        id_categoria as CategoriaID,
        nombre as Nombre
      FROM Categorias
      ORDER BY nombre
    `)
    const subcategorias = await pool.request().query(`
      SELECT 
        id_subcategoria as SubcategoriaID,
        nombre as Nombre,
        id_categoria as CategoriaID
      FROM Subcategorias
      ORDER BY nombre
    `)

    res.render("admin/productos/crear", {
      titulo: "Crear Producto",
      usuario: req.session.usuario,
      categorias: categorias.recordset,
      subcategorias: subcategorias.recordset,
    })
  } catch (error) {
    console.error(" Error al cargar formulario:", error)
    res.status(500).render("error", { titulo: "Error", mensaje: "Error al cargar formulario", paginaActual: "admin" })
  }
})

// Crear producto
router.post("/productos/crear", verificarAdmin, upload.array("imagenes", 10), async (req, res) => {
  try {
    const { nombre, descripcion, precio, stock, categoriaID, subcategoriaID, materiales, peso, anio } = req.body
    const pool = await obtenerConexion()

    const resultado = await pool
      .request()
      .input("nombre", sql.NVarChar, nombre)
      .input("descripcion", sql.Text, descripcion)
      .input("precio", sql.Decimal(10, 2), precio)
      .input("stock", sql.Int, stock)
      .input("categoriaID", sql.Int, categoriaID)
      .input("subcategoriaID", subcategoriaID ? sql.Int : sql.Int, subcategoriaID || null)
      .input("materiales", sql.NVarChar, materiales || null)
      .input("peso", sql.Decimal(12, 5), peso || null)
      .input("anio", sql.Int, anio || null)
      .query(`
        INSERT INTO Productos (nombre, descripcion, precio_base, stock, id_categoria, id_subcategoria, materiales, peso, anio)
        OUTPUT INSERTED.id_producto
        VALUES (@nombre, @descripcion, @precio, @stock, @categoriaID, @subcategoriaID, @materiales, @peso, @anio)
      `)

    const productoID = resultado.recordset[0].id_producto

    if (req.files && req.files.length > 0) {
      for (let i = 0; i < req.files.length; i++) {
        const rutaImagen = `/images/products/${req.files[i].filename}`
        await pool
          .request()
          .input("productoID", sql.Int, productoID)
          .input("rutaImagen", sql.VarChar, rutaImagen)
          .input("descripcion", sql.VarChar, `Imagen ${i + 1}`)
          .query(`
            INSERT INTO ImagenProducto (id_producto, ruta_imagen, descripcion)
            VALUES (@productoID, @rutaImagen, @descripcion)
          `)
      }
    }

    res.redirect("/admin/productos?mensaje=Producto creado exitosamente")
  } catch (error) {
    console.error(" Error al crear producto:", error)
    res.status(500).render("error", { titulo: "Error", mensaje: "Error al crear producto", paginaActual: "admin" })
  }
})

// Formulario editar producto
router.get("/productos/editar/:id", verificarAdmin, async (req, res) => {
  try {
    const pool = await obtenerConexion()
    const producto = await pool
      .request()
      .input("id", sql.Int, req.params.id)
      .query(`
        SELECT 
          id_producto as ProductoID,
          nombre as Nombre,
          descripcion as Descripcion,
          precio_base as Precio,
          stock as Stock,
          id_categoria as CategoriaID,
          id_subcategoria as SubcategoriaID,
          materiales as Materiales,
          peso as Peso,
          anio as Anio
        FROM Productos 
        WHERE id_producto = @id
      `)

    const imagenes = await pool
      .request()
      .input("id", sql.Int, req.params.id)
      .query(`
        SELECT 
          id_imagen as ImagenID,
          ruta_imagen as RutaImagen,
          descripcion as Descripcion
        FROM ImagenProducto 
        WHERE id_producto = @id
      `)

    const categorias = await pool.request().query(`
      SELECT 
        id_categoria as CategoriaID,
        nombre as Nombre
      FROM Categorias
    `)

    const subcategorias = await pool.request().query(`
      SELECT 
        id_subcategoria as SubcategoriaID,
        nombre as Nombre,
        id_categoria as CategoriaID
      FROM Subcategorias
    `)

    res.render("admin/productos/editar", {
      titulo: "Editar Producto",
      usuario: req.session.usuario,
      producto: producto.recordset[0],
      imagenes: imagenes.recordset,
      categorias: categorias.recordset,
      subcategorias: subcategorias.recordset,
    })
  } catch (error) {
    console.error(" Error al cargar producto:", error)
    res.status(500).render("error", { titulo: "Error", mensaje: "Error al cargar producto", paginaActual: "admin" })
  }
})

// Actualizar producto
router.post("/productos/editar/:id", verificarAdmin, upload.array("imagenes", 10), async (req, res) => {
  try {
    const { nombre, descripcion, precio, stock, categoriaID, subcategoriaID, materiales, peso, anio } = req.body
    const pool = await obtenerConexion()

    await pool
      .request()
      .input("id", sql.Int, req.params.id)
      .input("nombre", sql.NVarChar, nombre)
      .input("descripcion", sql.Text, descripcion)
      .input("precio", sql.Decimal(10, 2), precio)
      .input("stock", sql.Int, stock)
      .input("categoriaID", sql.Int, categoriaID)
      .input("subcategoriaID", subcategoriaID ? sql.Int : sql.Int, subcategoriaID || null)
      .input("materiales", sql.NVarChar, materiales || null)
      .input("peso", sql.Decimal(12, 5), peso || null)
      .input("anio", sql.Int, anio || null)
      .query(`
        UPDATE Productos 
        SET nombre = @nombre, descripcion = @descripcion, precio_base = @precio, 
            stock = @stock, id_categoria = @categoriaID, id_subcategoria = @subcategoriaID,
            materiales = @materiales, peso = @peso, anio = @anio
        WHERE id_producto = @id
      `)

    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        const rutaImagen = `/images/products/${file.filename}`
        await pool
          .request()
          .input("productoID", sql.Int, req.params.id)
          .input("rutaImagen", sql.VarChar, rutaImagen)
          .input("descripcion", sql.VarChar, "Nueva imagen")
          .query(`
            INSERT INTO ImagenProducto (id_producto, ruta_imagen, descripcion)
            VALUES (@productoID, @rutaImagen, @descripcion)
          `)
      }
    }

    res.redirect("/admin/productos?mensaje=Producto actualizado exitosamente")
  } catch (error) {
    console.error(" Error al actualizar producto:", error)
    res.status(500).render("error", { titulo: "Error", mensaje: "Error al actualizar producto", paginaActual: "admin" })
  }
})

// Eliminar producto
router.post("/productos/eliminar/:id", verificarAdmin, async (req, res) => {
  try {
    const pool = await obtenerConexion()

    await pool.request().input("id", sql.Int, req.params.id).query("DELETE FROM ImagenProducto WHERE id_producto = @id")

    await pool.request().input("id", sql.Int, req.params.id).query("DELETE FROM Productos WHERE id_producto = @id")

    res.redirect("/admin/productos?mensaje=Producto eliminado exitosamente")
  } catch (error) {
    console.error(" Error al eliminar producto:", error)
    res.status(500).render("error", { titulo: "Error", mensaje: "Error al eliminar producto", paginaActual: "admin" })
  }
})

// Eliminar imagen de producto
router.post("/productos/eliminar-imagen/:id", verificarAdmin, async (req, res) => {
  try {
    const pool = await obtenerConexion()
    await pool.request().input("id", sql.Int, req.params.id).query("DELETE FROM ImagenProducto WHERE id_imagen = @id")

    res.json({ exito: true })
  } catch (error) {
    console.error(" Error al eliminar imagen:", error)
    res.status(500).json({ exito: false })
  }
})

// ========== GESTIÓN DE CUPONES ==========

// Listar cupones
router.get("/cupones", verificarAdmin, async (req, res) => {
  try {
    const pool = await obtenerConexion()
    const resultado = await pool.request().query(`
      SELECT 
        id_cupon as CuponID,
        codigo as Codigo,
        descripcion as Descripcion,
        porcentaje_descuento * 100 as Descuento,
        fecha_inicio as FechaInicio,
        fecha_fin as FechaExpiracion,
        activo as Activo
      FROM Cupones 
      ORDER BY id_cupon ASC
    `)

    res.render("admin/cupones/listar", {
      titulo: "Gestión de Cupones",
      usuario: req.session.usuario,
      cupones: resultado.recordset,
    })
  } catch (error) {
    console.error(" Error al listar cupones:", error)
    res.status(500).render("error", { titulo: "Error", mensaje: "Error al cargar cupones", paginaActual: "admin" })
  }
})

// Formulario crear cupón
router.get("/cupones/crear", verificarAdmin, (req, res) => {
  res.render("admin/cupones/crear", {
    titulo: "Crear Cupón",
    usuario: req.session.usuario,
  })
})

// Crear cupón
router.post("/cupones/crear", verificarAdmin, async (req, res) => {
  try {
    const { codigo, descripcion, descuento, fechaInicio, fechaFin } = req.body
    const pool = await obtenerConexion()

    await pool
      .request()
      .input("codigo", sql.NVarChar, codigo)
      .input("descripcion", sql.NVarChar, descripcion || null)
      .input("descuento", sql.Decimal(5, 2), descuento)
      .input("fechaInicio", sql.Date, fechaInicio)
      .input("fechaFin", sql.Date, fechaFin)
      .query(`
        INSERT INTO Cupones (codigo, descripcion, porcentaje_descuento, fecha_inicio, fecha_fin, activo)
        VALUES (@codigo, @descripcion, @descuento, @fechaInicio, @fechaFin, 1)
      `)

    res.redirect("/admin/cupones?mensaje=Cupón creado exitosamente")
  } catch (error) {
    console.error(" Error al crear cupón:", error)
    res.status(500).render("error", { titulo: "Error", mensaje: "Error al crear cupón", paginaActual: "admin" })
  }
})

// Formulario editar cupón
router.get("/cupones/editar/:id", verificarAdmin, async (req, res) => {
  try {
    const pool = await obtenerConexion()
    const resultado = await pool
      .request()
      .input("id", sql.Int, req.params.id)
      .query(`
        SELECT 
          id_cupon as CuponID,
          codigo as Codigo,
          descripcion as Descripcion,
          porcentaje_descuento * 100 as Descuento,
          fecha_inicio as FechaInicio,
          fecha_fin as FechaExpiracion,
          activo as Activo
        FROM Cupones 
        WHERE id_cupon = @id
      `)

    if (resultado.recordset.length === 0) {
      return res.status(404).render("error", { titulo: "Error", mensaje: "Cupón no encontrado", paginaActual: "admin" })
    }

    res.render("admin/cupones/editar", {
      titulo: "Editar Cupón",
      usuario: req.session.usuario,
      cupon: resultado.recordset[0],
    })
  } catch (error) {
    console.error(" Error al cargar cupón:", error)
    res.status(500).render("error", { titulo: "Error", mensaje: "Error al cargar cupón", paginaActual: "admin" })
  }
})

// Actualizar cupón
router.post("/cupones/editar/:id", verificarAdmin, async (req, res) => {
  try {
    const { codigo, descripcion, descuento, fechaInicio, fechaFin, activo } = req.body
    const pool = await obtenerConexion()

    await pool
      .request()
      .input("id", sql.Int, req.params.id)
      .input("codigo", sql.NVarChar, codigo)
      .input("descripcion", sql.NVarChar, descripcion || null)
      .input("descuento", sql.Decimal(5, 2), descuento)
      .input("fechaInicio", sql.Date, fechaInicio)
      .input("fechaFin", sql.Date, fechaFin)
      .input("activo", sql.Bit, activo ? 1 : 0)
      .query(`
        UPDATE Cupones 
        SET codigo = @codigo, descripcion = @descripcion, porcentaje_descuento = @descuento,
            fecha_inicio = @fechaInicio, fecha_fin = @fechaFin, activo = @activo
        WHERE id_cupon = @id
      `)

    res.redirect("/admin/cupones?mensaje=Cupón actualizado exitosamente")
  } catch (error) {
    console.error(" Error al actualizar cupón:", error)
    res.status(500).render("error", { titulo: "Error", mensaje: "Error al actualizar cupón", paginaActual: "admin" })
  }
})

// Eliminar cupón
router.post("/cupones/eliminar/:id", verificarAdmin, async (req, res) => {
  try {
    const pool = await obtenerConexion()
    await pool.request().input("id", sql.Int, req.params.id).query("DELETE FROM Cupones WHERE id_cupon = @id")

    res.redirect("/admin/cupones?mensaje=Cupón eliminado exitosamente")
  } catch (error) {
    console.error(" Error al eliminar cupón:", error)
    res.status(500).render("error", { titulo: "Error", mensaje: "Error al eliminar cupón", paginaActual: "admin" })
  }
})

// Desactivar cupón
router.post("/cupones/desactivar/:id", verificarAdmin, async (req, res) => {
  try {
    const pool = await obtenerConexion()
    await pool.request().input("id", sql.Int, req.params.id).query("UPDATE Cupones SET activo = 0 WHERE id_cupon = @id")

    res.redirect("/admin/cupones?mensaje=Cupón desactivado exitosamente")
  } catch (error) {
    console.error(" Error al desactivar cupón:", error)
    res.status(500).render("error", { titulo: "Error", mensaje: "Error al desactivar cupón", paginaActual: "admin" })
  }
})

// Activar cupón
router.post("/cupones/activar/:id", verificarAdmin, async (req, res) => {
  try {
    const pool = await obtenerConexion()
    await pool.request().input("id", sql.Int, req.params.id).query("UPDATE Cupones SET activo = 1 WHERE id_cupon = @id")

    res.redirect("/admin/cupones?mensaje=Cupón activado exitosamente")
  } catch (error) {
    console.error(" Error al activar cupón:", error)
    res.status(500).render("error", { titulo: "Error", mensaje: "Error al activar cupón", paginaActual: "admin" })
  }
})

// ========== GESTIÓN DE PEDIDOS ==========

// Listar pedidos
router.get("/pedidos", verificarAdmin, async (req, res) => {
  try {
    const pool = await obtenerConexion()
    const resultado = await pool.request().query(`
      SELECT 
        p.id_pedido as PedidoID,
        p.fecha as FechaPedido,
        p.total as Total,
        p.estado as Estado,
        u.nombre as NombreCliente,
        u.correo as Email
      FROM Pedidos p
      INNER JOIN Usuarios u ON p.id_usuario = u.id_usuario
      ORDER BY p.id_pedido ASC
    `)

    res.render("admin/pedidos/listar", {
      titulo: "Gestión de Pedidos",
      usuario: req.session.usuario,
      pedidos: resultado.recordset,
    })
  } catch (error) {
    console.error(" Error al listar pedidos:", error)
    res.status(500).render("error", { titulo: "Error", mensaje: "Error al cargar pedidos", paginaActual: "admin" })
  }
})

// Ver detalle de pedido
router.get("/pedidos/:id", verificarAdmin, async (req, res) => {
  try {
    const pool = await obtenerConexion()

    const pedido = await pool
      .request()
      .input("id", sql.Int, req.params.id)
      .query(`
        SELECT 
          p.id_pedido as PedidoID,
          p.fecha as FechaPedido,
          p.total as Total,
          p.estado as Estado,
          p.metodo_pago as MetodoPago,
          p.telefono as Telefono,
          p.direccion_envio as DireccionEnvio,
          u.nombre as NombreCliente,
          u.correo as Email,
          c.codigo as CodigoCupon,
          c.porcentaje_descuento * 100 as Descuento
        FROM Pedidos p
        INNER JOIN Usuarios u ON p.id_usuario = u.id_usuario
        LEFT JOIN Cupones c ON p.id_cupon = c.id_cupon
        WHERE p.id_pedido = @id
      `)

    const detalles = await pool
      .request()
      .input("id", sql.Int, req.params.id)
      .query(`
        SELECT 
          dp.cantidad as Cantidad,
          dp.subtotal / dp.cantidad as PrecioUnitario,
          dp.talla as Talla,
          dp.nombre_personalizado as NombrePersonalizado,
          dp.numero_personalizado as NumeroPersonalizado,
          dp.subtotal as Subtotal,
          pr.nombre as NombreProducto
        FROM DetallePedido dp
        INNER JOIN Productos pr ON dp.id_producto = pr.id_producto
        WHERE dp.id_pedido = @id
      `)

    res.render("admin/pedidos/detalle", {
      titulo: "Detalle del Pedido",
      usuario: req.session.usuario,
      pedido: pedido.recordset[0],
      detalles: detalles.recordset,
    })
  } catch (error) {
    console.error(" Error al cargar pedido:", error)
    res.status(500).render("error", { titulo: "Error", mensaje: "Error al cargar pedido", paginaActual: "admin" })
  }
})

// Actualizar estado de pedido
router.post("/pedidos/actualizar-estado/:id", verificarAdmin, async (req, res) => {
  try {
    const { estado } = req.body
    const pool = await obtenerConexion()

    await pool
      .request()
      .input("id", sql.Int, req.params.id)
      .input("estado", sql.NVarChar, estado)
      .query("UPDATE Pedidos SET estado = @estado WHERE id_pedido = @id")

    res.redirect(`/admin/pedidos/${req.params.id}?mensaje=Estado actualizado exitosamente`)
  } catch (error) {
    console.error(" Error al actualizar estado:", error)
    res.status(500).render("error", { titulo: "Error", mensaje: "Error al actualizar estado", paginaActual: "admin" })
  }
})

// ========== GESTIÓN DE NOTICIAS ==========

// Listar noticias
router.get("/noticias", verificarAdmin, async (req, res) => {
  try {
    const pool = await obtenerConexion()
    const resultado = await pool.request().query(`
      SELECT 
        ID_Noticia,
        Titulo,
        Etiqueta,
        Fecha_Publicacion,
        Tiempo_Lectura,
        Estado
      FROM Noticias 
      ORDER BY ID_Noticia DESC
    `)

    res.render("admin/noticias/listar", {
      titulo: "Gestión de Noticias",
      usuario: req.session.usuario,
      noticias: resultado.recordset,
      mensaje: req.query.mensaje || null,
    })
  } catch (error) {
    console.error("Error al listar noticias:", error)
    res.status(500).render("error", { titulo: "Error", mensaje: "Error al cargar noticias", paginaActual: "admin" })
  }
})

// Formulario crear noticia
router.get("/noticias/crear", verificarAdmin, (req, res) => {
  res.render("admin/noticias/crear", {
    titulo: "Crear Noticia",
    usuario: req.session.usuario,
  })
})

// Crear noticia
router.post("/noticias/crear", verificarAdmin, uploadBlog.single("imagen"), async (req, res) => {
  try {
    const { titulo, subtitulo, contenido, tiempo_lectura, etiqueta } = req.body

    const imagenPrincipal = req.file ? `/images/blog/${req.file.filename}` : null

    const pool = await obtenerConexion()

    await pool
      .request()
      .input("titulo", sql.NVarChar, titulo)
      .input("subtitulo", sql.NVarChar, subtitulo || null)
      .input("contenido", sql.NVarChar, contenido)
      .input("tiempo_lectura", sql.NVarChar, tiempo_lectura)
      .input("imagen_principal", sql.NVarChar, imagenPrincipal)
      .input("etiqueta", sql.NVarChar, etiqueta)
      .query(`
        INSERT INTO Noticias (
          Titulo, Subtitulo, Contenido, Tiempo_Lectura, 
          Imagen_Principal, Etiqueta, Fecha_Publicacion, Estado, Fecha_Creacion
        )
        VALUES (
          @titulo, @subtitulo, @contenido, @tiempo_lectura,
          @imagen_principal, @etiqueta, GETDATE(), 1, GETDATE()
        )
      `)

    res.redirect("/admin/noticias?mensaje=Noticia creada exitosamente")
  } catch (error) {
    console.error("Error al crear noticia:", error)
    res.status(500).render("error", { titulo: "Error", mensaje: "Error al crear noticia", paginaActual: "admin" })
  }
})

// Formulario editar noticia
router.get("/noticias/editar/:id", verificarAdmin, async (req, res) => {
  try {
    const pool = await obtenerConexion()
    const resultado = await pool
      .request()
      .input("id", sql.Int, req.params.id)
      .query(`
        SELECT 
          ID_Noticia as NoticiaID, 
          Titulo, 
          Subtitulo, 
          Contenido, 
          Tiempo_Lectura as TiempoLectura, 
          Imagen_Principal as ImagenPrincipal, 
          Etiqueta, 
          Fecha_Publicacion as FechaPublicacion, 
          Estado
        FROM Noticias 
        WHERE ID_Noticia = @id
      `)

    if (resultado.recordset.length === 0) {
      return res
        .status(404)
        .render("error", { titulo: "Error", mensaje: "Noticia no encontrada", paginaActual: "admin" })
    }

    res.render("admin/noticias/editar", {
      titulo: "Editar Noticia",
      usuario: req.session.usuario,
      noticia: resultado.recordset[0],
    })
  } catch (error) {
    console.error("Error al cargar noticia:", error)
    res.status(500).render("error", { titulo: "Error", mensaje: "Error al cargar noticia", paginaActual: "admin" })
  }
})

// Actualizar noticia
router.post("/noticias/editar/:id", verificarAdmin, uploadBlog.single("imagen"), async (req, res) => {
  try {
    const { titulo, subtitulo, contenido, tiempo_lectura, etiqueta, estado } = req.body

    const pool = await obtenerConexion()

    let query = `
      UPDATE Noticias 
      SET Titulo = @titulo, 
          Subtitulo = @subtitulo,
          Contenido = @contenido,
          Tiempo_Lectura = @tiempo_lectura,
          Etiqueta = @etiqueta,
          Estado = @estado
    `

    const request = pool
      .request()
      .input("id", sql.Int, req.params.id)
      .input("titulo", sql.NVarChar, titulo)
      .input("subtitulo", sql.NVarChar, subtitulo || null)
      .input("contenido", sql.NVarChar, contenido)
      .input("tiempo_lectura", sql.NVarChar, tiempo_lectura)
      .input("etiqueta", sql.NVarChar, etiqueta)
      .input("estado", sql.Bit, estado ? 1 : 0)

    if (req.file) {
      const imagenPrincipal = `/images/blog/${req.file.filename}`
      query += `, Imagen_Principal = @imagen_principal`
      request.input("imagen_principal", sql.NVarChar, imagenPrincipal)
    }

    query += ` WHERE ID_Noticia = @id`

    await request.query(query)

    res.redirect("/admin/noticias?mensaje=Noticia actualizada exitosamente")
  } catch (error) {
    console.error("Error al actualizar noticia:", error)
    res.status(500).render("error", { titulo: "Error", mensaje: "Error al actualizar noticia", paginaActual: "admin" })
  }
})

// Eliminar noticia
router.post("/noticias/eliminar/:id", verificarAdmin, async (req, res) => {
  try {
    const pool = await obtenerConexion()
    await pool.request().input("id", sql.Int, req.params.id).query("DELETE FROM Noticias WHERE ID_Noticia = @id")

    res.redirect("/admin/noticias?mensaje=Noticia eliminada exitosamente")
  } catch (error) {
    console.error("Error al eliminar noticia:", error)
    res.status(500).render("error", { titulo: "Error", mensaje: "Error al eliminar noticia", paginaActual: "admin" })
  }
})

// Desactivar noticia
router.post("/noticias/desactivar/:id", verificarAdmin, async (req, res) => {
  try {
    const pool = await obtenerConexion()
    await pool
      .request()
      .input("id", sql.Int, req.params.id)
      .query("UPDATE Noticias SET Estado = 0 WHERE ID_Noticia = @id")

    res.redirect("/admin/noticias?mensaje=Noticia desactivada exitosamente")
  } catch (error) {
    console.error("Error al desactivar noticia:", error)
    res.status(500).render("error", { titulo: "Error", mensaje: "Error al desactivar noticia", paginaActual: "admin" })
  }
})

// Activar noticia
router.post("/noticias/activar/:id", verificarAdmin, async (req, res) => {
  try {
    const pool = await obtenerConexion()
    await pool
      .request()
      .input("id", sql.Int, req.params.id)
      .query("UPDATE Noticias SET Estado = 1 WHERE ID_Noticia = @id")

    res.redirect("/admin/noticias?mensaje=Noticia activada exitosamente")
  } catch (error) {
    console.error("Error al activar noticia:", error)
    res.status(500).render("error", { titulo: "Error", mensaje: "Error al activar noticia", paginaActual: "admin" })
  }
})

module.exports = router
