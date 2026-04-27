const express = require('express');
const app = express();
const reqAge = require('./middleware/middleware.js');
const router=express.Router();
router.use(reqAge);

app.get('/',(req,res)=>{
    res.end("welcome to home page")
});
router.get('/Contact',(req,res)=>{
    res.end("welcome to contact page")
});
app.get('/About',reqAge,(req,res)=>{
    res.end("welcome to about page")
});
app.use(router);
app.listen(4000, 'localhost', () => {
   console.log("server is listening at http://localhost:4000");
});