const fs = require('fs');

fs.writeFile("dummy.txt", "hello bevkoof logo", (err) => {
    if (err) console.log(err);
    else console.log("File created successfully");
});
