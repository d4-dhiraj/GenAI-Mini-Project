const mongoose = require("mongoose")



async function connectToDB() {

    try {
        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 5000
        })

        console.log("Connected to Database")
    }
    catch (err) {
        throw new Error(`Database connection failed: ${err.message}`)
    }
}

module.exports = connectToDB