const mongoose = require('mongoose')

async function connectDB()
{
   try{ await mongoose.connect(process.env.MONGODB_URL)

    console.log("DB CONNECTED")
   }
   catch(err){
    console.log("DB Connection failed")
   }
}

module.exports = connectDB