const express = require('express');
const app = express();
const cookieParser=require('cookie-parser');
app.get('/set-cookie',(req,res)=>{
    res.cookie("Uname","SectionFC",{
        maxAge:24*60*60*1000,
        httpOnly:true,
        secure:false,
    })
    res.send("cookie setup successfully");
});
app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});



// amazon,instagram,apple 
// system design 
// hackwithinfy   (10-21lpa)