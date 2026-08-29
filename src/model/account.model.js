const mongoose = require("mongoose");
const ledgerModel = require("../model/ledger.model");

const accountSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: [true, "user must associate for account creation"],
        index: true,
    },
    status: {
        type: String,
        enum: {
            values: ["ACTIVE", "FROZEN", "CLOSED"],
            message: "Account either ACTIVE,FROZEN or CLOSED",
        },
        default: "ACTIVE",
    },
    currency: {
        type: String,
        default: "INR",
        required: [true, "currency must required for account creation"],
    }
}, { timestamps: true });

accountSchema.index({ user: 1, status: 1 });

accountSchema.methods.getBlance = async function () {
    const blanceData = await ledgerModel.aggregate([
        { $match: { account: this._id } },
        {
            $group: {
                _id: null,
                totalCredit: {
                    $sum: {
                        $cond: [
                            { $eq: ["$type", "CREDIT"] },
                            "$amount",
                            0
                        ]
                    }
                },
                totalDebit: {
                    $sum: {
                        $cond: [
                            { $eq: ["$type", "DEBIT"] },
                            "$amount",
                            0
                        ]
                    }
                }
            }
        },
        {
            $project: {
                _id: 0,
                balance: { 
                    $subtract: ["$totalCredit", "$totalDebit"] 
                }
            }
        }
    ]);

    if(blanceData.length==0)
    {
        return 0;
    }

    return blanceData[0].balance;
}

const accountModel = mongoose.model("account", accountSchema);
module.exports = accountModel;