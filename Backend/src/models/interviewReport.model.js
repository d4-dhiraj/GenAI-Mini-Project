<<<<<<< HEAD
const mongoose = require('mongoose');


const technicalQuestionSchema = new mongoose.Schema({
    question: {
        type: String,
        required: [ true, "Technical question is required" ]
    },
    intention: {
        type: String,
        required: [ true, "Intention is required" ]
    },
    answer: {
        type: String,
        required: [ true, "Answer is required" ]
    }
}, {
    _id: false
=======
const mongoose = require("mongoose");



/**
 * - job description schema: String
 * - resume text: String
 * - self description: String
 * 
 * 
 * - matchscore: Number
 * - Technical Questions : 
 *      [{
 *         question: "",
 *         answer: "",
 *         intension:"",
 *      }]
 * - Behavioral Questions: 
 *       [{
 *         question: "",
 *         answer: "",
 *         intension:"",
 *      }]
 * - Skill Gap: [{
 *      skill: "",
 *      severity: {
 *          type: String,
 *          enum: ["low", "medium", "high"]
 *      },
 * }]
 * - Preparation Plan: [{
 *      day: Number,
 *      focus: String,
 *      task: [String]
 * }]
 */
const technicalQuestionSchema = new mongoose.Schema({
    question: {
        type: String,
        required: [true, "Technical question is required"]
    },
    intension: {
        type: String,
        required: [true, "Intension is required"]
    },
    answer: {
        type: String,
        required: [true, "Answer is required"]
    }
}, {
    _id: false,
>>>>>>> genai/main
})

const behavioralQuestionSchema = new mongoose.Schema({
    question: {
        type: String,
<<<<<<< HEAD
        required: [ true, "Technical question is required" ]
    },
    intention: {
        type: String,
        required: [ true, "Intention is required" ]
    },
    answer: {
        type: String,
        required: [ true, "Answer is required" ]
    }
}, {
    _id: false
=======
        required: [true, "Technical question is required"]
    },
    intension: {
        type: String,
        required: [true, "Intension is required"]
    },
    answer: {
        type: String,
        required: [true, "Answer is required"]
    }
}, {
    _id: false,
>>>>>>> genai/main
})

const skillGapSchema = new mongoose.Schema({
    skill: {
        type: String,
<<<<<<< HEAD
        required: [ true, "Skill is required" ]
    },
    severity: {
        type: String,
        enum: [ "low", "medium", "high" ],
        required: [ true, "Severity is required" ]
    }
}, {
    _id: false
=======
        required: [true, "Skill is required"]
    },
    severity:{
        type: String,
        enum: ["low", "medium", "high"],
        required: [true, "severity is required"]
    }
},{
    _id: false,
>>>>>>> genai/main
})

const preparationPlanSchema = new mongoose.Schema({
    day: {
        type: Number,
<<<<<<< HEAD
        required: [ true, "Day is required" ]
    },
    focus: {
        type: String,
        required: [ true, "Focus is required" ]
    },
    tasks: [ {
        type: String,
        required: [ true, "Task is required" ]
    } ]
=======
        required: [true, "Day is required"],
    },
    focus: {
        type: String,
        required: [true, "Focus is required"]
    },
    tasks: [{
        type: String,
        required: [true, "Task is required"]
    }]
>>>>>>> genai/main
})

const interviewReportSchema = new mongoose.Schema({
    jobDescription: {
        type: String,
<<<<<<< HEAD
        required: [ true, "Job description is required" ]
=======
        required: [true, "Job description is required"],
>>>>>>> genai/main
    },
    resume: {
        type: String,
    },
    selfDescription: {
        type: String,
<<<<<<< HEAD
=======

>>>>>>> genai/main
    },
    matchScore: {
        type: Number,
        min: 0,
        max: 100,
    },
<<<<<<< HEAD
    technicalQuestions: [ technicalQuestionSchema ],
    behavioralQuestions: [ behavioralQuestionSchema ],
    skillGaps: [ skillGapSchema ],
    preparationPlan: [ preparationPlanSchema ],
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users"
    },
    title: {
        type: String,
        required: [ true, "Job title is required" ]
    }
}, {
    timestamps: true
})


const interviewReportModel = mongoose.model("InterviewReport", interviewReportSchema);

module.exports = interviewReportModel;  
=======
    technicalQuestions: [technicalQuestionSchema],
    behavioralQuestions: [behavioralQuestionSchema],
    skillGaps: [skillGapSchema],
    preparationPlan: [preparationPlanSchema],
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users"
    }
},{
    timestamps: true,
})



const interviewReportModel = mongoose.model("InterviewReport", interviewReportSchema);

module.exports = interviewReportModel;
>>>>>>> genai/main
