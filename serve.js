// Local preview server: serves index.html on http://localhost:4321
const http = require('http')
const fs = require('fs')
const path = require('path')

http
  .createServer((req, res) => {
    fs.readFile(path.join(__dirname, 'index.html'), (err, data) => {
      if (err) {
        res.writeHead(500)
        return res.end('index.html not found')
      }
      res.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' })
      res.end(data)
    })
  })
  .listen(4321)
