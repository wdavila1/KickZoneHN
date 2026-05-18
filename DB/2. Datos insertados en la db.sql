USE KICKZONE_HN;
GO;

-- ========== CATEGORÍAS ==========
INSERT INTO Categorias (nombre, descripcion)
VALUES
('Clubes', 'Camisas de clubes de fútbol nacionales e internacionales'),
('Selecciones', 'Camisas de selecciones de distintos continentes'),
('Retro', 'Camisas clásicas y ediciones especiales de épocas pasadas');

-- ========== SUBCATEGORÍAS ==========
INSERT INTO Subcategorias (id_categoria, nombre, descripcion)
VALUES
-- Para Clubes
(1, 'La Liga', 'Clubes de España'),
(1, 'Premier League', 'Clubes de Inglaterra'),
(1, 'Liga Nacional de Honduras', 'Clubes de Honduras'),
-- Para Selecciones
(2, 'Europa', 'Selecciones europeas'),
(2, 'América', 'Selecciones del continente americano');

-- ========== PRODUCTOS ==========
INSERT INTO Productos (id_categoria, id_subcategoria, nombre, descripcion, precio_base, disponibilidad, materiales, peso, anio, stock)
VALUES
(1, 1, 'Camisa FC Barcelona 2025', 'Camisa oficial del FC Barcelona temporada 2025, version Champions', 900.00, 1, 'Poliéster reciclado', 0.56, 2025, 20),
(1, 1, 'Camisa Real Madrid 2025', 'Camisa oficial del Real Madrid temporada 2025 version Champions.', 900.00, 1, 'Poliéster', 0.54, 2025, 25),
(1, 2, 'Camisa Manchester City 2025', 'Camisa oficial del Manchester City 2025 version Champions.', 900.00, 1, 'Poliéster', 0.54, 2025, 18),
(1, 3, 'Camisa Olimpia 2025', 'Camisa oficial del Club Olimpia Deportivo.', 900.00, 1, 'Poliéster transpirable', 0.52, 2025, 15),
(1, 3, 'Camisa Motagua 2025', 'Camisa oficial del Motagua 2024.', 900.00, 1, 'Poliéster', 0.33, 2025, 12),
(2, 5, 'Camisa Selección de Honduras 2025', 'Camisa oficial de la Selección Nacional de Honduras.', 900.00, 1, 'Poliéster Dry-Fit', 0.4, 2025, 30),
(2, 5, 'Camisa Selección de Brasil 2025', 'Camisa oficial de Brasil.', 900.00, 1, 'Poliéster', 0.54, 2025, 28),
(2, 4, 'Camisa Selección de Francia 2025', 'Camisa oficial de Francia 2025.', 900.00, 1, 'Poliéster Premium', 0.32, 2025, 20),
(3, NULL, 'Camisa Argentina 1986 Retro', 'Edición conmemorativa del Mundial ganado por Argentina.', 1100.00, 1, 'Algodón y poliéster', 0.58, 1986, 10),
(3, NULL, 'Camisa Real Madrid 2002 Retro', 'Camisa retro usada en la final de Champions 2002.', 1100.00, 1, 'Algodón', 0.57, 2002, 8),
(3, NULL, 'Camisa Barcelona 2005-6 Retro', 'Camisa retro usada en la final de Champions league vrs arsenal', 1100, 1, 'Algodón y poliéster', 0.56, 2005, 10);

--Agregando mas:

INSERT INTO Productos (id_categoria, id_subcategoria, nombre, descripcion, precio_base, disponibilidad, materiales, peso, anio, stock)
VALUES
(1, 1, 'Camisa FC Barcelona 2025 Edición limitada', 'Camiseta de Edición Limitada FC BARCELONA X ED SHEERAN Temporada 2025, version La liga', 950.00, 1, 'Poliéster', 0.56, 2025, 10),
(1, 1, 'Camisa FC Barcelona 2025 2da equipación', 'Camiseta hombre segunda equipación 25/26 FC Barcelona x Kobe Bryant', 900.00, 1, 'Poliéster', 0.56, 2025, 25),
(3, 10, 'Polo modernista del FC Barcelona', 'Polo modernista del FC Barcelona 2024 Retro', 1100.00, 1, 'Poliéster reciclado', 0.56, 2024, 20),
(1, 1, 'Camisa FC Barcelona 2025 3ra equipación', 'Camiseta hombre tercera equipación 25/26 Champions league', 900.00, 1, 'Poliéster', 0.56, 2025, 25),
(3, 10, 'Camisa Barcelona 2014/15 Retro', 'Camisa retro usada en la final de Champions league vrs Juventus', 1100.00, 1, 'Algodón y poliéster', 0.56, 2014, 20),
(3, 22, 'Camisa Sporting CP 2002 Retro', 'Camisa retro del Sporting de Lisboa 2002, temporada donde debutó Cristiano Ronaldo.', 1100.00, 1, 'Poliéster y algodón', 0.55, 2002, 12),
(3, 12, 'Camisa España 2010 Retro', 'Camisa oficial de la Selección Española usada en la final del Mundial 2010 donde se coronaron campeones.', 1100.00, 1, 'Poliéster Dry-Fit', 0.50, 2010, 20),
(3, 11, 'Camisa Manchester United 1998-1999 Retro', 'Camisa del Manchester United usada durante la temporada del triplete (Premier League, FA Cup y Champions League).', 1100.00, 1, 'Poliéster transpirable', 0.56, 1999, 15),
-- SERIE A
(1, 15, 'Camisa AC Milan 2025', 'Camisa oficial del AC Milan temporada 2025, diseño inspirado en su legado histórico.', 900.00, 1, 'Poliéster transpirable', 0.52, 2025, 20),
(1, 15, 'Camisa Inter de Milán 2025', 'Camisa oficial del Inter de Milán temporada 2025.', 900.00, 1, 'Poliéster Dry-Fit', 0.51, 2025, 18),
-- BUNDESLIGA
(1, 16, 'Camisa Bayern Múnich 2025', 'Camisa oficial del Bayern Múnich temporada 2025.', 900.00, 1, 'Poliéster reciclado', 0.53, 2025, 25),
(1, 16, 'Camisa Borussia Dortmund 2025', 'Camisa oficial del Borussia Dortmund temporada 2025.', 900.00, 1, 'Poliéster', 0.52, 2025, 22),
-- LIGUE 1
(1, 17, 'Camisa PSG 2025', 'Camisa oficial del Paris Saint-Germain temporada 2025.', 900.00, 1, 'Poliéster Dry-Fit', 0.54, 2025, 25),
-- LIGA PORTUGUESA
(1, 18, 'Camisa FC Porto 2025', 'Camisa oficial del FC Porto temporada 2025.', 900.00, 1, 'Poliéster', 0.52, 2025, 20),
-- RETRO SERIE A
(3, 19, 'Camisa AC Milan 2007 Retro', 'Camisa usada por el AC Milan en la final de la Champions League 2007 contra Liverpool.', 1100.00, 1, 'Algodón y poliéster', 0.57, 2007, 15),
(3, 19, 'Camisa Inter de Milán 2010 Retro', 'Camisa usada por el Inter en la temporada del triplete (Serie A, Copa Italia, Champions).', 1100.00, 1, 'Algodón y poliéster', 0.56, 2010, 12),
-- RETRO BUNDESLIGA
(3, 20, 'Camisa Bayern Múnich 2013 Retro', 'Camisa conmemorativa del triplete histórico del Bayern en 2013.', 1100.00, 1, 'Algodón Premium', 0.55, 2013, 15),
-- 🔹 RETRO LIGUE 1
(3, 21, 'Camisa PSG 1995 Retro', 'Camisa clásica del Paris Saint-Germain usada en la temporada 1994–95.', 1100.00, 1, 'Algodón y poliéster', 0.54, 1995, 10),
-- RETRO LIGA PORTUGUESA
(3, 22, 'Camisa FC Porto 2004 Retro', 'Camisa usada por el FC Porto campeón de la Champions League 2004 bajo José Mourinho.', 1100.00, 1, 'Poliéster y algodón', 0.56, 2004, 10);



-- ========== IMÁGENES DE PRODUCTOS ==========
INSERT INTO ImagenProducto (id_producto, ruta_imagen, descripcion)
VALUES
(1, '/images/Productos/barcelona2025.jpg', 'Vista frontal'),
(1, '/images/Productos/barcelona2025_2.jpg', 'Vista trasera'),
(1, '/images/Productos/barcelona2025_3.jpg', 'tecera'),
(2, '/images/Productos/realmadrid2025.jpg', 'Vista frontal'),
(2, '/images/Productos/realmadrid2025_2.jpg', 'Vista trasera'),
(2, '/images/Productos/realmadrid2025_3.jpg', 'tecera'),
(3, '/images/Productos/mancity2025.jpg', 'Vista frontal'),
(3, '/images/Productos/mancity2025_2.jpg', 'Vista trasera'),
(4, '/images/Productos/olimpia2025.jpg', 'Vista frontal'),
(4, '/images/Productos/olimpia2025_2.jpg', 'Vista trasera'),
(5, '/images/Productos/motagua2025.jpg', 'Vista frontal'),
(5, '/images/Productos/motagua2025_2.jpg', 'Vista trasera'),
(6, '/images/Productos/honduras2025.jpg', 'Vista frontal'),
(6, '/images/Productos/honduras2025_2.jpg', 'Vista trasera'),
(7, '/images/Productos/brasil2025.jpg', 'Vista frontal'),
(7, '/images/Productos/brasil2025_2.jpg', 'Vista trasera'),
(8, '/images/Productos/francia2025.jpg', 'Vista frontal'),
(8, '/images/Productos/francia2025_2.jpg', 'Vista trasera'),
(9, '/images/Productos/argentina1986.jpg', 'Vista frontal'),
(9, '/images/Productos/argentina1986_2.jpg', 'segunda'),
(9, '/images/Productos/argentina1986_3.jpg', 'tercera'),
(10, '/images/Productos/realmadrid2002.jpg', 'Vista frontal'),
(10, '/images/Productos/realmadrid2002_2.jpg', 'Vista trasera'),
(10, '/images/Productos/realmadrid2002_3.jpg', 'tercera'),
(11, '/images/Productos/barcelona2005.jpg', 'Frontal'),
(11, '/images/Productos/barcelona2005_1.jpg', 'trasera'),
(11, '/images/Productos/barcelona2005_2.jpg', 'tercera'),
(11, '/images/Productos/barcelona2005_3.jpg', 'cuarta');

--Agregando más:

INSERT INTO ImagenProducto (id_producto, ruta_imagen, descripcion)
VALUES
(14, '/images/Productos/barcelona2025ED.webp', 'Vista frontal'),
(14, '/images/Productos/barcelona2025ED2.webp', 'Vista trasera'),
(14, '/images/Productos/barcelona2025ED3.webp', 'tecera'),
(15, '/images/Productos/barcelona2025segunda.webp', 'Vista frontal'),
(15, '/images/Productos/barcelona2025segunda2.webp', 'Vista trasera'),
(15, '/images/Productos/barcelona2025segunda3.webp', 'tecera'),
(15, '/images/Productos/barcelona2025segunda4.webp', 'cuarta'),
(16, '/images/Productos/barcelonaretro2024.webp', 'Vista frontal'),
(16, '/images/Productos/barcelonaretro20242.webp', 'Vista trasera'),
(16, '/images/Productos/barcelonaretro20243.webp', 'tecera'),
(16, '/images/Productos/barcelonaretro20244.webp', 'cuarta'),
(17, '/images/Productos/barcelona2025tercera.jpg', 'Vista frontal'),
(17, '/images/Productos/barcelona2025tercera_2.jpg', 'Vista trasera'),
(17, '/images/Productos/barcelona2025tercera_3.jpg', 'tecera'),
(18, '/images/Productos/barcelona2015.jpg', 'Vista frontal'),
(18, '/images/Productos/barcelona20152.jpg', 'Vista trasera'),
(18, '/images/Productos/barcelona20153.jpg', 'tecera'),
(18, '/images/Productos/barcelona20154.jpg', 'cuarta'),

(19, '/images/Productos/sporting2002.webp', 'Vista frontal'),
(19, '/images/Productos/sporting2002_2.webp', 'Vista trasera'),
(19, '/images/Productos/sporting2002_3.jpg', 'Tercera'),
(19, '/images/Productos/sporting2002_4.jpg', 'Tercera'),
(20, '/images/Productos/espana2010.jpg', 'Vista frontal'),
(20, '/images/Productos/espana2010_2.jpg', 'Vista trasera'),
(20, '/images/Productos/espana2010_3.jpg', 'Tercera'),

(21, '/images/Productos/manunited1999.webp', 'Vista frontal'),
(21, '/images/Productos/manunited1999_2.webp', 'Vista trasera'),
(21, '/images/Productos/manunited1999_3.webp', 'Tercera'),
(21, '/images/Productos/manunited1999_4.jpg', 'Cuarta'),
-- SERIE A
(22, '/images/Productos/acmilan2025.webp', 'Vista frontal'),
(22, '/images/Productos/acmilan2025_2.webp', 'Vista trasera'),
(22, '/images/Productos/acmilan2025_3.webp', 'tercera'),
(22, '/images/Productos/acmilan2025_4.jpg', 'cuarta'),

(23, '/images/Productos/inter2025.webp', 'Vista frontal'),
(23, '/images/Productos/inter2025_2.webp', 'Vista trasera'),
(23, '/images/Productos/inter2025_3.webp', '3'),
(23, '/images/Productos/inter2025_4.webp', '4'),
-- BUNDESLIGA
(24, '/images/Productos/bayern2025.jpg', 'Vista frontal'),
(24, '/images/Productos/bayern2025_2.jpg', 'Vista trasera'),
(24, '/images/Productos/bayern2025_3.jpg', '3'),

(25, '/images/Productos/dortmund2025.jpg', 'Vista frontal'),
(25, '/images/Productos/dortmund2025_2.jpg', 'Vista trasera'),
(25, '/images/Productos/dortmund2025_3.jpg', 'Vista 3'),
(25, '/images/Productos/dortmund2025_4.jpg', 'Vista 4'),
-- LIGUE 1
(26, '/images/Productos/psg2025.jpg', 'Vista frontal'),
(26, '/images/Productos/psg2025_2.jpg', 'Vista trasera'),
(26, '/images/Productos/psg2025_3.jpg', 'Vista 3'),
(26, '/images/Productos/psg2025_4.jpg', 'Vista 4'),
-- LIGA PORTUGUESA
(27, '/images/Productos/porto2025.webp', 'Vista frontal'),
(27, '/images/Productos/porto2025_2.webp', 'Vista trasera'),
(27, '/images/Productos/porto2025_3.webp', 'Vista 3'),
(27, '/images/Productos/porto2025_4.webp', 'Vista 4'),

-- SERIE A RETRO
(28, '/images/Productos/acmilan2007.webp', 'Vista frontal'),
(28, '/images/Productos/acmilan2007_2.webp', 'Vista trasera'),
(28, '/images/Productos/acmilan2007_3.webp', 'Vista 3'),
(28, '/images/Productos/acmilan2007_4.jpg', 'Vista 4'),

(29, '/images/Productos/inter2010.webp', 'Vista frontal'),
(29, '/images/Productos/inter2010_2.webp', 'Vista trasera'),
(29, '/images/Productos/inter2010_3.webp', 'Vista 3'),
(29, '/images/Productos/inter2010_4.jpg', 'Vista 4'),
-- BUNDESLIGA RETRO
(30, '/images/Productos/bayern2013.jpg', 'Vista frontal'),
(30, '/images/Productos/bayern2013_2.jpg', 'Vista trasera'),
(30, '/images/Productos/bayern2013_3.jpg', 'Vista 3'),
(30, '/images/Productos/bayern2013_4.jpg', 'Vista 4'),

-- LIGUE 1 RETRO
(31, '/images/Productos/psg1995.webp', 'Vista frontal'),
(31, '/images/Productos/psg1995_2.webp', 'Vista trasera'),
(31, '/images/Productos/psg1995_3.webp', 'Vista 3'),
(31, '/images/Productos/psg1995_4.webp', 'Vista 4'),

-- LIGA PORTUGUESA RETRO
(32, '/images/Productos/porto2004.webp', 'Vista frontal'),
(32, '/images/Productos/porto2004_2.webp', 'Vista trasera'),
(32, '/images/Productos/porto2004_2.webp', 'Vista 3'),
(32, '/images/Productos/porto2004_4.jpeg', 'Vista 4');

--------------------------------------------------------------------------------------------------------------------------------------------------

-- ========== CUPONES ==========
INSERT INTO Cupones (codigo, descripcion, porcentaje_descuento, fecha_inicio, fecha_fin, activo)
VALUES
('GOAL10', 'Descuento del 10% en cualquier compra', 0.10, '2025-01-01', '2025-12-31', 1),
('RETRO20', '20% de descuento en camisas retro', 0.20, '2025-02-01', '2025-12-31', 1),
('HN15', '15% de descuento en productos hondureños', 0.15, '2025-03-01', '2025-12-31', 1);

-- ========== PEDIDOS ==========
INSERT INTO Pedidos (id_usuario, id_cupon, total, estado)
VALUES
(2, 1, 1620.00, 'Completado'),
(3, NULL, 900.00, 'Pendiente');

-- ========== DETALLE DE PEDIDOS ==========
INSERT INTO DetallePedido (id_pedido, id_producto, cantidad, nombre_personalizado, numero_personalizado, talla, subtotal)
VALUES
(1, 4, 1, 'CARLOS', '10', 'M', 900.00),
(1, 9, 1, NULL, NULL, 'L', 720.00), -- con cupón del 20%
(2, 2, 1, 'ANDREA', '7', 'S', 900.00);

