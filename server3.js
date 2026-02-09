const http = require('http');
const fs= require('fs');
http.createServer((request,response)=>{
    if(request.url==='./favicon.ico'){
        response.writeHead(204);
        response.end;
    }
    const date = new Date();
    fs.appendFile("log.txt",`${date}:New Request Recorded\n`,(err)=>{
        if(err)console.log("err");
    })
    response.setHeader("Nirvi","*")
    console.log(request.headers);
    response.end("Welcome to server node.js")}).listen(8000,'localhost',(err)=>{
        if(err)console.log(err);
        console.log("server is running at http://localhost:8000");
    });

