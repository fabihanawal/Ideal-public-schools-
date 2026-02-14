
import { GoogleGenAI } from "@google/genai";

const SCHOOL_CONTEXT = `
You are an AI assistant for Ideal Public School and College, Jessore (আইডিয়াল পাবলিক স্কুল এন্ড কলেজ, যশোর).
Details:
- Admissions open for 2026 session from Nursery to Class 10.
- Features: Experienced teachers, disciplined environment, modern multimedia classrooms, computer lab, rich library, co-curricular activities, moral education, personality development.
- Regular exams and student evaluation.
- Address: Ideal Public School and College, Jessore.
- Contact: +880 1711-988399.
- Motto: "Education is the first step towards a better future." (শিক্ষা হোক উন্নত ভবিষ্যতের প্রথম পদক্ষেপ)

Answer questions in Bengali gracefully. Be polite and helpful to parents and students.
`;

export async function askGemini(prompt: string) {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: SCHOOL_CONTEXT,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "দুঃখিত, বর্তমানে তথ্য প্রদানে সমস্যা হচ্ছে। অনুগ্রহ করে আমাদের ফোন নম্বরে (+880 1711-988399) যোগাযোগ করুন।";
  }
}
