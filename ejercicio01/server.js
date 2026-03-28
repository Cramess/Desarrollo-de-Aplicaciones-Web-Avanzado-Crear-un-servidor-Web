
const http = require('http');

const server = http.createServer((req, res) => {
  const url = req.url;

  if (url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end('<h1>Página Principal</h1><p>Bienvenido al servidor Node.js</p>');

  } else if (url === '/about') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end('<h1>Acerca de</h1><p>Esta es la página about.</p>');

  } else if (url === '/contact') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end('<h1>Contacto</h1><p>Puedes contactarnos en: info@ejemplo.com</p>');

  } else if (url === '/services') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(`
      <h1>Servicios</h1>
      <ul>
        <li>Desarrollo Web</li>
        <li>Soporte Técnico</li>
        <li>Diseño UI</li>
      </ul>
    `);

  } else if (url === '/error') {
    res.writeHead(500, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end('<h1>Error 500</h1><p>Error interno del servidor.</p>')


  } else {
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end('<h1>Error 404</h1><p>Página no encontrada.</p>');
  }
});

server.listen(3000, () => {
  console.log('Servidor corriendo en http://localhost:3000');
});