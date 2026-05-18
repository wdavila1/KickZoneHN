
USE KICKZONE_HN;
GO

IF EXISTS (SELECT 1 FROM Subcategorias WHERE id_categoria = 2 AND nombre = 'Europa')
BEGIN
    UPDATE Subcategorias 
    SET nombre = 'UEFA', 
        descripcion = 'Selecciones de la Uni�n de Asociaciones Europeas de F�tbol'
    WHERE id_categoria = 2 AND nombre = 'Europa';
    PRINT 'Subcategor�a Europa actualizada a UEFA';
END
ELSE IF NOT EXISTS (SELECT 1 FROM Subcategorias WHERE id_categoria = 2 AND nombre = 'UEFA')
BEGIN
    INSERT INTO Subcategorias (id_categoria, nombre, descripcion)
    VALUES (2, 'UEFA', 'Selecciones de la Uni�n de Asociaciones Europeas de F�tbol');
    PRINT 'Subcategor�a UEFA creada';
END

IF EXISTS (SELECT 1 FROM Subcategorias WHERE id_categoria = 2 AND nombre = 'Am�rica')
BEGIN

    UPDATE Subcategorias 
    SET nombre = 'CONMEBOL', 
        descripcion = 'Selecciones de la Confederaci�n Sudamericana de F�tbol'
    WHERE id_categoria = 2 AND nombre = 'Am�rica';
    PRINT 'Subcategor�a Am�rica actualizada a CONMEBOL';
END
ELSE IF NOT EXISTS (SELECT 1 FROM Subcategorias WHERE id_categoria = 2 AND nombre = 'CONMEBOL')
BEGIN
    INSERT INTO Subcategorias (id_categoria, nombre, descripcion)
    VALUES (2, 'CONMEBOL', 'Selecciones de la Confederaci�n Sudamericana de F�tbol');
    PRINT 'Subcategor�a CONMEBOL creada';
END


IF NOT EXISTS (SELECT 1 FROM Subcategorias WHERE id_categoria = 2 AND nombre = 'CONCACAF')
BEGIN
    INSERT INTO Subcategorias (id_categoria, nombre, descripcion)
    VALUES (2, 'CONCACAF', 'Selecciones de la Confederaci�n de Norteam�rica, Centroam�rica y el Caribe de F�tbol');
    PRINT 'Subcategor�a CONCACAF creada';
END

IF NOT EXISTS (SELECT 1 FROM Subcategorias WHERE id_categoria = 2 AND nombre = 'CAF')
BEGIN
    INSERT INTO Subcategorias (id_categoria, nombre, descripcion)
    VALUES (2, 'CAF', 'Selecciones de la Confederaci�n Africana de F�tbol');
    PRINT 'Subcategor�a CAF creada';
END

IF NOT EXISTS (SELECT 1 FROM Subcategorias WHERE id_categoria = 2 AND nombre = 'AFC')
BEGIN
    INSERT INTO Subcategorias (id_categoria, nombre, descripcion)
    VALUES (2, 'AFC', 'Selecciones de la Confederaci�n Asi�tica de F�tbol');
    PRINT 'Subcategor�a AFC creada';
END

IF NOT EXISTS (SELECT 1 FROM Subcategorias WHERE id_categoria = 2 AND nombre = 'OFC')
BEGIN
    INSERT INTO Subcategorias (id_categoria, nombre, descripcion)
    VALUES (2, 'OFC', 'Selecciones de la Confederaci�n de F�tbol de Ocean�a');
    PRINT 'Subcategor�a OFC creada';
END

GO
