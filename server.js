const http = require('http');

http.createServer((request, response) => {
    response.end("Welcome to server node.js");
}).listen(8000, 'localhost', () => {
    console.log("Server is running at http://localhost:8000");
});
