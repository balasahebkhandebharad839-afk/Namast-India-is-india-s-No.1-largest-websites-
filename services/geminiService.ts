import { GoogleGenAI } from "@google/genai";

// Ensure the API key is available
const apiKey = process.env.API_KEY || '';

const ai = new GoogleGenAI({ apiKey });

export const getTravelAdvice = async (prompt: string): Promise<string> => {
  if (!apiKey) {
    return "Please configure your API_KEY to use the AI Travel Guide feature.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: `You are an expert, enthusiastic, and culturally respectful travel guide for India. 
        Your goal is to inspire users to visit India. 
        Keep your answers concise (under 200 words unless asked for an itinerary), formatted nicely with Markdown. 
        Use bullet points for lists. 
        When suggested, mention specific local dishes or hidden gems.
        Tone: Warm, welcoming, 'Namaste'.`,
      },
    });

    return response.text || "I couldn't generate travel advice at the moment. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I encountered an issue connecting to the travel mainframe. Please try again later.";
  }
};