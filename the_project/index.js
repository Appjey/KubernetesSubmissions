const http = require('http')

const PORT = process.env.PORT || 3000

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>The Project App</title>
</head>
<body>
  <h1>The Project App</h1>
  <p>Todo application is running on port ${PORT}.</p>
</body>
</html>
`

const server = http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
    res.end(html)
    return
  }

  res.writeHead(404, { 'Content-Type': 'text/plain' })
  res.end('Not Found\n')
})

server.listen(PORT, () => {
  console.log(`Server started in port ${PORT}`)
})
