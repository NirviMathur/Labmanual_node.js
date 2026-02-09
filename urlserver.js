const fs = require('fs');
const http = require('http');
const url = require('url');

const Server = http.createServer((request, response) => {

    if (request.url === '/favicon.ico') {
        response.writeHead(204);
        return response.end();
    }

    const parsedUrl = url.parse(request.url, true);

    const date = new Date();

    fs.appendFile(
        "ans.txt",
        `${date}: ${parsedUrl.pathname} : New request received\n`,
        (err) => {
            if (err) console.log(err);
        }
    );

    switch (parsedUrl.pathname) {

        case '/':
            response.end("Welcome to Home Page");
            break;

        case '/about':
            response.end("Welcome to About Page");
            break;

        case '/contact':
            response.end("Welcome to Contact Page");
            break;

        case '/services':
            response.end("Welcome to Services Page");
            break;

        default:
            response.end("404 Page Not Found");
            break;
    }
});

Server.listen(9000, 'localhost', (err) => {
    if (err) console.log(err);
    console.log("server is listening at http://localhost:9000");
});

