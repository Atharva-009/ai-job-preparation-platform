const express = require('express')
const authController = require("../controllers/user.controllers")

const authRouter = express.Router()

authRouter.post("/register" , authController.registerUserController)


module.exports = authRouter