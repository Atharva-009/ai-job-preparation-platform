const mongoose = require('mongoose')


const blacklistTokenSchema = new mongoose.Schema({
    token: {
        type:String,
        require:[true ,"Token is req for blacklisting"]
    }
    
} , {timestamps: true})

const blacklisttokenmodel = mongoose.model("blacklist" , blacklistTokenSchema)

module.exports = blacklisttokenmodel  