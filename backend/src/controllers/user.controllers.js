const userModel = require("../models/user.model")

const bcryptjs = require('bcryptjs')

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


}


module.exports = {registerUserController}