const User = require("../model/user.model");
const jwt = require("jsonwebtoken");
const emailService=require("../services/email.service");
const tokenBlackListModel = require("../model/BlackList.model");


const userRegisterController = async (req, res) => {
    const { email, name, password } = req.body;

    const isExists = await User.findOne({
        email: email
    });


    if(isExists) {
        return res.status(422).json({
            message: "User already exists with email",
            status: "failed"
        });
    }

    const user = await User.create({
        email, name, password
    });

    const token = jwt.sign({
        userId: user._id
        },
        process.env.JWT_KEY,
        {
            expiresIn: "3d"
        });
        
        res.cookie("token",token);
        res.status(201).json({
            user : {
                id : user._id,
                email : user.email,
                name : user.name
            },
            token
        });

        await emailService.sendRegistrationEmail(user.email,user.name);
}

const userLoginController=async (req,res)=>{
    const {email,password}=req.body;

    const user=await User.findOne({
        email
    }).select("+password");

    if(!user)
    {
        return res.status(401).json({
            message : "email or password is wrong"
        });
    }

    const isVaild=user.comparePassword(password);
    if(!isVaild)
    {
        return res.status(401).json({
            message : "email or password is wrong"
        });
    }

    const token = jwt.sign({
        userId: user._id
        },
        process.env.JWT_KEY,
        {
            expiresIn: "3d"
        });
        
        res.cookie("token",token);
        res.status(200).json({
            user : {
                id : user._id,
                email : user.email,
                name : user.name
            },
            token
        });
}

async function userLogoutController(req, res) {
    const token = req.cookies.token || req.headers.authorization?.split(" ")[ 1 ]

    if (!token) {
        return res.status(200).json({
            message: "User logged out successfully"
        })
    }


    await tokenBlackListModel.create({
        token: token
    })

    res.clearCookie("token")

    res.status(200).json({
        message: "User logged out successfully"
    })

}

module.exports={
    userRegisterController,
    userLoginController,
    userLogoutController
}