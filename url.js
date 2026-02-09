const url = require('url');
const address = 'https://www.example.com/category/search?name=nirvi&age=19';
// const myUrl= url.parse(address,true);
const myUrl= new URL(address);
console.log(myUrl);

