const mongoose=require("mongoose");

const ledgerSchema=new mongoose.Schema({
    account : {
          type : mongoose.Schema.Types.ObjectId,
          ref : "account",
          required : [true,"ledger must be associate with account"],
          index : true,
          immutable : true,
    },
    amount : {
        type : Number,
        required : [true,"Amount is required to creat ledger"],
        immutable : true,
    },
    transaction :  {
         type : mongoose.Schema.Types.ObjectId,
         ref : "account",
         required : [true,"ledger must be associate with transaction"],
         index : true,
         immutable : true,
    },
    type : {
        type : String,
        enum  : {
            values : ["CREDIT","DEBIT"],
            message : "type can be either CREDIT or DEBIT",
        },
        required : [true,"Ledger type must be required"],
        immutable : true,
    },

});

ledgerSchema.pre(
  [
    "updateOne",
    "updateMany",
    "findOneAndUpdate",
    "findOneAndReplace",
    "replaceOne",
    "deleteOne",
    "deleteMany",
    "findOneAndDelete",
  ],
  function (next) {
    return next(new Error("Ledger records cannot be modified or deleted"));
  }
);

const ledgerModel=mongoose.model("ledger",ledgerSchema);
module.exports=ledgerModel;