const express = require('express');
const app = express();
const url=require('url');

app.get("/",(req,res)=>{
    res.send(`<h1>home result found </h1> ${req.query.name}
        <a href='/services'>check krlo</a>`);
});
app.get("/about",(req,res)=>{
    res.send(`<h1>about result found </h1> ${req.query.name}
        <a href='/search'>dhundlo</a>`);
});
app.get("/contact",(req,res)=>{
    res.send(`<h1>contact result found </h1> ${req.query.name}
        <a href='/'>baps aagye</a>`);
});
app.get("/services",(req,res)=>{
    res.send(`<h1>services result found </h1> ${req.query.name}
        <a href='/contact'>yeh dekho</a>`);
});
app.get("/search", (req, res) => {
    const data = req.query.name;
    if(!data){res.send("search without data")}
    else{res.send("the name is"+data)};
    res.send(`<h1>search result found </h1> ${req.query.name}
        <a href='/about'>bhag yaha se</a>`
    );
});
app.use((req,res)=>{
res.status(404).send("page not found");
});
app.listen(8000, ()=>{
    console.log("it is listening on port http://localhost:8000");
});

