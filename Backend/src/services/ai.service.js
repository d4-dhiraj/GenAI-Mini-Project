const { z } = require("zod");
const { zodToJsonSchema } = require("zod-to-json-schema");

// 1. Zod Schema
const interviewReportSchema = z.object({
  matchScore: z
    .number()
    .min(0)
    .max(100)
    .describe("The match score between 0 and 100."),

  technicalQuestions: z
    .array(
      z.object({
        question: z.string(),
        intension: z.string(),
        answer: z.string(),
      })
    )
    .min(5),

  behavioralQuestions: z
    .array(
      z.object({
        question: z.string(),
        intension: z.string(),
        answer: z.string(),
      })
    )
    .min(5),

  skillGaps: z.array(
    z.object({
      skill: z.string(),
      severity: z.enum(["low", "medium", "high"]),
    })
  ),

  preparationPlan: z
    .array(
      z.object({
        day: z.number(),
        focus: z.string(),
        tasks: z.array(z.string()),
      })
    )
    .min(5),
});

async function generateInterviewReport({ resume, selfDescription, jobDescription }) {
  const apiKey = process.env.GROQ_API_KEY || process.env.GROK_API_KEY;

  if (!apiKey) {
    throw new Error("GROQ_API_KEY is missing from environment variables.");
  }

  // Exact JSON Template example for model to mimic
  const jsonExampleTemplate = {
    matchScore: 85,
    technicalQuestions: [
      {
        question: "Sample technical question?",
        intension: "Interviewer intention here...",
        answer: "Detailed answer approach here..."
      },
      {
        question: "Sample technical question 2?",
        intension: "Interviewer intention here...",
        answer: "Detailed answer approach here..."
      },
      {
        question: "Sample technical question 3?",
        intension: "Interviewer intention here...",
        answer: "Detailed answer approach here..."
      },
      {
        question: "Sample technical question 4?",
        intension: "Interviewer intention here...",
        answer: "Detailed answer approach here..."
      },
      {
        question: "Sample technical question 5?",
        intension: "Interviewer intention here...",
        answer: "Detailed answer approach here..."
      }
    ],
    behavioralQuestions: [
      {
        question: "Sample behavioral question?",
        intension: "Interviewer intention here...",
        answer: "Detailed STAR method answer..."
      },
      {
        question: "Sample behavioral question 2?",
        intension: "Interviewer intention here...",
        answer: "Detailed STAR method answer..."
      },
      {
        question: "Sample behavioral question 3?",
        intension: "Interviewer intention here...",
        answer: "Detailed STAR method answer..."
      },
      {
        question: "Sample behavioral question 4?",
        intension: "Interviewer intention here...",
        answer: "Detailed STAR method answer..."
      },
      {
        question: "Sample behavioral question 5?",
        intension: "Interviewer intention here...",
        answer: "Detailed STAR method answer..."
      }
    ],
    skillGaps: [
      { skill: "Docker", severity: "high" }
    ],
    preparationPlan: [
      { day: 1, focus: "Topic name", tasks: ["Task 1", "Task 2"] },
      { day: 2, focus: "Topic name", tasks: ["Task 1", "Task 2"] },
      { day: 3, focus: "Topic name", tasks: ["Task 1", "Task 2"] },
      { day: 4, focus: "Topic name", tasks: ["Task 1", "Task 2"] },
      { day: 5, focus: "Topic name", tasks: ["Task 1", "Task 2"] },
      { day: 6, focus: "Topic name", tasks: ["Task 1", "Task 2"] },
      { day: 7, focus: "Topic name", tasks: ["Task 1", "Task 2"] }
    ]
  };

  const systemMessage = `You are an AI that outputs STRICT RAW JSON matching an exact structure.

CRITICAL RULES:
1. "technicalQuestions" MUST be an array of EXACTLY 5 OBJECTS, each containing "question", "intension", and "answer". DO NOT send strings!
2. "behavioralQuestions" MUST be an array of EXACTLY 5 OBJECTS, each containing "question", "intension", and "answer".
3. "preparationPlan" MUST be an ARRAY of OBJECTS spanning 5 to 7 days, NOT an object.
4. "severity" in skillGaps MUST strictly be "low", "medium", or "high".

EXPECTED EXACT OUTPUT STRUCTURE EXAMPLE:
${JSON.stringify(jsonExampleTemplate, null, 2)}

Return valid raw JSON only. Do not wrap in Markdown blocks.`;

  const userPrompt = `Candidate Details:
- Resume: ${resume}
- Self Description: ${selfDescription}
- Job Description: ${jobDescription}`;

  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: process.env.GROQ_MODEL || "llama-3.3-70b-versatile",
      messages: [
        { role: "system", content: systemMessage },
        { role: "user", content: userPrompt },
      ],
      response_format: { type: "json_object" },
      temperature: 0.1,
      max_tokens: 4500,
    }),
  });

  const responseData = await response.json();

  if (!response.ok) {
    throw new Error(responseData?.error?.message || "Groq API request failed.");
  }

  let content = responseData?.choices?.[0]?.message?.content;

  if (!content) {
    throw new Error("No response content received from Groq API.");
  }

  content = content
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/```$/i, "")
    .trim();

  const report = JSON.parse(content);

  // Validate with Zod
  return interviewReportSchema.parse(report);
}

module.exports = generateInterviewReport;