const express = require('express');
const app=express();
const session = require('express-session');
const path = require('path');
const filestore=require("session-file-store")(session);

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(session({
    store:new filestore({}),
    secret:"mysecretkey",
    resave:false,
    saveUninitialized:false,
    cookie:{
        maxAge:60*60*1000
    }
}));
app.set("view engine","ejs")
app.get("/login",(re,res)=>{
    res.render("login");
    
});

app.post("/login",(req,res)=>{
    const {uname} = req.body;
    req.session.uname="data";
       
  res.redirect("/home");
});
app.get("/home",(req,res)=>{
if(req.session.uname){
    return res.render("home",{ uname: req.session.username });
}
else{
    return res.render("login")
}
});

app.get("/profile",(req,res)=>{
    res.render("profile");
});
app.get("/logout",(req,res)=>{
    req.session.destroy(()=>{
        res.render("login");
    });
});

app.listen(3000,()=>{
    console.log("server is listening on http://localhost:3000");
})