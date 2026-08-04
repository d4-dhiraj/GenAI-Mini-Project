const { GoogleGenAI } = require("@google/genai");
const {z} = require("zod")
const {zodToJsonSchema} = require("zod-to-json-schema")


const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_GENAI_API_KEY,
});


const interviewReportSchema = z.object({ 
  matchScore: z.number().min(0).max(100).describe("The match score(0 to 100) between the candidate's profile and the job describe, indicating how well the candidate fits the role."),

  technicalQuestions: z.array(z.object({
    question: z.string().describe("The technical question can be  asked in the interview"),
    intension: z.string().describe("The intention of the interviewer behind asking the question"),
    answer: z.string().describe("How to answer the question in a good way, what points to cover, what approach to take, what mistakes to avoid etc."),
  })).describe("Technical questions are asked to assess the candidate's technical knowledge, problem-solving skills, and ability to apply their knowledge in practical scenarios."),

  behavioralQuestions: z.array(z.object({
    question: z.string().describe("The behavioral question can be asked in the interview"),
    intension: z.string().describe("The intention of the interviewer behind asking the question"),
    answer: z.string().describe("How to answer the question in a good way, what points to cover, what approach to take, what mistakes to avoid etc."),
  })).describe("Behavioral questions are asked to understand the candidate's personality, work ethic, and how they handle various situations."),

  skillGaps: z.array(z.object({
    skill: z.string().describe("The skill that the candidate is lacking or needs improvement in"),
    severity: z.enum(["low", "medium", "high"]).describe("The severity of the skill gap, indicating how critical it is for the candidate to improve in that area"),
  })).describe("list of skill gaps that the candidate has, along with their severity, to help the candidate understand areas for improvement and focus on enhancing their skills."),

  preparationPlan: z.array(z.object({
    day: z.number().describe("The day number in the preparation plan"),
    focus: z.string().describe("The main focus or topic to be covered on that day"),
    tasks: z.array(z.string()).describe("A list of tasks or activities to be completed on that day to prepare for the interview"),
  })).describe("A structured preparation plan that outlines the daily focus and tasks to help the candidate effectively prepare for the interview, ensuring they cover all necessary topics and skills."),
})


async function generateInterviewReport({resume, selfDescription, jobDescription}) {

  const prompt = `Generate an interview report based on the following information:
                  Resume: ${resume}
                  Self Description: ${selfDescription}
                  Job Description: ${jobDescription}`

  const response = await ai.models.generateContent({
    model: "gemini-1.5-flash-8b",
    contents: prompt,
    config:{
      responseMimeType: "application/json",
      responseJsonSchema: zodToJsonSchema(interviewReportSchema)
    }
  })

  console.log(JSON.parse(response.text))
}

module.exports = generateInterviewReport;