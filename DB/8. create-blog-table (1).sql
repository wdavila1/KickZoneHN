-- Script para crear la tabla de Blog/Noticias
-- Este script crea la tabla Noticias para el sistema de blog con campos estructurados

USE KICKZONE_HN;
GO

-- Eliminando tabla antigua si existe para recrear con nueva estructura
IF EXISTS (SELECT * FROM sys.tables WHERE name = 'Noticias')
BEGIN
    DROP TABLE Noticias;
    PRINT 'Tabla Noticias antigua eliminada';
END
GO

-- Crear tabla con campos estructurados (sin HTML del admin)
CREATE TABLE Noticias (
    ID_Noticia INT IDENTITY(1,1) PRIMARY KEY,
    Titulo NVARCHAR(200) NOT NULL,
    Fecha DATE NOT NULL DEFAULT GETDATE(),
    Tiempo_Lectura NVARCHAR(50) NOT NULL DEFAULT '5 min',
    Imagen_Principal NVARCHAR(500) NOT NULL,
    Subtitulo NVARCHAR(300),
    Intro_Lead NVARCHAR(1000),
    Seccion1_Titulo NVARCHAR(200),
    Seccion1_Contenido NVARCHAR(MAX),
    Seccion2_Titulo NVARCHAR(200),
    Seccion2_Contenido NVARCHAR(MAX),
    Seccion3_Titulo NVARCHAR(200),
    Seccion3_Contenido NVARCHAR(MAX),
    Seccion4_Titulo NVARCHAR(200),
    Seccion4_Contenido NVARCHAR(MAX),
    Seccion5_Titulo NVARCHAR(200),
    Seccion5_Contenido NVARCHAR(MAX),
    Alerta_Tipo NVARCHAR(50), -- 'info', 'warning', 'success', 'danger'
    Alerta_Contenido NVARCHAR(1000),
    Boton_Texto NVARCHAR(100),
    Boton_Link NVARCHAR(500),
    Estado BIT NOT NULL DEFAULT 1, -- 1 activo, 0 inactivo
    Fecha_Creacion DATETIME NOT NULL DEFAULT GETDATE()
);
PRINT 'Tabla Noticias creada exitosamente con estructura actualizada';
GO

-- Insertar las 3 noticias estáticas con contenido estructurado (sin HTML)
-- Noticia 1: Nuevas Camisas Temporada 2025/26
INSERT INTO Noticias (Titulo, Fecha, Tiempo_Lectura, Imagen_Principal, Subtitulo, Intro_Lead, 
    Seccion1_Titulo, Seccion1_Contenido, Seccion2_Titulo, Seccion2_Contenido, 
    Seccion3_Titulo, Seccion3_Contenido, Seccion4_Titulo, Seccion4_Contenido, 
    Boton_Texto, Boton_Link, Estado)
VALUES 
('Nuevas Camisas Temporada 2025/26', '2025-11-05', '5 min', '/images/camisas2025_2_1.jpg', 
'La Revolución del Diseño llega en 2025',
'La temporada 2025/26 trae consigo una revolución en el diseño de camisas de fútbol. Los equipos más importantes del mundo han presentado sus nuevos kits con innovaciones tecnológicas sin precedentes.',
'Tecnología de Punta',
'Las nuevas camisas cuentan con telas transpirables de última generación que permiten una mejor circulación del aire. Los fabricantes han invertido millones en investigación para crear materiales que mantengan a los jugadores frescos y cómodos durante todo el partido.',
'Diseños Más Audaces',
'Este año los diseños rompen con la tradición. Colores más vibrantes, patrones geométricos innovadores y combinaciones atrevidas caracterizan esta colección. Desde el clásico azul hasta tonos metálicos, hay algo para cada aficionado.',
'Personalización Avanzada',
'En KickZone HN, puedes personalizar cualquiera de estas nuevas camisas con tu nombre y número favorito. Nuestro servicio de personalización premium garantiza que tu camisa sea única y duradera.',
'Disponibilidad en KickZone HN',
'Ya tenemos en stock las colecciones de los principales clubes y selecciones nacionales. Desde la Liga Española hasta las competiciones sudamericanas, encontrarás todo lo que necesitas en nuestro catálogo. No esperes más, ¡consigue tu camisa oficial 2025/26!',
'Ver Colección 2025/26',
'/productos',
1);
PRINT 'Noticia 1 insertada';
GO

-- Noticia 2: Cómo Cuidar tu Camisa de Fútbol
INSERT INTO Noticias (Titulo, Fecha, Tiempo_Lectura, Imagen_Principal, Subtitulo, Intro_Lead, 
    Seccion1_Titulo, Seccion1_Contenido, Seccion2_Titulo, Seccion2_Contenido, 
    Seccion3_Titulo, Seccion3_Contenido, Seccion4_Titulo, Seccion4_Contenido,
    Alerta_Tipo, Alerta_Contenido,
    Boton_Texto, Boton_Link, Estado)
VALUES 
('Cómo Cuidar tu Camisa de Fútbol', '2025-11-05', '7 min', '/images/cuidado.webp',
'Guía Completa para el Cuidado de tus Camisas',
'Tu camisa oficial es una inversión especial. Aprender a cuidarla correctamente garantizará que se mantenga en perfectas condiciones durante muchos años.',
'Lavado de Camisas con Números y Logotipos',
'¡IMPORTANTE! Las camisetas con números o logotipos bordados o estampados en caliente NO deben lavarse en la lavadora. ¡Lávelas a mano! Lavar a mano es el método más seguro para proteger tus personalizaciones. Esto previene que los números y logotipos se desprendan o se dañen.',
'Temperatura y Tiempo de Remojo',
'Evita sumergir en agua hirviendo: No sumerjas la camisa en polvo ni agua hirviendo durante mucho tiempo. El calor extremo puede dañar permanentemente los bordados y estampados. No laves la posición del número ni del logotipo: Al lavar a mano, sé especialmente cuidadoso con estas áreas. Limpia suavemente alrededor de ellas sin frotar directamente sobre los diseños.',
'Secado Correcto',
'Protege el número del sol: No expongas el número o logotipo a la luz solar directa al secar la camiseta. Los rayos UV pueden decolorar los diseños estampados. Seca en dirección opuesta: Cuelga la camisa del revés o secarla en la dirección opuesta ayudará a conservar el número. Permite que se seque completamente al aire libre en un lugar sombreado y bien ventilado.',
'Almacenamiento Apropiado',
'Evita doblar el número: No guardes la camisa doblada sobre el número o logotipo, ya que esto puede causar grietas o desprendimientos. Usa una percha o cuelga en la manga: Se recomienda usar una percha acolchada o colgarla por las mangas para mantener la forma y proteger los diseños. Guarda en un lugar seco, oscuro y fresco.',
'info',
'Consejo de Oro: Para una máxima protección, invierte en una bolsa de almacenamiento especializada para camisas deportivas. Esto protegerá tu camisa del polvo, humedad y luz.',
'Ver Camisas de Calidad',
'/productos',
1);
PRINT 'Noticia 2 insertada';
GO

-- Noticia 3: Apoya a la H con Estilo
INSERT INTO Noticias (Titulo, Fecha, Tiempo_Lectura, Imagen_Principal, Subtitulo, Intro_Lead, 
    Seccion1_Titulo, Seccion1_Contenido, Seccion2_Titulo, Seccion2_Contenido, 
    Seccion3_Titulo, Seccion3_Contenido, Seccion4_Titulo, Seccion4_Contenido,
    Seccion5_Titulo, Seccion5_Contenido,
    Alerta_Tipo, Alerta_Contenido,
    Boton_Texto, Boton_Link, Estado)
VALUES 
('Apoya a la H con Estilo', '2025-11-05', '5 min', '/images/camisas-sele.jpg',
'Viste los Colores Patrios con Orgullo',
'La Selección Nacional de Honduras es más que un equipo, es la representación del orgullo centroamericano. Aprende por qué es importante apoyar a "la H" vistiendo sus colores oficiales.',
'La Historia de Nuestra Selección',
'La Selección Nacional de Honduras ha participado en múltiples copas del mundo, demostrando que pequeño tamaño no significa debilidad. Nuestros jugadores han dejado huella en torneos internacionales, ganándose el respeto de propios y extraños. Cada partido es una oportunidad de demostrar quiénes somos como nación.',
'Los Colores que nos Identifican',
'El azul y la blanca, colores de nuestra bandera, representan nuestras raíces y valores. Cada vez que vestas una camisa de la Selección Nacional, llevas contigo el legado de miles de fanáticos que han apoyado a nuestro equipo a lo largo de los años. Es un símbolo de identidad nacional que trasciende el fútbol.',
'Mucho Más que una Camisa',
'Usar una camisa de la Selección Nacional no es solo seguir moda, es expresar apoyo, es ser parte de una comunidad de millones de aficionados que comparten la misma pasión. Es demostrar que creemos en nuestros jugadores y que los apoyamos sin importar los resultados.',
'La Tienda Oficial',
'En KickZone HN tenemos las camisas oficiales de la Selección Nacional de Honduras en todas sus versiones: local, visitante y especiales. Todas auténticas y de excelente calidad. Además, puedes personalizarlas con tu nombre o el de tu jugador favorito.',
'Próximas Competiciones',
'Con las próximas eliminatorias y torneos en el horizonte, es el momento perfecto para conseguir tu camisa de la Selección Nacional. Sé parte de la afición y demuestra que Honduras está siempre presente en el fútbol mundial.',
'success',
'Mensaje Final: La H no es solo un equipo, es nuestra identidad. ¡Vístela con orgullo!',
'Ver Camisas de la Selección',
'/productos?categoria=2',
1);
PRINT 'Noticia 3 insertada';
GO

PRINT 'Script de creación de tabla Noticias completado exitosamente';
PRINT 'Las 3 noticias estáticas han sido insertadas con contenido estructurado (sin HTML)';
GO
