const http = require('http');
const { crearApp } = require('./app');

const app = crearApp();
const server = app.listen(0, () => {
  const port = server.address().port;
  const base = `http://localhost:${port}`;
  const get = (url) =>
    new Promise((resolve) => {
      http
        .get(base + url, (res) => {
          let data = '';
          res.on('data', (c) => (data += c));
          res.on('end', () => resolve(JSON.parse(data)));
        })
        .on('error', () => resolve(null));
    });
  const run = async () => {
    const sinFiltro = await get('/api/libros');
    console.log('Sin filtro -> total:', sinFiltro && sinFiltro.total);
    const conQ = await get('/api/libros?q=sombra');
    console.log('q=sombra -> total:', conQ && conQ.total, '| autores:', conQ && conQ.resultados.map((l) => l.autor));
    const conCategoria = await get('/api/libros?categoria=romance');
    console.log('categoria=romance -> total:', conCategoria && conCategoria.total, '| titulos:', conCategoria && conCategoria.resultados.map((l) => l.titulo));
    const conAutor = await get('/api/libros?autor=jane');
    console.log('autor=jane -> total:', conAutor && conAutor.total, '| titulos:', conAutor && conAutor.resultados.map((l) => l.titulo));
    server.close();
    const ok =
      sinFiltro &&
      sinFiltro.total === 10 &&
      conQ &&
      conQ.total === 1 &&
      conCategoria &&
      conCategoria.total === 2 &&
      conAutor &&
      conAutor.total === 1;
    console.log(ok ? 'TODOS LOS TESTS OK' : 'ALGUNOS TESTS FALLARON');
    process.exit(ok ? 0 : 1);
  };
  run();
});
