const bcrypt = require("bcrypt")
const { obtenerConexion, sql } = require("../config/database")

const usuarios = [
  {
    nombre: "admin",
    apellido: null,
    correo: "admin@kickzone.com",
    contrasena: "admin123",
    rol: "admin",
  },
  {
    nombre: "Wilson",
    apellido: null,
    correo: "wilson@kickzone.com",
    contrasena: "123456",
    rol: "cliente",
  },
  {
    nombre: "Angel",
    apellido: null,
    correo: "angel@kickzone.com",
    contrasena: "123456",
    rol: "cliente",
  },
  {
    nombre: "David",
    apellido: null,
    correo: "david@kickzone.com",
    contrasena: "123456",
    rol: "cliente",
  },
  {
    nombre: "Daliberth",
    apellido: null,
    correo: "daliberth@kickzone.com",
    contrasena: "123456",
    rol: "cliente",
  },
]

async function insertarUsuarios() {
  try {
    console.log("Conectando a la base de datos...")
    const pool = await obtenerConexion()

    for (const usuario of usuarios) {
      try {
        // Verificar si el usuario ya existe
        const verificar = await pool
          .request()
          .input("correo", sql.NVarChar, usuario.correo)
          .query("SELECT id_usuario FROM Usuarios WHERE correo = @correo")

        if (verificar.recordset.length > 0) {
          console.log(`❌ El usuario ${usuario.correo} ya existe. Saltando...`)
          continue
        }

        // Hashear la contraseña con bcrypt (mismo método que usamos en la aplicación)
        const contrasenaHasheada = await bcrypt.hash(usuario.contrasena, 10)

        // Insertar el usuario
        await pool
          .request()
          .input("nombre", sql.NVarChar, usuario.nombre)
          .input("apellido", sql.NVarChar, usuario.apellido)
          .input("correo", sql.NVarChar, usuario.correo)
          .input("contrasena", sql.NVarChar, contrasenaHasheada)
          .input("rol", sql.NVarChar, usuario.rol)
          .query(`
            INSERT INTO Usuarios (nombre, apellido, correo, contrasena, rol)
            VALUES (@nombre, @apellido, @correo, @contrasena, @rol)
          `)

        console.log(`✅ Usuario ${usuario.correo} insertado correctamente (contraseña: ${usuario.contrasena})`)
      } catch (error) {
        console.error(`❌ Error al insertar ${usuario.correo}:`, error.message)
      }
    }

    console.log("\n✅ Proceso completado!")
    console.log("\nCredenciales de acceso:")
    console.log("========================")
    console.log("ADMIN:")
    console.log("  Correo: admin@kickzone.com")
    console.log("  Contraseña: admin123")
    console.log("\nCLIENTES:")
    console.log("  wilson@kickzone.com - 123456")
    console.log("  angel@kickzone.com - 123456")
    console.log("  david@kickzone.com - 123456")
    console.log("  daliberth@kickzone.com - 123456")

    process.exit(0)
  } catch (error) {
    console.error("❌ Error general:", error)
    process.exit(1)
  }
}

insertarUsuarios()
