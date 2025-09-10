const mongoose = require("mongoose");

const connectDB = async () =>{
    try {
        await mongoose.connect(process.env.MONGO_URL,{});

        console.log("MongoDB connected!")
    } catch (error) {

        console.log("failed to coonect databse",error);
        process.exit(1);
        
    }
};


module.exports = connectDB;