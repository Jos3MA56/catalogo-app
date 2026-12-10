const express = require('express');
const mysql = require('mysql2/promise');

const app = express();
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  connectionLimit: 5,
});

app.get('/api/productos', async (_req, res) => {
  try {
    const [productos] = await pool.execute(
      'SELECT p.id, p.nombre, c.nombre AS categoria, p.precio_centavos AS precioCentavos ' +
      'FROM productos p JOIN categorias c ON c.id = p.categoria_id ' +
      'WHERE p.activo = TRUE ORDER BY p.id'
    );
    res.json(productos);
  } catch (error) {
    console.error('Consulta del catálogo:', error.code);
    res.status(500).json({ mensaje: 'No se pudo consultar el catálogo.' });
  }
});

const port = Number(process.env.PORT || 3000);
app.listen(port, process.env.HOST || '127.0.0.1', () => {
  console.log('API del catálogo en el puerto ' + port);
});
