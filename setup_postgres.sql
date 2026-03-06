-- Script para PostgreSQL
-- Ejecuta estos comandos en tu cliente PostgreSQL

-- 1. Crear la base de datos (opcional si ya existe)
-- CREATE DATABASE bdpaises;

-- 2. Conectarse a la base de datos bdpaises
-- \c bdpaises

-- 3. Crear la tabla country
CREATE TABLE IF NOT EXISTS country (
    id SERIAL PRIMARY KEY,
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
\d country
