/* eslint-disable @typescript-eslint/no-explicit-any */
import { GoogleGenAI, Type } from "@google/genai";
import type {
  Workshop,
  GroundingSource,
  CarInfoResult,
  CarSpecs,
} from "../types/types";

export interface DiagnosisResult {
  diagnosis: string;
  recommendations: Workshop[];
  groundingSources: GroundingSource[];
}

/**
 * Parse Gemini AI response into diagnosis and workshops
 */
function parseGeminiResponse(responseText: string): {
  diagnosis: string;
  recommendations: Workshop[];
} {
  const sections = responseText.split("### ხელოსნების რეკომენდაცია");
  const diagnosis = sections[0]?.replace("### AI დიაგნოსტიკა", "").trim() || "";

  if (sections.length < 2) {
    return { diagnosis, recommendations: [] };
  }

  const recommendationsText = sections[1];
  const workshopBlocks = recommendationsText
    .split("**სახელი:**")
    .filter((block) => block.trim() !== "");

  const recommendations: Workshop[] = workshopBlocks.map((block) => {
    const nameMatch = block.match(/^(.*?)\n/);
    const addressMatch = block.match(/\*\*მისამართი:\*\*\s*(.*?)\n/);
    const phoneMatch = block.match(/\*\*ტელეფონის ნომერი:\*\*\s*(.*?)(?:\n|$)/);

    return {
      name: nameMatch?.[1]?.trim() || "ინფორმაცია არაა",
      address: addressMatch?.[1]?.trim() || "ინფორმაცია არაა",
      phone: phoneMatch?.[1]?.trim() || "ინფორმაცია არაა",
    };
  });

  return { diagnosis, recommendations };
}

function safeText(text?: string): string {
  return text ?? "";
}

/**
 * Get AI diagnosis and recommended workshops
 */
export async function getDiagnosisAndRecommendations(
  make: string,
  model: string,
  year: string,
  problem: string,
): Promise<DiagnosisResult> {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY გარემოს ცვლადი არ არის მითითებული.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const textPrompt = `
You are a helpful car assistant in Tbilisi, Georgia. Your entire response must be in Georgian.

A user has the following car problem:

- Make (მარკა): ${make}
- Model (მოდელი): ${model}
- Year (გამოშვების წელი): ${year}
- Problem (პრობლემა): ${problem}

Please do the following:

1. **AI Diagnosis (AI დიაგნოსტიკა):** Provide a diagnosis and required service.

2. **Workshop Recommendation (ხელოსნების რეკომენდაცია):** Find 3-5 workshops in Tbilisi.

Structure your response exactly like this:

### AI დიაგნოსტიკა
[Your diagnosis here]

### ხელოსნების რეკომენდაცია
**სახელი:** ...
**მისამართი:** ...
**ტელეფონის ნომერი:** ...
`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: textPrompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const responseText = safeText(response.text);
    const parsedData = parseGeminiResponse(responseText);

    const groundingChunks =
      response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];

    const groundingSources: GroundingSource[] = groundingChunks
      .filter((chunk: any) => chunk?.web?.uri && chunk?.web?.title)
      .map((chunk: any) => ({
        uri: chunk.web.uri,
        title: chunk.web.title,
      }));

    return {
      ...parsedData,
      groundingSources,
    };
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("დაფიქსირდა შეცდომა AI-სთან დაკავშირებისას.");
  }
}

/**
 * Get car specifications only (no images)
 */
export async function getCarInfo(
  make: string,
  model: string,
  year: string,
): Promise<CarInfoResult | null> {
  if (!process.env.API_KEY) {
    return null;
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const specsResponse = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Provide specs for ${year} ${make} ${model} in JSON with: horsepower, torque, weight, engineSize`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            horsepower: { type: Type.STRING },
            torque: { type: Type.STRING },
            weight: { type: Type.STRING },
            engineSize: { type: Type.STRING },
          },
        },
      },
    });

    if (!specsResponse.text) {
      throw new Error("Specs response is empty");
    }

    const specs = JSON.parse(specsResponse.text) as CarSpecs;

    return {
      imageUrls: [],
      specs,
    };
  } catch (error) {
    console.error("Error fetching car info:", error);
    return null;
  }
}
