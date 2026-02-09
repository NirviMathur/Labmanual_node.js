const http = require('http');

http.createServer((request, response) => {

    if (request.url === '/favicon.ico') {
        response.writeHead(204);
        return response.end();
    }

    response.end("Welcome to server node.js");

}).listen(8000, 'localhost', () => {
    console.log("Server is running at http://localhost:8000");
});
