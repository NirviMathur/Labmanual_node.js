const express=  require('express');
const app=express();
const mongoose = require('mongoose');
app.use(express.urlencoded({extended:true}));
mongoose.connect('mongodb://127.0.0.1:27017/my_Db')
.then(()=>console.log("Database Connected"))
.catch(err=>console.log(err));

const newSchema=new mongoose.Schema({
    First_name:{
        type:String,
        required:true,
    },
    Email:{
        type:String,
        required:true,
        Unique:true
    },
    contact:{
        type:String,
        required:true
    }
},{timestamp:true})

const model=mongoose.model('user',newSchema);

app.post('/user',async(req,res)=>{
    const user= await user.create(req.body);
    res.json(user);

})
app.listen(5000,()=>{
    console.log("http://localhost:5000");
})