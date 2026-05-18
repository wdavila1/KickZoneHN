-- Script para corregir la restricción de estado en la tabla Pedidos
-- Este script elimina la restricción anterior y crea una nueva

USE KICKZONE_HN;
GO

-- Eliminar la restricción anterior si existe
IF EXISTS (SELECT * FROM sys.check_constraints WHERE name = 'CK_Pedidos_Estado')
BEGIN
    ALTER TABLE Pedidos DROP CONSTRAINT CK_Pedidos_Estado;
    PRINT 'Restricción anterior CK_Pedidos_Estado eliminada';
END
GO

-- Buscar y eliminar cualquier otra restricción en la columna estado
DECLARE @ConstraintName NVARCHAR(200)
DECLARE constraint_cursor CURSOR FOR 
SELECT name 
FROM sys.check_constraints 
WHERE parent_object_id = OBJECT_ID('Pedidos') 
AND definition LIKE '%estado%'

OPEN constraint_cursor
FETCH NEXT FROM constraint_cursor INTO @ConstraintName

WHILE @@FETCH_STATUS = 0
BEGIN
    DECLARE @SQL NVARCHAR(MAX) = 'ALTER TABLE Pedidos DROP CONSTRAINT ' + QUOTENAME(@ConstraintName)
    EXEC sp_executesql @SQL
    PRINT 'Restricción ' + @ConstraintName + ' eliminada'
    FETCH NEXT FROM constraint_cursor INTO @ConstraintName
END

CLOSE constraint_cursor
DEALLOCATE constraint_cursor
GO

-- Crear la nueva restricción con los valores correctos
ALTER TABLE Pedidos 
ADD CONSTRAINT CK_Pedidos_Estado 
CHECK (estado IN ('Pendiente', 'Enviado', 'Completado'));
GO

PRINT 'Nueva restricción CK_Pedidos_Estado creada exitosamente';
PRINT 'Valores permitidos: Pendiente, Enviado, Completado';
GO
