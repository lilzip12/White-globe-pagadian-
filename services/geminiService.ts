import { GoogleGenAI } from "@google/genai";

export async function generateServiceDescription(service: string, userNotes: string): Promise<string> {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    // FIX: Refactored to use systemInstruction for better prompt structure as per Gemini API guidelines.
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Based on the service category "${service}" and the user's brief notes "${userNotes}", generate the service request description.`,
      config: {
        systemInstruction: `You are an assistant helping a user book a service in Pagadian City.
Generate a clear, concise, and professional service request description that can be sent to a service provider.
The description should be just a few sentences. Do not add any preamble or sign-off.
For example, if the service is "Deep Cleaning" and notes are "2 bedrooms, dusty", a good response would be:
"Requesting a deep cleaning service for a residential unit with two bedrooms. The primary concern is heavy dust accumulation."`,
      },
    });

    return response.text.trim();
  } catch (error) {
    console.error("Error generating service description:", error);
    return "Could not generate a description at this time. Please describe your needs manually.";
  }
}
