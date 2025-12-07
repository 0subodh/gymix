import { GoogleGenAI } from "@google/genai";

// Initialize Gemini Client
// In a real app, ensure API_KEY is set in environment variables
const apiKey = process.env.API_KEY || 'dummy-key'; 
const ai = new GoogleGenAI({ apiKey });

export const generateGeminiResponse = async (prompt: string, context: string): Promise<string> => {
  if (!process.env.API_KEY) {
    return "API Key is missing. Please configure your environment to use the AI Assistant.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Context: ${context}\n\nUser Query: ${prompt}\n\nPlease provide a helpful, concise, and professional response acting as an AI assistant for a Gym Management System called Gymix.`,
    });

    return response.text || "I couldn't generate a response at this time.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I encountered an error while processing your request. Please check your connection or API key.";
  }
};

export const analyzeFoodImage = async (base64Image: string, mimeType: string): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing");
  }

  try {
    const prompt = `
      Analyze this image of food. 
      1. Identify the food items present.
      2. Estimate the total calories.
      3. Estimate the macros (Protein, Carbs, Fat) in grams.
      4. Provide a brief health tip regarding this meal.

      Return the response in strict JSON format like this:
      {
        "foodName": "Grilled Chicken Salad",
        "calories": 450,
        "macros": {
          "protein": "40g",
          "carbs": "15g",
          "fat": "20g"
        },
        "breakdown": ["Grilled Chicken Breast (200g)", "Mixed Greens", "Olive Oil Dressing"],
        "healthTip": "Great source of lean protein! Consider adding more leafy greens for volume."
      }
      Do not wrap in markdown code blocks. Just return the raw JSON string.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Image
            }
          },
          { text: prompt }
        ]
      }
    });

    return response.text || "{}";
  } catch (error) {
    console.error("Gemini Image Analysis Error:", error);
    throw error;
  }
};