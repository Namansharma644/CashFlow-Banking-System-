const mongoose=require("mongoose");
const bcrypt=require("bcrypt");
const emailRegex = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

const userSchema=new mongoose.Schema({
    email : {
        type:String,
        required : [true,"email is required to create account"],
        trim : true,
        lowercase : true,
        match : [emailRegex,"email is invaild"],
        unique : [true,"email must be unique"]
    },
    name : {
        type : String,
        required : [true,"name must be required to create account"]
    },
    password : {
        type : String,
        required : [true,"name must be required to create account"],
        minlength : [6,"password should contain more than 6 character"],
        select  : false
    },
    systemUser: {
        type: Boolean,
        default: false,
        immutable: true,
        select: false
    }
},{timestamps : true});

userSchema.pre("save",async function(){
    if(!this.isModified("password"))
    {
         return;
    }

    const hash=await bcrypt.hash(this.password,10);
    this.password=hash;

    return;
})

userSchema.methods.comparePassword=async function(password){
     return await bcrypt.compare(password,this.password);
}

const userModel=mongoose.model("user",userSchema);
module.exports=userModel;

