
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const analyzeIdentityDocument = async (base64Image: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        {
          parts: [
            { text: "Analise esta imagem de documento de identidade moçambicano (BI ou DIRE). Verifique se parece autêntico e extraia o nome completo e o número do documento se possível. Responda apenas em JSON." },
            { inlineData: { mimeType: 'image/jpeg', data: base64Image.split(',')[1] || base64Image } }
          ]
        }
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            isValid: { type: Type.BOOLEAN },
            name: { type: Type.STRING },
            documentNumber: { type: Type.STRING },
            confidence: { type: Type.NUMBER },
            reason: { type: Type.STRING }
          },
          required: ["isValid", "reason"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Erro ao analisar documento:", error);
    return { isValid: false, reason: "Falha na comunicação com o servidor de IA." };
  }
};

export const getBakeryTips = async (prompt: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      systemInstruction: "Você é um consultor especialista da Liga Panificadora de Moçambique. Forneça conselhos práticos sobre panificação, gestão de padarias e leis laborais de Moçambique."
    }
  });
  return response.text;
};
