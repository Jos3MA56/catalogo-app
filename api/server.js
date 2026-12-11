const express = require('express');
const mysql = require('mysql2/promise');

const app = express();
const dbHost = process.env.DB_HOST || '127.0.0.1';
const pool = mysql.createPool({
  host: dbHost,
  allowPublicKeyRetrieval: dbHost === '127.0.0.1' || dbHost === '::1',
  serverPublicKey: process.env.DB_SERVER_PUBLIC_KEY?.replace(/\\n/g, '\n'),
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || 'catalogo_app',
  connectionLimit: 5,
});

const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

app.get('/', (_req, res) => {
  res.send('API catalogo funcionando');
});

app.get('/api/productos', async (_req, res) => {
  try {
    const [rows] = await pool.execute(
      `SELECT p.id, p.sku, p.nombre, p.descripcion, c.nombre AS categoria,
              p.precio_centavos AS precioCentavos,
              p.imagen IS NOT NULL AND OCTET_LENGTH(p.imagen) > 0
                AND p.imagen_mime IN (?, ?, ?) AS tieneImagen
       FROM productos AS p
       JOIN categorias AS c ON c.id = p.categoria_id
       WHERE p.activo = TRUE
       ORDER BY p.id`,
      IMAGE_TYPES
    );

    res.json(rows.map(({ tieneImagen, ...producto }) => ({
      ...producto,
      imagenRuta: tieneImagen ? `/api/productos/${producto.id}/imagen` : null,
    })));
  } catch (error) {
    console.error('Error al consultar el catálogo:', error.code ?? error.message);
    res.status(500).json({ mensaje: 'No se pudo cargar el catálogo.' });
  }
});

app.get('/api/productos/:id/imagen', async (req, res) => {
  const id = Number(req.params.id);
  if (!/^\d+$/.test(req.params.id) || !Number.isSafeInteger(id) || id < 1 || id > 4294967295) {
    return res.status(400).json({ mensaje: 'El identificador no es válido.' });
  }

  try {
    const [[producto]] = await pool.execute(
      'SELECT imagen, imagen_mime FROM productos WHERE id = ? AND activo = TRUE',
      [id]
    );

    if (!producto?.imagen?.length || !IMAGE_TYPES.includes(producto.imagen_mime)) {
      return res.status(404).json({ mensaje: 'Imagen no disponible.' });
    }

    res.set('X-Content-Type-Options', 'nosniff');
    res.type(producto.imagen_mime).send(producto.imagen);
  } catch (error) {
    console.error('Error al consultar la imagen:', error.code ?? error.message);
    res.status(500).json({ mensaje: 'No se pudo cargar la imagen.' });
  }
});

const port = Number(process.env.PORT || 3000);
app.listen(port, process.env.HOST || '127.0.0.1', () => {
  console.log(`Servidor escuchando en el puerto ${port}`);
});
