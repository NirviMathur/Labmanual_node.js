const fs = require('fs');
const http = require('http');
const url = require('url');

const Server = http.createServer((request, response) => {

    if (request.url === '/favicon.ico') {
        response.writeHead(204);
        return response.end();
    }

    const parsedUrl = url.parse(request.url, true);
    const path = parsedUrl.pathname;

    let fileName = "";

    switch (path) {
        case '/':
            fileName = "home.html";
            break;
        case '/about':
            fileName = "about.html";
            break;
        case '/contact':
            fileName = "contact.html";
            break;
        case '/services':
            fileName = "services.html";
            break;
        default:
            fileName = "404.html";
            break;
    }

   /*  fs.readFile(fileName, (err, data) => {
        if (err) {
            response.writeHead(500);
            response.end("Error loading file");
        } else {
            response.writeHead(200, { "Content-Type": "text/html" });
            response.end(data);
        }
    });*/
});

Server.listen(9000, () => {
    console.log("Server running at http://localhost:9000");
});
