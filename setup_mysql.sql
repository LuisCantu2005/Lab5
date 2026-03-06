-- Script para MySQL
-- Ejecuta estos comandos en tu cliente MySQL

-- 1. Crear la base de datos (opcional si ya existe)
-- CREATE DATABASE apiproducts;

-- 2. Usar la base de datos apiproducts
USE apiproducts;

-- 3. Crear la tabla country
CREATE TABLE IF NOT EXISTS country (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    capital VARCHAR(255),
    currency VARCHAR(255)
);

-- 4. Insertar datos de prueba
INSERT INTO country (name, capital, currency) VALUES
('España', 'Madrid', 'Euro'),
('México', 'Ciudad de México', 'Peso Mexicano'),
('Argentina', 'Buenos Aires', 'Peso Argentino'),
('Australia', 'Canberra', 'Dólar Australiano'),
('Japón', 'Tokio', 'Yen Japonés'),
('Alemania', 'Berlín', 'Euro'),
('Francia', 'París', 'Euro'),
('Reino Unido', 'Londres', 'Libra Esterlina'),
('Estados Unidos', 'Washington D.C.', 'Dólar Estadounidense'),
('Canadá', 'Ottawa', 'Dólar Canadiense');

-- 5. Verificar que la tabla se haya creado correctamente
SELECT * FROM country;

-- Mostrar estructura de la tabla
DESCRIBE country;
