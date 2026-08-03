require("dotenv").config();
const connectToDB = require("./src/config/database");
const app = require("./src/app");
const invokeGeminiAi = require("./src/services/ai.service");


connectToDB();
invokeGeminiAi();
app.listen(3000,() =>{
    console.log("server is running on port 3000");
});