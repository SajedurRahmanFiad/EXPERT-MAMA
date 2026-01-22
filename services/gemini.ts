
import { GoogleGenAI, Type } from "@google/genai";
import { ServiceCategory } from "../types";

// Always use a named parameter and direct process.env.API_KEY.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const diagnoseProblem = async (userInput: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `User Problem: "${userInput}"
      
      Categorize this problem into one of the following home service categories:
      - Cleaning
      - Electrician
      - Fridge & AC
      - Plumber
      - Gas & Stove
      - Pest Control
      
      Respond only with the category name.`,
      config: {
        temperature: 0.1,
        topK: 64,
        topP: 0.95,
      }
    });

    const text = response.text;
    if (!text) {
      console.warn("Gemini returned empty text for diagnosis.");
      return null;
    }
    
    const category = text.trim();
    return category as ServiceCategory;
  } catch (error) {
    console.error("Diagnosis failed:", error);
    return null;
  }
};

export const getSmartRecommendation = async (userInput: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `The user said: "${userInput}". 
      As 'Expert Mama' AI assistant, analyze the problem and provide:
      1. A professional title for the service needed.
      2. A short description of what a "Mama" will do to fix it.
      3. An estimated difficulty level (Low, Medium, High).`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            solution: { type: Type.STRING },
            difficulty: { type: Type.STRING }
          },
          required: ["title", "solution", "difficulty"],
          propertyOrdering: ["title", "solution", "difficulty"]
        }
      }
    });

    const text = response.text;
    if (!text) {
      console.warn("Gemini returned empty text for recommendation.");
      return null;
    }

    return JSON.parse(text);
  } catch (error) {
    console.error("Smart Recommendation failed:", error);
    return null;
  }
};
