CREATE DATABASE IF NOT EXISTS catalogo_app CHARACTER SET utf8mb4;
USE catalogo_app;

CREATE TABLE IF NOT EXISTS categorias (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(80) NOT NULL UNIQUE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS productos (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  categoria_id INT UNSIGNED NOT NULL,
  sku VARCHAR(30) NOT NULL UNIQUE,
  nombre VARCHAR(100) NOT NULL,
  precio_centavos INT UNSIGNED NOT NULL,
  activo BOOLEAN NOT NULL DEFAULT TRUE,
  CONSTRAINT fk_producto_categoria
    FOREIGN KEY (categoria_id) REFERENCES categorias(id)
) ENGINE=InnoDB;

INSERT INTO categorias (nombre)
VALUES ('Pizzas'), ('Bebidas')
ON DUPLICATE KEY UPDATE nombre = categorias.nombre;

INSERT INTO productos (categoria_id, sku, nombre, precio_centavos)
SELECT id, 'PIZ-PEP', 'Pizza pepperoni', 12900
FROM categorias WHERE nombre = 'Pizzas'
ON DUPLICATE KEY UPDATE sku = productos.sku;

INSERT INTO productos (categoria_id, sku, nombre, precio_centavos)
SELECT id, 'BEB-LIM', 'Limonada', 2500
FROM categorias WHERE nombre = 'Bebidas'
ON DUPLICATE KEY UPDATE sku = productos.sku;
