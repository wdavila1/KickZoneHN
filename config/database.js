const sql = require("mssql")
require("dotenv").config()

const config = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  server: process.env.DB_SERVER,
  database: process.env.DB_DATABASE,
  port: Number.parseInt(process.env.DB_PORT),
  options: {
    encrypt: false, // Cambiar a true si uso Azure
    trustServerCertificate: true,
    enableArithAbort: true,
  },
  pool: {
    max: 10,
    min: 0,
    idleTimeoutMillis: 30000,
  },
}

let pool = null

async function obtenerConexion() {
  try {
    if (!pool) {
      pool = await sql.connect(config)
      console.log(" Conexión a SQL Server establecida correctamente")
    }
    return pool
  } catch (error) {
    console.error(" Error al conectar con SQL Server:", error)
    throw error
  }
}

module.exports = {
  obtenerConexion,
  sql,
}
