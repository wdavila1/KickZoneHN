-- Script para crear la tabla de Blog/Noticias
-- Este script crea la tabla Noticias para el sistema de blog

USE KICKZONE_HN;
GO

-- Crear tabla de Noticias si no existe
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Noticias')
BEGIN
    CREATE TABLE Noticias (
        id_noticia INT IDENTITY(1,1) PRIMARY KEY,
        titulo NVARCHAR(200) NOT NULL,
        contenido TEXT NOT NULL,
        autor NVARCHAR(100) NOT NULL,
        imagen_principal VARCHAR(255) NULL,
        categoria NVARCHAR(50) NULL, -- Novedades, Consejos, Nacional, etc.
        fecha_publicacion DATETIME DEFAULT GETDATE(),
        activo BIT DEFAULT 1
    );
    PRINT 'Tabla Noticias creada exitosamente';
END
ELSE
BEGIN
    PRINT 'La tabla Noticias ya existe';
END
GO

-- Insertar las 3 noticias estáticas existentes como datos iniciales
IF NOT EXISTS (SELECT * FROM Noticias WHERE titulo = 'Nuevas Camisas Temporada 2025/26')
BEGIN
    INSERT INTO Noticias (titulo, contenido, autor, imagen_principal, categoria, fecha_publicacion, activo)
    VALUES (
        'Nuevas Camisas Temporada 2025/26',
        '<h2>La Revolución del Diseño llega en 2025</h2>
        <p>La temporada 2025/26 trae consigo una revolución en el diseño de camisas de fútbol. Los equipos más importantes del mundo han presentado sus nuevos kits con innovaciones tecnológicas sin precedentes.</p>
        <h3>Tecnología de Punta</h3>
        <p>Las nuevas camisas cuentan con telas transpirables de última generación que permiten una mejor circulación del aire. Los fabricantes han invertido millones en investigación para crear materiales que mantengan a los jugadores frescos y cómodos durante todo el partido.</p>
        <h3>Diseños Más Audaces</h3>
        <p>Este año los diseños rompen con la tradición. Colores más vibrantes, patrones geométricos innovadores y combinaciones atrevidas caracterizan esta colección. Desde el clásico azul hasta tonos metálicos, hay algo para cada aficionado.</p>
        <h3>Personalización Avanzada</h3>
        <p>En KickZone HN, puedes personalizar cualquiera de estas nuevas camisas con tu nombre y número favorito. Nuestro servicio de personalización premium garantiza que tu camisa sea única y duradera.</p>
        <h3>Disponibilidad en KickZone HN</h3>
        <p>Ya tenemos en stock las colecciones de los principales clubes y selecciones nacionales. Desde la Liga Española hasta las competiciones sudamericanas, encontrarás todo lo que necesitas en nuestro catálogo. No esperes más, ¡consigue tu camisa oficial 2025/26!</p>',
        'KickZone HN Team',
        '/images/camisas2025.jpg',
        'Novedades',
        '2025-11-05',
        1
    );
    PRINT 'Noticia 1 insertada';
END
GO

IF NOT EXISTS (SELECT * FROM Noticias WHERE titulo = 'Cómo Cuidar tu Camisa de Fútbol')
BEGIN
    INSERT INTO Noticias (titulo, contenido, autor, imagen_principal, categoria, fecha_publicacion, activo)
    VALUES (
        'Cómo Cuidar tu Camisa de Fútbol',
        '<h2>Mantén tu Camisa como Nueva</h2>
        <p>Una camisa de fútbol de calidad es una inversión. Con los cuidados adecuados, puede mantenerse en perfectas condiciones durante años. Aquí te compartimos los mejores consejos para el cuidado de tu camisa.</p>
        <h3>Lavado Correcto</h3>
        <p>Siempre lava tu camisa del revés con agua fría. Esto protege los números y nombres personalizados. Evita el uso de blanqueadores o productos químicos agresivos. Utiliza un detergente suave y específico para ropa deportiva cuando sea posible.</p>
        <h3>Secado Apropiado</h3>
        <p>Nunca uses secadora. El calor excesivo puede dañar las fibras y hacer que los números se despeguen. Cuelga tu camisa en un lugar con buena ventilación, alejada de la luz solar directa. El secado al aire libre es la mejor opción.</p>
        <h3>Almacenamiento</h3>
        <p>Guarda tus camisas colgadas en perchas o dobladas cuidadosamente. Evita apilarlas con objetos pesados encima. Mantén tu colección en un lugar fresco y seco, alejado de la humedad.</p>
        <h3>Planchado (si es necesario)</h3>
        <p>Si necesitas planchar tu camisa, hazlo siempre del revés y a baja temperatura. Coloca un paño entre la plancha y la camisa para mayor protección. Nunca planches directamente sobre los números o el escudo.</p>',
        'KickZone HN Team',
        '/images/mantenimiento2.jpg',
        'Consejos',
        '2025-11-05',
        1
    );
    PRINT 'Noticia 2 insertada';
END
GO

IF NOT EXISTS (SELECT * FROM Noticias WHERE titulo = 'Apoya a la H con Estilo')
BEGIN
    INSERT INTO Noticias (titulo, contenido, autor, imagen_principal, categoria, fecha_publicacion, activo)
    VALUES (
        'Apoya a la H con Estilo',
        '<h2>Viste los Colores Patrios</h2>
        <p>La Selección Nacional de Honduras representa el orgullo de todo un país. En KickZone HN, tenemos las camisas oficiales para que apoyes a la H con todo el estilo y la pasión que merece.</p>
        <h3>Camisas Oficiales</h3>
        <p>Nuestras camisas de la Selección Nacional son 100% oficiales y cuentan con la licencia de la FENAFUTH. Disponibles en versión titular y suplente, cada una con diseños únicos que representan la identidad hondureña.</p>
        <h3>Calidad Premium</h3>
        <p>Fabricadas con materiales de primera calidad, estas camisas ofrecen comodidad y durabilidad. La tecnología Dri-FIT mantiene tu piel seca y fresca, ya sea en el estadio o viendo el partido desde casa.</p>
        <h3>Personalización Disponible</h3>
        <p>Personaliza tu camisa con tu nombre favorito o con el de tu jugador preferido de la selección. Nuestro servicio de personalización utiliza la tipografía oficial para un acabado profesional.</p>
        <h3>Tallas para Toda la Familia</h3>
        <p>Desde tallas infantiles hasta adulto, tenemos opciones para que toda la familia pueda apoyar a la H. Crea recuerdos inolvidables vistiendo los mismos colores en cada partido.</p>',
        'KickZone HN Team',
        '/images/camisas-sele.jpg',
        'Nacional',
        '2025-11-05',
        1
    );
    PRINT 'Noticia 3 insertada';
END
GO

PRINT 'Script de creación de tabla Noticias completado exitosamente';
GO
