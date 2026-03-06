# SQL para crear la tabla en PostgreSQL

```sql
-- Crea la tabla country
CREATE TABLE country
( id SERIAL PRIMARY KEY,
name VARCHAR(255) NOT NULL,
capital VARCHAR(255),
currency VARCHAR(255) );

-- Opcionalmente, inserta algunos datos de prueba
INSERT INTO country (name, capital, currency) VALUES
('España', 'Madrid', 'Euro'),
('México', 'Ciudad de México', 'Peso Mexicano'),
('Argentina', 'Buenos Aires', 'Peso Argentino');

-- Verifica que la tabla se haya creado correctamente
SELECT * FROM country;
```

# SQL para crear la tabla en MySQL

```sql
CREATE TABLE country (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  capital VARCHAR(255),
  currency VARCHAR(255)
);

INSERT INTO country (name, capital, currency) VALUES
('España', 'Madrid', 'Euro'),
('México', 'Ciudad de México', 'Peso Mexicano'),
('Argentina', 'Buenos Aires', 'Peso Argentino');

SELECT * FROM country;
```

## Estructura del Proyecto

```
CRUDSIMPLE DB/
├── country-api-postgres/
│   ├── controllers/
│   ├── routes/
│   ├── .env
│   ├── db.js
│   ├── package.json
│   └── server.js
├── country-api-mysql/
│   ├── controllers/
│   ├── routes/
│   ├── .env
│   ├── db.js
│   ├── package.json
│   └── server.js
└── crud-frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── CountryForm.js
    │   │   ├── CountryItem.js
    │   │   └── CountryList.js
    │   ├── services/
    │   │   └── api.js
    │   └── index.js
    └── package.json
```

## Cómo ejecutar los proyectos

### Backend PostgreSQL
```bash
cd country-api-postgres
npm install
npm run dev
```

### Backend MySQL
```bash
cd country-api-mysql
npm install
npm run dev
```

### Frontend
```bash
cd crud-frontend
npm run dev
# O usar Python
python -m http.server 3000
```

Luego accede a: `http://localhost:3000`
