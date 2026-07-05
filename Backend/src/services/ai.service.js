const { GoogleGenAI } = require("@google/genai");
const dotenv = require("dotenv");

dotenv.config();

const apiKey = process.env.GOOGLE_API_KEY || process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({ apiKey });

async function generateText() {
    try {
        if (!apiKey) {
            console.error("Google API key is missing. Set GOOGLE_API_KEY or GEMINI_API_KEY in your .env file.");
            return;
        }

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: "Hello gemini! Explain what AI is in simple words.",
        });

        const text = response?.text || response?.candidates?.[0]?.content?.parts?.[0]?.text || "No response text returned.";
        console.log("Generated Text:", text);
    } catch (error) {
        console.error("Error generating text:", error);
    }
}

module.exports = {
    generateText
};