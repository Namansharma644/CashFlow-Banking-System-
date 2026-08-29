const mongoose=require("mongoose");

const transactionSchema=new mongoose.Schema({
    fromAccount : {
       type : mongoose.Schema.Types.ObjectId,
       ref : "account",
       required : [true,"transaction must be associate with from account"],
       index : true,
    },
    toAccount : {
       type : mongoose.Schema.Types.ObjectId,
       ref : "account",
       required : [true,"transaction must be associate with from account"],
       index : true,
    },
    status : {
        type : String,
        enum : {
            values : ["PENDING","COMPLETED","FAILED","REVERSED"],
            message : "Account either PENDING,COMPLETED,FAILED or REVERSED",
        },
        default : "PENDING"
    },
    amount : {
        type : Number,
        required : [true,"Amount is required to create transaction"],
        min : [0,"transaction cannot be negative"],
    },
    idempotencyKey : {
        type : String,
        required : [true,"idempotencyKey is required to create transaction"],
        unique : true,
        index : true,
    }
},{timestamps : true});

const transactionModel=mongoose.model("transaction",transactionSchema);
module.exports=transactionModel;