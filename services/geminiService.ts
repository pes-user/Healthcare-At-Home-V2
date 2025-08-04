
import { GoogleGenAI } from "@google/genai";
import { GenerateContentResponse } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("Gemini API key not found. AI features will be disabled.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const getAiCareAdvice = async (symptoms: string): Promise<string> => {
  if (!API_KEY) {
    return "The AI Care Assistant is currently unavailable. Please check the API key configuration.";
  }

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `A user is asking for general health advice based on their symptoms. Please provide a helpful, safe, and general response. IMPORTANT: You must include a clear disclaimer that you are an AI assistant and not a medical professional, and that the user should consult a real doctor for any medical concerns. User's symptoms: "${symptoms}"`,
        config: {
            systemInstruction: "You are aencourage friendly and helpful AI Care Assistant for a health platform. Your primary goal is to provide general guidance and strongly encourage users to consult with human medical professionals. Do not provide diagnoses or prescriptions.",
            temperature: 0.5,
        }
    });

    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return "Sorry, I encountered an error while processing your request. Please try again later.";
  }
};
