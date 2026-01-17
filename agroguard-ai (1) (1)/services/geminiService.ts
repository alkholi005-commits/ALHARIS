import { GoogleGenAI, Type, Schema } from "@google/genai";
import { DiagnosisResponse, Language } from "../types";

const GEMINI_API_KEY = process.env.API_KEY || '';

// Define the response schema for strict JSON output
const DIAGNOSIS_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    crop_name: { type: Type.STRING, description: "Name of the crop (e.g., Tomato, Wheat)" },
    is_plant: { type: Type.BOOLEAN, description: "True if the image contains a plant" },
    disease_name: { type: Type.STRING, description: "Name of the disease or 'Healthy'" },
    health_status: { type: Type.STRING, enum: ["healthy", "infected", "unknown"] },
    confidence_score: { type: Type.NUMBER, description: "Confidence percentage 0-100" },
    severity: { type: Type.STRING, enum: ["low", "medium", "high", "none"] },
    description: { type: Type.STRING, description: "Short description of the diagnosis" },
    symptoms: { 
      type: Type.ARRAY, 
      items: { type: Type.STRING },
      description: "List of visible symptoms" 
    },
    treatments: {
      type: Type.OBJECT,
      properties: {
        organic: { type: Type.ARRAY, items: { type: Type.STRING } },
        chemical: { type: Type.ARRAY, items: { type: Type.STRING } },
        prevention: { type: Type.ARRAY, items: { type: Type.STRING } },
        home_remedies: { 
          type: Type.ARRAY, 
          items: { type: Type.STRING }, 
          description: "DIY treatments using common household items (e.g., baking soda, milk, soap)" 
        },
      }
    },
    safety_warning: { type: Type.STRING, description: "Safety warning for chemical treatments if applicable" }
  },
  required: ["crop_name", "is_plant", "health_status", "disease_name", "confidence_score", "treatments"]
};

export const analyzePlantImage = async (base64Image: string, language: Language): Promise<DiagnosisResponse> => {
  if (!GEMINI_API_KEY) {
    throw new Error("API Key is missing");
  }

  const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });
  
  // Clean base64 string if it contains metadata
  const cleanBase64 = base64Image.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, "");

  const langInstruction = language === 'ar' ? 'Respond in Arabic.' : 'Respond in English.';

  const prompt = `
    You are an expert agricultural plant pathologist. 
    Analyze the provided image of a plant/crop.
    Identify the crop, detecting any diseases, pests, or nutrient deficiencies.
    
    ${langInstruction}
    
    Provide a structured diagnosis including:
    1. Disease Name
    2. Severity (Low/Medium/High)
    3. Confidence Score (0-100)
    4. 3-4 distinct symptoms observed.
    5. Treatment options split into:
       - Organic (Commercial organic products)
       - Chemical (Fungicides/Pesticides)
       - Prevention (Cultural practices)
       - Home Remedies (DIY solutions using household items like vinegar, baking soda, soap, milk, ash, etc.)
    6. Specific safety warnings for chemical usage.
    
    If the image is not a plant, set 'is_plant' to false.
    If the plant is healthy, set 'health_status' to 'healthy' and treatments to preventative advice.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: cleanBase64
            }
          },
          { text: prompt }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: DIAGNOSIS_SCHEMA,
        temperature: 0.4, // Lower temperature for more factual analysis
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");

    return JSON.parse(text) as DiagnosisResponse;

  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
};