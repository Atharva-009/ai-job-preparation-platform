const userModel = require("../models/user.model")

const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const blacklistTokenModel = require("../models/blacklist.model")

async function registerUserController(req,res){
    const {username, email , password} = req.body

    if(!username || !email || !password)
    {
        res.status(400).json({
            message:"Please provide required information"
        })
    }

    const doUserAlreadyExist = await userModel.findOne({
        $or:[{username} , {email}]
    })

    if(doUserAlreadyExist)
    {
       res.status(400).json({
        message:"Account already exist with username or email"
       }) 
    }

    const hash = await bcrypt.hash(password,10)

    const user = await userModel.create({
        username , email , password :hash
    })

    const token = jwt.sign(
        {id: user._id , username: user.username} , process.env.JWT_SECRET, {expiresIn:"1d"}
    )

    res.cookie("token" , token)

    res.status(201).json({
        message:"User created successfully",
        user:{
          id: user._id,
            username: user._username,
            email: user.email
        }
    })


}

async function loginUserController(req,res) {
    const {email , password } = req.body;

    const user = await userModel.findOne(
        {email}
    )

    if(!user)
    {
        return res.status(400).json({
            message:"User dont exist pls register first or check email password again"
        })
    }

    const isPasswordValid = await bcrypt.compare(password , user.password)

    if(!isPasswordValid)
    {
        return res.status(400).json({
            message:"Password incorrect"
        })
    }
    const token = jwt.sign({id: user._id , username:user.username} , process.env.JWT_SECRET , {expiresIn:"1d"})

    res.cookie("token" , token)

    res.status(200).json({
        message:"User Logedin Successfully" ,
        user:{
            id: user._id ,
            username:user.username,
            email:user.email   
        }
    })
}

async function logoutUserController(req,res){
        const token = req.cookies.token

        if(token)
        {
            await blacklistTokenModel.create({token})

        }

        res.clearCookie("token")

        res.status(200).json({
            message: "User logged out successfully"
        })
}


module.exports = {registerUserController , loginUserController , logoutUserController}