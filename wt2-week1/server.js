const { createServer } = require('node:http');

const server = createServer((req, res) => {
  console.log(req.method, req.url);

  if (req.url === '/about') {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(
      JSON.stringify(
        {
          name: 'Tileuke Mukhamedzhan',
          group: 'SE-2531',
        },
        null,
        2
      )
    );
  } else if (req.url === '/time') {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.end(new Date().toLocaleTimeString());
  } else {
    res.statusCode = 404;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.end('Not found');
  }
});

server.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});
