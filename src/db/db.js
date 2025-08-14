const mongoose = require('mongoose')


const connectDB = ()=>{
  mongoose.connect(process.env.MONGODB_URI).then(()=>{
    console.log("MongoDB Is Connected")
  }).catch((error)=>{
    console.log("MongoDB Is Not Connected")
    console.log(error)
  })
}

module.exports = connectDB