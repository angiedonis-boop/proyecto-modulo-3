const express = require('express');
const cors = require('cors');
const libros = require('./libros');

function crearApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.get('/', (req, res) => {
    res.json({ ok: true, mensaje: 'API de libros. Usa /api/libros' });
  });

  app.get('/api/libros', (req, res) => {
    const { q, categoria, autor } = req.query;

    let resultado = [...libros];

    if (q) {
      const termino = String(q).toLowerCase();
      resultado = resultado.filter(
        (libro) =>
          libro.titulo.toLowerCase().includes(termino) ||
          libro.autor.toLowerCase().includes(termino) ||
          libro.genero.toLowerCase().includes(termino)
      );
    }

    if (categoria) {
      const cat = String(categoria).toLowerCase();
      resultado = resultado.filter((libro) =>
        libro.genero.toLowerCase().includes(cat)
      );
    }

    if (autor) {
      const au = String(autor).toLowerCase();
      resultado = resultado.filter((libro) =>
        libro.autor.toLowerCase().includes(au)
      );
    }

    res.json({
      total: resultado.length,
      resultados: resultado
    });
  });

  return app;
}

module.exports = { crearApp };
