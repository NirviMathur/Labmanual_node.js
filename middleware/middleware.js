const reqAge = (req,res,next)=>{
    const Age = req.query.age;

    if(!Age){
        res.send("Please provide your Age");
    }
    else if(Age < 18){
        res.send("you're not eligible to access the page");
    }
    else{
        next();
    }
};
module.exports = reqAge;