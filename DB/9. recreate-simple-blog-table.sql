-- Script para recrear la tabla de Noticias simplificada
-- Solo campos esenciales: Título, Subtítulo, Contenido, Tiempo de Lectura, Imagen, Etiqueta, Fecha

USE KICKZONE_HN;
GO

-- Eliminar tabla antigua si existe
IF EXISTS (SELECT * FROM sys.tables WHERE name = 'Noticias')
BEGIN
    DROP TABLE Noticias;
    PRINT 'Tabla Noticias antigua eliminada';
END
GO

-- Crear tabla simplificada
CREATE TABLE Noticias (
    ID_Noticia INT IDENTITY(1,1) PRIMARY KEY,
    Titulo NVARCHAR(200) NOT NULL,
    Subtitulo NVARCHAR(300),
    Contenido NVARCHAR(MAX) NOT NULL,
    Tiempo_Lectura NVARCHAR(50) NOT NULL DEFAULT '5 min',
    Imagen_Principal NVARCHAR(500),
    Etiqueta NVARCHAR(50) NOT NULL DEFAULT 'informacion', -- informacion, exito, advertencia, peligro
    Fecha_Publicacion DATE NOT NULL DEFAULT GETDATE(),
    Estado BIT NOT NULL DEFAULT 1, -- 1 activo, 0 inactivo
    Fecha_Creacion DATETIME NOT NULL DEFAULT GETDATE()
);
PRINT 'Tabla Noticias creada exitosamente con estructura simplificada';
GO

-- Insertar las 3 noticias estáticas existentes con la estructura simplificada
INSERT INTO Noticias (Titulo, Subtitulo, Contenido, Tiempo_Lectura, Imagen_Principal, Etiqueta, Fecha_Publicacion, Estado)
VALUES 
(
    'Nuevas Camisas Temporada 2025/26',
    'La Revolución del Diseño llega en 2025',
    'La temporada 2025/26 trae consigo una revolución en el diseño de camisas de fútbol. Los equipos más importantes del mundo han presentado sus nuevos kits con innovaciones tecnológicas sin precedentes.

Las nuevas camisas cuentan con telas transpirables de última generación que permiten una mejor circulación del aire. Los fabricantes han invertido millones en investigación para crear materiales que mantengan a los jugadores frescos y cómodos durante todo el partido.

Este año los diseños rompen con la tradición. Colores más vibrantes, patrones geométricos innovadores y combinaciones atrevidas caracterizan esta colección. Desde el clásico azul hasta tonos metálicos, hay algo para cada aficionado.

En KickZone HN, puedes personalizar cualquiera de estas nuevas camisas con tu nombre y número favorito. Nuestro servicio de personalización premium garantiza que tu camisa sea única y duradera.

Ya tenemos en stock las colecciones de los principales clubes y selecciones nacionales. Desde la Liga Española hasta las competiciones sudamericanas, encontrarás todo lo que necesitas en nuestro catálogo. No esperes más, ¡consigue tu camisa oficial 2025/26!',
    '5 min',
    '/images/camisas2025_2_1.jpg',
    'informacion',
    '2025-01-15',
    1
),
(
    'Cómo Cuidar tu Camisa de Fútbol',
    'Guía Completa para el Cuidado de tus Camisas',
    'Tu camisa oficial es una inversión especial. Aprender a cuidarla correctamente garantizará que se mantenga en perfectas condiciones durante muchos años.

¡IMPORTANTE! Las camisetas con números o logotipos bordados o estampados en caliente NO deben lavarse en la lavadora. ¡Lávelas a mano! Lavar a mano es el método más seguro para proteger tus personalizaciones. Esto previene que los números y logotipos se desprendan o se dañen.

Evita sumergir en agua hirviendo: No sumerjas la camisa en polvo ni agua hirviendo durante mucho tiempo. El calor extremo puede dañar permanentemente los bordados y estampados. No laves la posición del número ni del logotipo: Al lavar a mano, sé especialmente cuidadoso con estas áreas. Limpia suavemente alrededor de ellas sin frotar directamente sobre los diseños.

Protege el número del sol: No expongas el número o logotipo a la luz solar directa al secar la camiseta. Los rayos UV pueden decolorar los diseños estampados. Seca en dirección opuesta: Cuelga la camisa del revés o secarla en la dirección opuesta ayudará a conservar el número.

Evita doblar el número: No guardes la camisa doblada sobre el número o logotipo, ya que esto puede causar grietas o desprendimientos. Usa una percha o cuelga en la manga: Se recomienda usar una percha acolchada o colgarla por las mangas para mantener la forma y proteger los diseños.',
    '7 min',
    '/images/cuidado.webp',
    'advertencia',
    '2025-01-10',
    1
),
(
    'Apoya a la H con Estilo',
    'Viste los Colores Patrios con Orgullo',
    'La Selección Nacional de Honduras es más que un equipo, es la representación del orgullo centroamericano. Aprende por qué es importante apoyar a "la H" vistiendo sus colores oficiales.

La Selección Nacional de Honduras ha participado en múltiples copas del mundo, demostrando que pequeño tamaño no significa debilidad. Nuestros jugadores han dejado huella en torneos internacionales, ganándose el respeto de propios y extraños. Cada partido es una oportunidad de demostrar quiénes somos como nación.

El azul y la blanca, colores de nuestra bandera, representan nuestras raíces y valores. Cada vez que vestas una camisa de la Selección Nacional, llevas contigo el legado de miles de fanáticos que han apoyado a nuestro equipo a lo largo de los años. Es un símbolo de identidad nacional que trasciende el fútbol.

Usar una camisa de la Selección Nacional no es solo seguir moda, es expresar apoyo, es ser parte de una comunidad de millones de aficionados que comparten la misma pasión. Es demostrar que creemos en nuestros jugadores y que los apoyamos sin importar los resultados.

En KickZone HN tenemos las camisas oficiales de la Selección Nacional de Honduras en todas sus versiones: local, visitante y especiales. Todas auténticas y de excelente calidad. Además, puedes personalizarlas con tu nombre o el de tu jugador favorito.

Con las próximas eliminatorias y torneos en el horizonte, es el momento perfecto para conseguir tu camisa de la Selección Nacional. Sé parte de la afición y demuestra que Honduras está siempre presente en el fútbol mundial.',
    '5 min',
    '/images/camisas-sele.jpg',
    'exito',
    '2025-01-05',
    1
);
PRINT 'Las 3 noticias estáticas han sido insertadas exitosamente';
GO

PRINT 'Script completado exitosamente - Sistema de blog simplificado';
GO
