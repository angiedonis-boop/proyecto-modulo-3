const { crearApp } = require('./app');

const app = crearApp();
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor Express corriendo en http://localhost:${PORT}`);
  console.log(`Webservice: GET http://localhost:${PORT}/api/libros?q=tu-busqueda`);
});
