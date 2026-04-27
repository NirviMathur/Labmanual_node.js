const express = require("express");
const errorHandler = require("./middleware/ErrorHandler.js");
require('./middlewares/RequestFilter')
const reqAge = require('./middleware/middleware.js');
const router=express.Router();
router.use(reqAge);
app.use(ResFilter);
app.set('view engine','ejs');
app.get('',(req,res)=>{
    let student ={
        name: "robo",
        rollno:"42",
        email:"robpower34@gmail.com",
        age:"20",
        hobbies:["dancing","coding","painting","reading"]
    }
    res.render('home',{stu:student});
});

app.get("/", (req, res) => {
    res.send("Welcome to home page");
});
router.get('/Contact',(req,res)=>{
    res.end("welcome to contact page")
});
app.get('/About',(req,res)=>{
    res.end("welcome to about page")
});
app.use(router);

app.use((req, res, next) => {
    const error = new Error("something went wrong!");
    error.statusCode = 404;
    error.status = "failed";
    next(error);
});
app.use(errorHandler);

app.listen(3000, () => {
    console.log("http://localhost:3000");
});