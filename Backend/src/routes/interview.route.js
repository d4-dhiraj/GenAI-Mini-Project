const express = require("express");
const authMiddleware = require("../middlewares/auth.middlewares");
const interviewContoller = require("../controller/interview.controller");
const upload = require("../middlewares/file.middlewares");


const interviewRouter = express.Router()



/**
 * @route POST /api/interview/
 * @description generate new interview report on the basis of user self description, resume pdf, and job description
 * @access private
 */

interviewRouter.post("/", authMiddleware.authUser, upload.single("resume"), interviewContoller.generateInterViewReportController);

module.exports = interviewRouter;