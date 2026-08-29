const User = require("../model/user.model");
const jwt = require("jsonwebtoken");
const tokenBlackListModel = require("../model/BlackList.model");

const authMiddleware=async (req,res,next)=>{
    const token=req.cookies.token || req.headers.autherization?.split(" ")[1];

    if(!token)
    {
        return res.status(401).json({
            message : "unautherized access,token is missing",
        });
    }

    const isBlacklisted = await tokenBlackListModel.findOne({ token })

    if (isBlacklisted) {
        return res.status(401).json({
            message: "Unauthorized access, token is invalid"
        })
    }

    try{
        const decode=jwt.verify(token,process.env.JWT_KEY);
        const user=await User.findById(decode.userId);
        req.user=user;
        next();
    }
    catch(err)
    {
         return res.status(401).json({
            message : "unautherized access,token is invaild",
        });
    }
}

async function authSystemUserMiddleware(req, res, next) {

    const token = req.cookies.token || req.headers.authorization?.split(" ")[ 1 ]

    if (!token) {
        return res.status(401).json({
            message: "Unauthorized access, token is missing"
        })
    }

   const isBlacklisted = await tokenBlackListModel.findOne({ token })

    if (isBlacklisted) {
        return res.status(401).json({
            message: "Unauthorized access, token is invalid"
        })
    } 

    try {
        const decoded = jwt.verify(token, process.env.JWT_KEY)

        const user = await User.findById(decoded.userId).select("+systemUser")
        if (!user.systemUser) {
            return res.status(403).json({
                message: "Forbidden access, not a system user"
            })
        }

        req.user = user

        return next()
    }
    catch (err) {
        return res.status(401).json({
            message: "Unauthorized access, token is invalid"
        })
    }

}

module.exports={
    authMiddleware,
    authSystemUserMiddleware
}