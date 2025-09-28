const { GoogleGenerativeAI } = require("@google/generative-ai");

const API_KEY = process.env.REACT_APP_GEMINI_API_KEY || "AIzaSyDECY-8VwYBNycRspzhYj_m51sN1jW11ek";
const genAI = new GoogleGenerativeAI(API_KEY);

async function getGeminiResponse(prompt) {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const result = await model.generateContent(prompt);
    return result.response.text();
  } catch (err) {
    console.error("Gemini API error:", err);
    return "Sorry, I had trouble connecting to Gemini.";
  }
}
