require("dotenv").config()
const app = require("./src/app")
const connectToDB = require("./src/config/database")

const port = Number(process.env.PORT || 3000)
const requiredEnv = ["MONGO_URI", "JWT_SECRET"]
const missingEnv = requiredEnv.filter((name) => !process.env[name])

if (missingEnv.length > 0) {
    console.error(`Missing required environment variables: ${missingEnv.join(", ")}`)
    process.exit(1)
}

async function startServer() {
    await connectToDB()

    app.listen(port, () => {
        console.log(`Server is running on port ${port}`)
    })
}

startServer().catch((err) => {
    console.error("Failed to start server:", err.message)
    process.exit(1)
})