
import { GoogleGenAI } from "@google/genai";

export async function askGemini(prompt: string, systemInstruction: string) {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "দুঃখিত, বর্তমানে তথ্য প্রদানে সমস্যা হচ্ছে। অনুগ্রহ করে আমাদের ফোন নম্বরে যোগাযোগ করুন।";
  }
}
