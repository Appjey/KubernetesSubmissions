const crypto = require('crypto')
const http = require('http')

const PORT = process.env.PORT || 3000
const randomString = crypto.randomUUID()
let currentStatus = ''

const logOutput = () => {
  currentStatus = `${new Date().toISOString()}: ${randomString}`
  console.log(currentStatus)
}

logOutput()
setInterval(logOutput, 5000)

const server = http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' })
    res.end(`${currentStatus}\n`)
    return
  }

  res.writeHead(404, { 'Content-Type': 'text/plain' })
  res.end('Not Found\n')
})

server.listen(PORT, () => {
  console.log(`Server started in port ${PORT}`)
})
