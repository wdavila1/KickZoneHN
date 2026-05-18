# KickZone HN - Tienda de Camisas de Fútbol

Tienda en línea de camisas de fútbol personalizables

## Requisitos Previos

- Node.js (v14 o superior) INSTALELO
- SQL Server
- npm

## Instalación

1. Clonar el repositorio
2. Instalar dependencias:
\`\`\`bash
npm install
\`\`\`

3. Configurar variables de entorno:
   - Modifiquen el `.env` y configurar las credenciales de la base de datos SQL Server

4. Ejecutar los scripts SQL:

5. Iniciar el servidor:
\`\`\`bash
npm run dev
\`\`\`
node server.js
\`\`\`



6. Abrir en el navegador: `http://localhost:3000`

## Estructura del Proyecto

\`\`\`
kickzone-hn/
├── config/          # Configuración de base de datos
├── middleware/      # Middlewares personalizados
├── routes/          # Rutas de la aplicación
├── views/           # Plantillas EJS
├── public/          # Archivos estáticos
│   ├── css/
│   ├── js/
│   └── images/
└── server.js        # Punto de entrada
\`\`\`

## Tecnologías

- Node.js + Express
- EJS (Motor de plantillas)
- SQL Server
- Bootstrap 5
- Animate CSS
- Font Awesome
