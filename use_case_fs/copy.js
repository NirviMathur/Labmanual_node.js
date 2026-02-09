const fs = require('fs');

fs.cpSync("temp2.txt", "temp3.txt");
console.log("File copied");
