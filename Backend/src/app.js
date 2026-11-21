<<<<<<< HEAD
const express = require("express")
const cookieParser = require("cookie-parser")
const cors = require("cors")

const app = express()

app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true
}))

/* require all the routes here */
const authRouter = require("./routes/auth.routes")
const interviewRouter = require("./routes/interview.routes")


/* using all the routes here */
app.use("/api/auth", authRouter)
app.use("/api/interview", interviewRouter)

app.use((err, req, res, next) => {
    console.error(`${req.method} ${req.originalUrl}:`, err.message)

    if (res.headersSent) {
        return next(err)
    }

    const status = err.message.includes("GOOGLE_GENAI_API_KEY") ? 503 : 500
    res.status(status).json({
        message: status === 503
            ? "AI service is not configured. Add GOOGLE_GENAI_API_KEY to Backend/.env."
            : "Unable to generate the interview report. Check the backend logs for details."
    })
})


module.exports = app
=======
const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: "http://localhost:5173",
    credentials:true
}))
// require all the routes here
const authRouter = require("./routes/auth.route");
const interviewRouter = require("./routes/interview.route");

//using all the routes here
app.use("/api/auth", authRouter);
app.use("/api/interview", interviewRouter);




module.exports = app;
>>>>>>> genai/main
