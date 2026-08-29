const mongoose=require("mongoose");

function connectToDB(){
    mongoose.connect(process.env.MONGODB_URL)
    .then(()=>{
        console.log("connected to DB");
    })
    .catch((err)=>{
        console.log("connected to DB failed",err);
        process.exit(1);
    })
}

module.exports=connectToDB;