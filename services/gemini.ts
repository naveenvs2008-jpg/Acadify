import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const getStudyTip = async (topic: string): Promise<string> => {
  if (!apiKey) return "Please configure your API Key to get AI study tips.";
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Give me a short, motivating study tip or strategy for a university student focusing on: ${topic}. Keep it under 50 words.`,
    });
    return response.text || "Keep pushing forward! You're doing great.";
  } catch (error) {
    console.error("Error fetching study tip:", error);
    return "Stay organized and take breaks!";
  }
};
