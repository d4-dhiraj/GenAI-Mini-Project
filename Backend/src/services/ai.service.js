const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_GENAI_API_KEY,
});

async function invokeGeminiAi() {
  try {
    console.log("API Key:", process.env.GOOGLE_GENAI_API_KEY?.slice(0, 10) + "...");
    console.log("Using model: gemini-2.5-flash");

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: "Hello Gemini! Explain what an interview is.",
    });

    console.log(response.text);
  } catch (err) {
    console.error("Error:");
    console.dir(err, { depth: null });
  }
}

module.exports = invokeGeminiAi;