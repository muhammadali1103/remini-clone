
import { GoogleGenAI } from "@google/genai";
import { EnhancementMode } from "../types";
import { MODE_PROMPTS, SYSTEM_INSTRUCTION } from "../constants";

// Helper to strip the prefix data:image/...;base64,
const extractBase64 = (dataUrl: string): string => {
  return dataUrl.split(',')[1];
};

export const enhanceImage = async (
  imageBase64: string,
  mimeType: string,
  mode: EnhancementMode
): Promise<string> => {
  // Safe access to process.env
  let apiKey: string | undefined;
  try {
     if (typeof process !== 'undefined' && process.env) {
       apiKey = process.env.API_KEY;
     }
  } catch (e) {
    // Ignore error if process is not defined
  }
  
  if (!apiKey) {
    throw new Error("API Key not found. Please ensure process.env.API_KEY is configured.");
  }

  const ai = new GoogleGenAI({ apiKey });
  
  // Clean base64 string
  const cleanBase64 = extractBase64(imageBase64);

  try {
    const prompt = MODE_PROMPTS[mode];

    // Using gemini-2.5-flash-image for speed and efficiency in image editing tasks
    const modelId = 'gemini-2.5-flash-image'; 

    const response = await ai.models.generateContent({
      model: modelId,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: cleanBase64
            }
          },
          {
            text: `${SYSTEM_INSTRUCTION}\n\n${prompt}\n\nPlease generate the enhanced version of the provided image.`
          }
        ]
      }
    });

    // Extract the image from the response
    const candidates = response.candidates;
    if (!candidates || candidates.length === 0) {
      throw new Error("No candidates returned from Gemini.");
    }

    const candidate = candidates[0];

    // Defensive check: candidate.content might be undefined if the model stopped due to safety settings
    if (!candidate.content) {
      if (candidate.finishReason) {
         throw new Error(`AI processing stopped. Reason: ${candidate.finishReason}. The image might have violated safety policies.`);
      }
      throw new Error("The AI returned a candidate but no content.");
    }

    const parts = candidate.content.parts;
    
    // Defensive check: parts array existence
    if (!parts || parts.length === 0) {
      throw new Error("The AI returned content without any parts.");
    }

    let enhancedImageData: string | undefined;

    for (const part of parts) {
      if (part.inlineData && part.inlineData.data) {
        enhancedImageData = part.inlineData.data;
        break; 
      }
    }

    if (!enhancedImageData) {
      // Sometimes the model might refuse or return text only.
      // Check if there is text explaining why.
      const textPart = parts.find(p => p.text);
      if (textPart) {
        throw new Error(`AI Response: ${textPart.text}`);
      }
      throw new Error("The AI processed the request but did not return an image. Please try a different mode.");
    }

    // Return as a full data URL for easy display
    // Note: Gemini usually returns image/png or image/jpeg. 
    // We assume PNG based on the prompt "Output a clean... PNG".
    return `data:image/png;base64,${enhancedImageData}`;

  } catch (error: any) {
    console.error("Gemini Enhancement Error:", error);
    throw new Error(error.message || "Failed to enhance image.");
  }
};
