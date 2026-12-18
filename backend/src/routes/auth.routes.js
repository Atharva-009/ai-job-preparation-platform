const express = require('express')
const authController = require("../controllers/user.controllers")


const authRouter = express.Router()


authRouter.post("/register" , authController.registerUserController)

authRouter.post("/login" , authController.loginUserController)

authRouter.get("/logout"  , authController.logoutUserController)

auth


module.exports = authRouter