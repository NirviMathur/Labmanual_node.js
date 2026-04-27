const fs=require('fs');
const resultFilter = (req,res,next)=>{
    console.log("hello from middleware...");
    return res.json({data:"hello"});      
    // req.name="nirvi";
    next();  
}
const logFile = (req, res, next) => {
    console.log("middleware second call...");
    const date = new Date();

    require('fs').appendFile(
        'log.txt',
        `${date.getDate()}/${date.getMonth()+1}/${date.getFullYear()}:${req.method}:${req.path}\n`,
        (err) => {
            if (err) console.log(err);
            else console.log("log file generated");
        }
    );

    next();
};

module.exports = { resultFilter, logFile };

