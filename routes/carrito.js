const express = require("express")
const router = express.Router()
const { verificarAutenticacion } = require("../middleware/autenticacion")
const { obtenerConexion, sql } = require("../config/database")

// Ver carrito
router.get("/", verificarAutenticacion, async (req, res) => {
  try {
    const carrito = req.session.carrito || []
    const itemsCarrito = []
    let subtotal = 0

    if (carrito.length > 0) {
      const pool = await obtenerConexion()

      // Obtener información completa de cada producto en el carrito
      for (const item of carrito) {
        const resultado = await pool
          .request()
          .input("id", sql.Int, item.productoId)
          .query(`
            SELECT 
              p.id_producto,
              p.nombre,
              p.precio_base,
              p.stock,
              (SELECT TOP 1 ruta_imagen FROM ImagenProducto WHERE id_producto = p.id_producto) as imagen_principal
            FROM Productos p
            WHERE p.id_producto = @id
          `)

        if (resultado.recordset.length > 0) {
          const producto = resultado.recordset[0]
          const cargoPersonalizacion = item.esPersonalizado ? 80 : 0
          const precioConPersonalizacion = producto.precio_base + cargoPersonalizacion
          const itemTotal = precioConPersonalizacion * item.cantidad

          itemsCarrito.push({
            productoId: producto.id_producto,
            nombre: producto.nombre,
            precio: producto.precio_base,
            cargoPersonalizacion: cargoPersonalizacion,
            precioTotal: precioConPersonalizacion,
            cantidad: item.cantidad,
            talla: item.talla,
            nombrePersonalizado: item.nombrePersonalizado || null,
            numeroPersonalizado: item.numeroPersonalizado || null,
            esPersonalizado: item.esPersonalizado,
            imagen: producto.imagen_principal,
            stock: producto.stock,
            total: itemTotal,
          })

          subtotal += itemTotal
        }
      }
    }

    res.render("carrito/ver", {
      titulo: "Mi Carrito - KickZone HN",
      paginaActual: "carrito",
      items: itemsCarrito,
      subtotal: subtotal,
      envio: subtotal >= 800 ? 0 : 100,
      total: subtotal >= 800 ? subtotal : subtotal + 100,
    })
  } catch (error) {
    console.error("Error al cargar el carrito:", error)
    res.status(500).render("error", {
      titulo: "Error",
      paginaActual: "carrito",
      mensaje: "Error al cargar el carrito. Por favor intenta nuevamente.",
    })
  }
})

// Agregar producto al carrito
router.post("/agregar", verificarAutenticacion, async (req, res) => {
  try {
    const { productoId, talla, nombrePersonalizado, numeroPersonalizado, cantidad } = req.body

    if (!talla) {
      return res.redirect(`/productos/${productoId}?error=Debes seleccionar una talla`)
    }

    const pool = await obtenerConexion()
    const producto = await pool
      .request()
      .input("id", sql.Int, Number.parseInt(productoId))
      .query("SELECT stock, precio_base FROM Productos WHERE id_producto = @id")

    if (producto.recordset.length === 0) {
      return res.redirect("/productos?error=Producto no encontrado")
    }

    if (producto.recordset[0].stock < Number.parseInt(cantidad)) {
      return res.redirect(`/productos/${productoId}?error=Stock insuficiente`)
    }

    if (!req.session.carrito) {
      req.session.carrito = []
    }

    const esPersonalizado = nombrePersonalizado || numeroPersonalizado
    const precioBase = producto.recordset[0].precio_base
    const cargoPersonalizacion = esPersonalizado ? 80 : 0

    const itemExistente = req.session.carrito.find(
      (item) =>
        item.productoId === Number.parseInt(productoId) &&
        item.talla === talla &&
        item.nombrePersonalizado === (nombrePersonalizado || null) &&
        item.numeroPersonalizado === (numeroPersonalizado ? Number.parseInt(numeroPersonalizado) : null),
    )

    if (itemExistente) {
      itemExistente.cantidad += Number.parseInt(cantidad)
    } else {
      req.session.carrito.push({
        productoId: Number.parseInt(productoId),
        talla: talla,
        nombrePersonalizado: nombrePersonalizado || null,
        numeroPersonalizado: numeroPersonalizado ? Number.parseInt(numeroPersonalizado) : null,
        cantidad: Number.parseInt(cantidad),
        esPersonalizado: esPersonalizado,
        cargoPersonalizacion: cargoPersonalizacion,
      })
    }

    res.redirect("/carrito?mensaje=Producto agregado al carrito")
  } catch (error) {
    console.error(" Error al agregar al carrito:", error)
    res.redirect(`/productos/${req.body.productoId}?error=Error al agregar al carrito`)
  }
})

// Comprar ahora (agregar al carrito y redirigir al checkout)
router.post("/comprar-ahora", verificarAutenticacion, async (req, res) => {
  try {
    const { productoId, talla, nombrePersonalizado, numeroPersonalizado, cantidad } = req.body

    if (!talla) {
      return res.redirect(`/productos/${productoId}?error=Debes seleccionar una talla`)
    }

    const pool = await obtenerConexion()
    const producto = await pool
      .request()
      .input("id", sql.Int, Number.parseInt(productoId))
      .query("SELECT stock FROM Productos WHERE id_producto = @id")

    if (producto.recordset.length === 0) {
      return res.redirect("/productos?error=Producto no encontrado")
    }

    if (producto.recordset[0].stock < Number.parseInt(cantidad)) {
      return res.redirect(`/productos/${productoId}?error=Stock insuficiente`)
    }

    if (!req.session.carrito) {
      req.session.carrito = []
    }

    const esPersonalizado = nombrePersonalizado || numeroPersonalizado
    const cargoPersonalizacion = esPersonalizado ? 80 : 0

    req.session.carrito = [
      {
        productoId: Number.parseInt(productoId),
        talla: talla,
        nombrePersonalizado: nombrePersonalizado || null,
        numeroPersonalizado: numeroPersonalizado ? Number.parseInt(numeroPersonalizado) : null,
        cantidad: Number.parseInt(cantidad),
        esPersonalizado: esPersonalizado,
        cargoPersonalizacion: cargoPersonalizacion,
      },
    ]

    res.redirect("/carrito/checkout")
  } catch (error) {
    console.error(" Error en comprar ahora:", error)
    res.redirect(`/productos/${req.body.productoId}?error=Error al procesar la compra`)
  }
})

// Actualizar cantidad de un item
router.post("/actualizar", verificarAutenticacion, (req, res) => {
  try {
    const { productoId, talla, nombrePersonalizado, numeroPersonalizado, cantidad } = req.body

    if (!req.session.carrito) {
      return res.redirect("/carrito")
    }

    const item = req.session.carrito.find(
      (item) =>
        item.productoId === Number.parseInt(productoId) &&
        item.talla === talla &&
        item.nombrePersonalizado === (nombrePersonalizado || null) &&
        item.numeroPersonalizado === (numeroPersonalizado ? Number.parseInt(numeroPersonalizado) : null),
    )

    if (item) {
      item.cantidad = Number.parseInt(cantidad)

      if (item.cantidad <= 0) {
        req.session.carrito = req.session.carrito.filter((i) => i !== item)
      }
    }

    res.redirect("/carrito")
  } catch (error) {
    console.error(" Error al actualizar carrito:", error)
    res.redirect("/carrito?error=Error al actualizar el carrito")
  }
})

// Eliminar item del carrito
router.post("/eliminar", verificarAutenticacion, (req, res) => {
  try {
    const { productoId, talla, nombrePersonalizado, numeroPersonalizado } = req.body

    if (!req.session.carrito) {
      return res.redirect("/carrito")
    }

    req.session.carrito = req.session.carrito.filter(
      (item) =>
        !(
          item.productoId === Number.parseInt(productoId) &&
          item.talla === talla &&
          item.nombrePersonalizado === (nombrePersonalizado || null) &&
          item.numeroPersonalizado === (numeroPersonalizado ? Number.parseInt(numeroPersonalizado) : null)
        ),
    )

    res.redirect("/carrito?mensaje=Producto eliminado del carrito")
  } catch (error) {
    console.error(" Error al eliminar del carrito:", error)
    res.redirect("/carrito?error=Error al eliminar del carrito")
  }
})

// Vaciar carrito
router.post("/vaciar", verificarAutenticacion, (req, res) => {
  try {
    req.session.carrito = []
    res.redirect("/carrito?mensaje=Carrito vaciado")
  } catch (error) {
    console.error(" Error al vaciar carrito:", error)
    res.redirect("/carrito?error=Error al vaciar el carrito")
  }
})

// Aplicar cupón
router.post("/aplicar-cupon", verificarAutenticacion, async (req, res) => {
  try {
    const { codigoCupon } = req.body

    if (!codigoCupon) {
      return res.redirect("/carrito/checkout?error=Ingresa un código de cupón")
    }

    const pool = await obtenerConexion()

    const cupon = await pool
      .request()
      .input("codigo", sql.VarChar, codigoCupon.toUpperCase())
      .query(`
        SELECT id_cupon, codigo, porcentaje_descuento, fecha_fin
        FROM Cupones
        WHERE codigo = @codigo AND activo = 1 AND fecha_fin >= GETDATE()
      `)

    if (cupon.recordset.length === 0) {
      return res.redirect("/carrito/checkout?error=Cupón inválido o expirado")
    }

    req.session.cuponAplicado = {
      id_cupon: cupon.recordset[0].id_cupon,
      codigo: cupon.recordset[0].codigo,
      porcentaje_descuento: cupon.recordset[0].porcentaje_descuento,
      fecha_fin: cupon.recordset[0].fecha_fin,
    }

    res.redirect("/carrito/checkout?mensaje=Cupón aplicado exitosamente")
  } catch (error) {
    console.error(" Error al aplicar cupón:", error)
    res.redirect("/carrito/checkout?error=Error al aplicar el cupón")
  }
})

// Página de checkout
router.get("/checkout", verificarAutenticacion, async (req, res) => {
  try {
    const carrito = req.session.carrito || []

    if (carrito.length === 0) {
      return res.redirect("/carrito?error=Tu carrito está vacío")
    }

    const pool = await obtenerConexion()
    const itemsCarrito = []
    let subtotal = 0

    for (const item of carrito) {
      const resultado = await pool
        .request()
        .input("id", sql.Int, item.productoId)
        .query(`
          SELECT 
            p.id_producto,
            p.nombre,
            p.precio_base,
            p.stock,
            (SELECT TOP 1 ruta_imagen FROM ImagenProducto WHERE id_producto = p.id_producto) as imagen_principal
          FROM Productos p
          WHERE p.id_producto = @id
        `)

      if (resultado.recordset.length > 0) {
        const producto = resultado.recordset[0]
        const cargoPersonalizacion = item.esPersonalizado ? 80 : 0
        const precioConPersonalizacion = producto.precio_base + cargoPersonalizacion
        const itemTotal = precioConPersonalizacion * item.cantidad

        itemsCarrito.push({
          productoId: producto.id_producto,
          nombre: producto.nombre,
          precio: producto.precio_base,
          cargoPersonalizacion: cargoPersonalizacion,
          precioTotal: precioConPersonalizacion,
          cantidad: item.cantidad,
          talla: item.talla,
          nombrePersonalizado: item.nombrePersonalizado || null,
          numeroPersonalizado: item.numeroPersonalizado || null,
          esPersonalizado: item.esPersonalizado,
          imagen: producto.imagen_principal,
          stock: producto.stock,
          total: itemTotal,
        })

        subtotal += itemTotal
      }
    }

    let descuento = 0
    const cuponAplicado = req.session.cuponAplicado || null

    if (cuponAplicado) {
      descuento = subtotal * cuponAplicado.porcentaje_descuento
    }

    const envio = subtotal >= 800 ? 0 : 100
    const total = subtotal - descuento + envio

    res.render("carrito/checkout", {
      titulo: "Checkout - KickZone HN",
      paginaActual: "carrito",
      items: itemsCarrito,
      subtotal: subtotal,
      envio: envio,
      descuento: descuento,
      total: total,
      cuponAplicado: cuponAplicado,
      mensaje: req.query.mensaje || null,
      error: req.query.error || null,
    })
  } catch (error) {
    console.error(" Error al cargar checkout:", error)
    res.status(500).render("error", {
      titulo: "Error",
      paginaActual: "carrito",
      mensaje: "Error al cargar el checkout. Por favor intenta nuevamente.",
    })
  }
})

// Procesar pedido
router.post("/procesar-pedido", verificarAutenticacion, async (req, res) => {
  try {
    const { nombre, telefono, direccion, ciudad, correo, metodoPago, notas } = req.body

    const carrito = req.session.carrito || []

    if (carrito.length === 0) {
      return res.redirect("/carrito?error=Tu carrito está vacío")
    }

    const pool = await obtenerConexion()
    const transaction = pool.transaction()

    await transaction.begin()

    try {
      let subtotal = 0
      const itemsCarrito = []

      for (const item of carrito) {
        const producto = await transaction
          .request()
          .input("id", sql.Int, item.productoId)
          .query("SELECT id_producto, nombre, precio_base, stock FROM Productos WHERE id_producto = @id")

        if (producto.recordset.length === 0) {
          throw new Error(`Producto ${item.productoId} no encontrado`)
        }

        const prod = producto.recordset[0]

        if (prod.stock < item.cantidad) {
          throw new Error(`Stock insuficiente para ${prod.nombre}`)
        }

        const cargoPersonalizacion = item.esPersonalizado ? 80 : 0
        const precioConPersonalizacion = prod.precio_base + cargoPersonalizacion
        const itemTotal = precioConPersonalizacion * item.cantidad
        subtotal += itemTotal

        itemsCarrito.push({
          productoId: prod.id_producto,
          nombre: prod.nombre,
          precio: precioConPersonalizacion,
          cantidad: item.cantidad,
          talla: item.talla,
          nombrePersonalizado: item.nombrePersonalizado,
          numeroPersonalizado: item.numeroPersonalizado,
          total: itemTotal,
        })
      }

      let cuponId = null
      let descuento = 0

      if (req.session.cuponAplicado) {
        cuponId = req.session.cuponAplicado.id_cupon
        descuento = subtotal * req.session.cuponAplicado.porcentaje_descuento
      }

      const envio = subtotal >= 800 ? 0 : 100
      const total = subtotal - descuento + envio

      const pedido = await transaction
        .request()
        .input("usuarioId", sql.Int, req.session.usuario.id)
        .input("total", sql.Decimal(10, 2), total)
        .input("estado", sql.VarChar, "Pendiente")
        .input("cuponId", sql.Int, cuponId)
        .input("metodoPago", sql.VarChar, metodoPago)
        .input("telefono", sql.VarChar, telefono)
        .input("direccionEnvio", sql.NVarChar, direccion)
        .query(`
          INSERT INTO Pedidos (id_usuario, total, estado, id_cupon, metodo_pago, telefono, direccion_envio, fecha)
          OUTPUT INSERTED.id_pedido
          VALUES (@usuarioId, @total, @estado, @cuponId, @metodoPago, @telefono, @direccionEnvio, GETDATE())
        `)

      const pedidoId = pedido.recordset[0].id_pedido

      for (const item of itemsCarrito) {
        const subtotalItem = item.precio * item.cantidad

        await transaction
          .request()
          .input("pedidoId", sql.Int, pedidoId)
          .input("productoId", sql.Int, item.productoId)
          .input("cantidad", sql.Int, item.cantidad)
          .input("subtotal", sql.Decimal(10, 2), subtotalItem)
          .input("talla", sql.VarChar, item.talla)
          .input("nombrePersonalizado", sql.VarChar, item.nombrePersonalizado)
          .input(
            "numeroPersonalizado",
            sql.VarChar,
            item.numeroPersonalizado ? item.numeroPersonalizado.toString() : null,
          )
          .query(`
            INSERT INTO DetallePedido (id_pedido, id_producto, cantidad, nombre_personalizado, numero_personalizado, talla, subtotal)
            VALUES (@pedidoId, @productoId, @cantidad, @nombrePersonalizado, @numeroPersonalizado, @talla, @subtotal)
          `)

        await transaction
          .request()
          .input("productoId", sql.Int, item.productoId)
          .input("cantidad", sql.Int, item.cantidad)
          .query("UPDATE Productos SET stock = stock - @cantidad WHERE id_producto = @productoId")
      }

      await transaction.commit()

      req.session.carrito = []
      req.session.cuponAplicado = null

      res.redirect(`/carrito/confirmacion/${pedidoId}`)
    } catch (error) {
      await transaction.rollback()
      throw error
    }
  } catch (error) {
    console.error(" Error al procesar pedido:", error)
    res.redirect("/carrito/checkout?error=" + encodeURIComponent(error.message || "Error al procesar el pedido"))
  }
})

// Página de confirmación
router.get("/confirmacion/:pedidoId", verificarAutenticacion, async (req, res) => {
  try {
    const { pedidoId } = req.params
    const pool = await obtenerConexion()

    const pedido = await pool
      .request()
      .input("pedidoId", sql.Int, Number.parseInt(pedidoId))
      .input("usuarioId", sql.Int, req.session.usuario.id)
      .query(`
        SELECT 
          p.id_pedido,
          p.total,
          p.estado,
          p.fecha,
          c.codigo as codigo_cupon,
          c.porcentaje_descuento
        FROM Pedidos p
        LEFT JOIN Cupones c ON p.id_cupon = c.id_cupon
        WHERE p.id_pedido = @pedidoId AND p.id_usuario = @usuarioId
      `)

    if (pedido.recordset.length === 0) {
      return res.redirect("/productos?error=Pedido no encontrado")
    }

    const detalles = await pool
      .request()
      .input("pedidoId", sql.Int, Number.parseInt(pedidoId))
      .query(`
        SELECT 
          dp.*,
          pr.nombre as producto_nombre,
          (SELECT TOP 1 ruta_imagen FROM ImagenProducto WHERE id_producto = pr.id_producto) as imagen_producto
        FROM DetallePedido dp
        INNER JOIN Productos pr ON dp.id_producto = pr.id_producto
        WHERE dp.id_pedido = @pedidoId
      `)

    res.render("carrito/confirmacion", {
      titulo: "Pedido Confirmado - KickZone HN",
      paginaActual: "carrito",
      pedido: pedido.recordset[0],
      detalles: detalles.recordset,
    })
  } catch (error) {
    console.error(" Error al cargar confirmación:", error)
    res.status(500).render("error", {
      titulo: "Error",
      paginaActual: "carrito",
      mensaje: "Error al cargar la confirmación. Por favor intenta nuevamente.",
    })
  }
})

// Customer orders page to track all orders
router.get("/mis-pedidos", verificarAutenticacion, async (req, res) => {
  try {
    const pool = await obtenerConexion()

    const pedidos = await pool
      .request()
      .input("usuarioId", sql.Int, req.session.usuario.id)
      .query(`
        SELECT 
          p.id_pedido,
          p.total,
          p.estado,
          p.fecha,
          p.metodo_pago,
          (SELECT COUNT(*) FROM DetallePedido WHERE id_pedido = p.id_pedido) as cantidad_items
        FROM Pedidos p
        WHERE p.id_usuario = @usuarioId
        ORDER BY p.fecha DESC
      `)

    res.render("carrito/mis-pedidos", {
      titulo: "Mis Pedidos - KickZone HN",
      paginaActual: "mis-pedidos",
      pedidos: pedidos.recordset,
    })
  } catch (error) {
    console.error(" Error al cargar pedidos del cliente:", error)
    res.status(500).render("error", {
      titulo: "Error",
      paginaActual: "carrito",
      mensaje: "Error al cargar tus pedidos. Por favor intenta nuevamente.",
    })
  }
})

// Customer order detail page
router.get("/pedido/:pedidoId", verificarAutenticacion, async (req, res) => {
  try {
    const { pedidoId } = req.params
    const pool = await obtenerConexion()

    const pedido = await pool
      .request()
      .input("pedidoId", sql.Int, Number.parseInt(pedidoId))
      .input("usuarioId", sql.Int, req.session.usuario.id)
      .query(`
        SELECT 
          p.id_pedido,
          p.total,
          p.estado,
          p.fecha,
          p.metodo_pago,
          p.telefono,
          p.direccion_envio,
          c.codigo as codigo_cupon,
          c.porcentaje_descuento
        FROM Pedidos p
        LEFT JOIN Cupones c ON p.id_cupon = c.id_cupon
        WHERE p.id_pedido = @pedidoId AND p.id_usuario = @usuarioId
      `)

    if (pedido.recordset.length === 0) {
      return res.redirect("/carrito/mis-pedidos?error=Pedido no encontrado")
    }

    const detalles = await pool
      .request()
      .input("pedidoId", sql.Int, Number.parseInt(pedidoId))
      .query(`
        SELECT 
          dp.cantidad,
          dp.subtotal,
          dp.talla,
          dp.nombre_personalizado,
          dp.numero_personalizado,
          pr.nombre as producto_nombre,
          pr.precio_base,
          (SELECT TOP 1 ruta_imagen FROM ImagenProducto WHERE id_producto = pr.id_producto) as imagen_producto
        FROM DetallePedido dp
        INNER JOIN Productos pr ON dp.id_producto = pr.id_producto
        WHERE dp.id_pedido = @pedidoId
      `)

    res.render("carrito/detalle-pedido", {
      titulo: "Detalle del Pedido - KickZone HN",
      paginaActual: "mis-pedidos",
      pedido: pedido.recordset[0],
      detalles: detalles.recordset,
    })
  } catch (error) {
    console.error(" Error al cargar detalle del pedido:", error)
    res.status(500).render("error", {
      titulo: "Error",
      paginaActual: "carrito",
      mensaje: "Error al cargar el detalle del pedido. Por favor intenta nuevamente.",
    })
  }
})

module.exports = router
