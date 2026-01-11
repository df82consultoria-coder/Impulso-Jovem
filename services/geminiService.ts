
import { GoogleGenAI, Type } from "@google/genai";
import { BusinessIdea, DetailedPlan } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const analyzeBusinessIdea = async (idea: BusinessIdea) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Você é um mentor especialista em microempreendedorismo para jovens brasileiros.
      Analise esta ideia de negócio para um contexto de bairro/comunidade:
      Problema: ${idea.problem}
      Solução: ${idea.solution}
      Público: ${idea.customer}
      
      Forneça um feedback realista, motivador e estratégico. Liste 3 passos práticos de baixo investimento e um slogan poderoso.
      Atribua uma nota de viabilidade de 1 a 100.`,
      config: {
        systemInstruction: "Seja encorajador, use gírias leves se apropriado, mas mantenha o profissionalismo financeiro. Foque em soluções que não exijam capital inicial alto.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            feedback: { type: Type.STRING },
            steps: { type: Type.ARRAY, items: { type: Type.STRING } },
            slogan: { type: Type.STRING },
            estimatedValue: { type: Type.STRING },
            qualityScore: { type: Type.INTEGER }
          },
          required: ["feedback", "steps", "slogan", "estimatedValue", "qualityScore"]
        }
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Gemini Error:", error);
    return null;
  }
};

export const getCitiesByRegion = async (region: string): Promise<string[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Liste todas as cidades da região ${region} do estado de Pernambuco. Retorne apenas os nomes das cidades separados por vírgula.`,
      config: {
        systemInstruction: "Você é um assistente geográfico especialista em Pernambuco. Retorne apenas a lista de nomes sem numeração.",
      }
    });
    const text = response.text || "";
    return text.split(',').map(s => s.trim()).filter(s => s.length > 0).sort();
  } catch (error) {
    console.error("Error fetching cities:", error);
    return [];
  }
};

export const getCityNeighborhoods = async (city: string): Promise<string[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Liste TODOS os bairros oficiais da cidade de ${city}, Pernambuco. Retorne apenas os nomes dos bairros separados por vírgula. Não inclua texto introdutório.`,
      config: {
        systemInstruction: "Você é um assistente geográfico focado em Pernambuco. Retorne apenas a lista de nomes sem numeração.",
      }
    });
    
    const text = response.text || "";
    return text.split(',').map(s => s.trim()).filter(s => s.length > 0).sort();
  } catch (error) {
    console.error("Error fetching neighborhoods:", error);
    return [];
  }
};

export const searchLocalDemands = async (city: string, neighborhood: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Aja como um analista de mercado local. Identifique 10 oportunidades reais de prestação de serviço ou pequenos negócios para jovens (15-29 anos) no bairro ${neighborhood} em ${city}, PE.
      Para cada oportunidade, use OBRIGATORIAMENTE este formato:
      **Nome da Oportunidade** Explicação detalhada do porquê isso é uma carência baseada no que existe (ou não existe) no Google Maps.
      
      Cite estabelecimentos reais como referência no texto da explicação, mas não crie links manuais.`,
      config: {
        tools: [{ googleMaps: {} }],
      },
    });

    return {
      text: response.text || '',
      links: response.candidates?.[0]?.groundingMetadata?.groundingChunks || []
    };
  } catch (error) {
    console.error("Maps Grounding Error:", error);
    return null;
  }
};

export const elaborateDetailedPlan = async (idea: BusinessIdea, basicFeedback: string): Promise<DetailedPlan | null> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `Crie um plano detalhado: ${idea.solution}. Problema: ${idea.problem}. Feedback prévio: ${basicFeedback}.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            execution: { type: Type.ARRAY, items: { type: Type.STRING } },
            pricing: {
              type: Type.OBJECT,
              properties: {
                method: { type: Type.STRING },
                suggestedValue: { type: Type.STRING },
                explanation: { type: Type.STRING }
              }
            },
            routine: { type: Type.ARRAY, items: { type: Type.STRING } },
            growth: { type: Type.STRING }
          }
        }
      }
    });
    return JSON.parse(response.text || '{}');
  } catch (error) {
    return null;
  }
};
