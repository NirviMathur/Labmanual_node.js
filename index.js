const express = require("express");
const app= express();
const ResFilter = require ('./RequestFilter');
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

app.listen(8000, 'localhost', () => {
   console.log("server is listening at http://localhost:8000");
});