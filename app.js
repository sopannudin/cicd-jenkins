const http = require('http');
const port = 3000;
const server = http.createServer((req, res) => {
  res.writeHead(200, {'Content-Type': 'text/html'});
  res.end('<h1>Hello World dari Sopan - Sesi 19 Jenkins CI/CD</h1><p>Deployed via Jenkins -> Docker Hub -> Server 2</p>');
});
server.listen(port, () => console.log(`Running on port ${port}`));
