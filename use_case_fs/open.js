const fs = require('fs');
const fd= fs.openSync("./temp.txt","w+");
fs.writeSync(fd,"yoyo honey singher");

const buffer=Buffer.alloc(50)
const data=fs.readSync(fd,buffer ,0, buffer.length, 0);

console.log(buffer.toString("utf8", 0, data));