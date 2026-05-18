CREATE DATABASE KICKZONE_HN
GO
USE KICKZONE_HN;
GO
-- TABLA: Usuarios

CREATE TABLE Usuarios (
    id_usuario INT IDENTITY(1,1) PRIMARY KEY,
    nombre NVARCHAR(100) NOT NULL,
    apellido NVARCHAR(100) NULL,
    correo NVARCHAR(100) UNIQUE NOT NULL,
    contrasena NVARCHAR(255) NOT NULL,
    rol NVARCHAR(20) CHECK (rol IN ('admin','cliente')) DEFAULT 'cliente',
    fecha_registro DATETIME DEFAULT GETDATE()
);

-- TABLA: Categorias (Clubes, Selecciones, Retro)

CREATE TABLE Categorias (
    id_categoria INT IDENTITY(1,1) PRIMARY KEY,
    nombre NVARCHAR(70) NOT NULL,
    descripcion TEXT
);

-- TABLA: Subcategorias ´(Para equipos: La Liga, Premier League; Para selecciones: Europa, América, etc.)

CREATE TABLE Subcategorias (
    id_subcategoria INT IDENTITY(1,1) PRIMARY KEY,
    id_categoria INT NOT NULL,
    nombre NVARCHAR(50) NOT NULL,
    descripcion TEXT,
    FOREIGN KEY (id_categoria) REFERENCES Categorias(id_categoria)
);

-- TABLA: Productos
CREATE TABLE Productos (
    id_producto INT IDENTITY(1,1) PRIMARY KEY,
    id_categoria INT NOT NULL,
    id_subcategoria INT NULL,
    nombre NVARCHAR(100) NOT NULL,
    descripcion TEXT,
    precio_base DECIMAL(10,2) NOT NULL,
    disponibilidad BIT DEFAULT 1, -- 1 = disponible, 0 = no disponible
    materiales NVARCHAR(200),
    peso DECIMAL(12,5), -- en lb, normalmente  0.5512 lb...
    anio INT,
    stock INT DEFAULT 0,
    fecha_registro DATETIME DEFAULT GETDATE(),
    FOREIGN KEY (id_categoria) REFERENCES Categorias(id_categoria),
    FOREIGN KEY (id_subcategoria) REFERENCES Subcategorias(id_subcategoria)
);

CREATE TABLE ImagenProducto (
    id_imagen INT IDENTITY(1,1) PRIMARY KEY,
    id_producto INT NOT NULL,
    ruta_imagen VARCHAR(255) NOT NULL, -- aquí se guarda la ruta o nombre del archivo
    descripcion VARCHAR(100),
    FOREIGN KEY (id_producto) REFERENCES Productos(id_producto)
);


-- TABLA: Cupones
CREATE TABLE Cupones (
    id_cupon INT IDENTITY(1,1) PRIMARY KEY,
    codigo NVARCHAR(50) UNIQUE NOT NULL,
    descripcion NVARCHAR(150),
    porcentaje_descuento DECIMAL(5,2) CHECK (porcentaje_descuento BETWEEN 0 AND 100), --ejemplo 0.10, 0.15, 0.20, etc, etc
    fecha_inicio DATE,
    fecha_fin DATE,
    activo BIT DEFAULT 1
);


-- TABLA: Pedidos (Encabezado)

CREATE TABLE Pedidos (
    id_pedido INT IDENTITY(1,1) PRIMARY KEY,
    id_usuario INT NOT NULL,
    id_cupon INT NULL,
    fecha DATETIME DEFAULT GETDATE(),
    total DECIMAL(10,2),
    estado NVARCHAR(30) CHECK (estado IN ('Pendiente', 'Enviado', 'Completado')) DEFAULT 'Pendiente',
    FOREIGN KEY (id_usuario) REFERENCES Usuarios(id_usuario),
    FOREIGN KEY (id_cupon) REFERENCES Cupones(id_cupon)
);

-- TABLA: DetallePedido (Productos dentro de un pedido)

CREATE TABLE DetallePedido (
    id_detalle INT IDENTITY(1,1) PRIMARY KEY,
    id_pedido INT NOT NULL,
    id_producto INT NOT NULL,
    cantidad INT NOT NULL,
    nombre_personalizado NVARCHAR(70) NULL,
    numero_personalizado NVARCHAR(10) NULL,
    talla NVARCHAR(5),
    subtotal DECIMAL(10,2),
    FOREIGN KEY (id_pedido) REFERENCES Pedidos(id_pedido),
    FOREIGN KEY (id_producto) REFERENCES Productos(id_producto)
);