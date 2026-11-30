
import http from "http"
import app from "./app.js"

const server = http.createServer(app)

const portNumber = 5000


server.listen(portNumber, () => {
    console.log(`Starting server on port ${portNumber}....`)
})

