-- Script para agregar campos de tel�fono, direcci�n y m�todo de pago


USE KICKZONE_HN;
GO

-- Agregar columnas a la tabla Usuarios si no existen
IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('Usuarios') AND name = 'telefono')
BEGIN
    ALTER TABLE Usuarios ADD telefono VARCHAR(20) NULL;
    PRINT 'Columna telefono agregada a Usuarios';
END
ELSE
BEGIN
    PRINT 'Columna telefono ya existe en Usuarios';
END
GO

IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('Usuarios') AND name = 'direccion')
BEGIN
    ALTER TABLE Usuarios ADD direccion VARCHAR(500) NULL;
    PRINT 'Columna direccion agregada a Usuarios';
END
ELSE
BEGIN
    PRINT 'Columna direccion ya existe en Usuarios';
END
GO

-- Agregar columna m�todo de pago a la tabla Pedidos si no existe
IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('Pedidos') AND name = 'metodo_pago')
BEGIN
    ALTER TABLE Pedidos ADD metodo_pago VARCHAR(50) NULL;
    PRINT 'Columna metodo_pago agregada a Pedidos';
END
ELSE
BEGIN
    PRINT 'Columna metodo_pago ya existe en Pedidos';
END
GO

-- Actualizar la restricci�n de estado para que solo permita los 3 valores especificados
IF EXISTS (SELECT * FROM sys.check_constraints WHERE name = 'CK_Pedidos_Estado')
BEGIN
    ALTER TABLE Pedidos DROP CONSTRAINT CK_Pedidos_Estado;
    PRINT 'Restricci�n anterior CK_Pedidos_Estado eliminada';
END
GO

ALTER TABLE Pedidos ADD CONSTRAINT CK_Pedidos_Estado 
    CHECK (estado IN ('Pendiente', 'Enviado', 'Completado'));
PRINT 'Nueva restricci�n CK_Pedidos_Estado agregada con valores: Pendiente, Enviado, Completado';
GO

-- Agregar restricci�n para m�todo de pago
IF NOT EXISTS (SELECT * FROM sys.check_constraints WHERE name = 'CK_Pedidos_MetodoPago')
BEGIN
    ALTER TABLE Pedidos ADD CONSTRAINT CK_Pedidos_MetodoPago 
        CHECK (metodo_pago IN ('Pago contra entrega', 'Transferencia bancaria', 'Tarjeta de cr�dito/d�bito'));
    PRINT 'Restricci�n CK_Pedidos_MetodoPago agregada';
END
ELSE
BEGIN
    PRINT 'Restricci�n CK_Pedidos_MetodoPago ya existe';
END
GO

PRINT 'Script completado exitosamente';
GO

------------------------------------------------------------

-- Script para agregar campos de teléfono y dirección de envío a la tabla Pedidos
-- Ejecutar este script en la base de datos KICKZONE_HN

USE KICKZONE_HN;
GO

-- Agregar columna telefono a la tabla Pedidos
IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID(N'[dbo].[Pedidos]') AND name = 'telefono')
BEGIN
    ALTER TABLE Pedidos
    ADD telefono VARCHAR(20) NULL;
    PRINT 'Columna telefono agregada a la tabla Pedidos';
END
ELSE
BEGIN
    PRINT 'La columna telefono ya existe en la tabla Pedidos';
END
GO

-- Agregar columna direccion_envio a la tabla Pedidos
IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID(N'[dbo].[Pedidos]') AND name = 'direccion_envio')
BEGIN
    ALTER TABLE Pedidos
    ADD direccion_envio NVARCHAR(500) NULL;
    PRINT 'Columna direccion_envio agregada a la tabla Pedidos';
END
ELSE
BEGIN
    PRINT 'La columna direccion_envio ya existe en la tabla Pedidos';
END
GO

PRINT 'Script ejecutado exitosamente';
GO
