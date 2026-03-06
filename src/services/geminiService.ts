import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { AiParams } from "../types";

const apiKey = process.env.GEMINI_API_KEY;

export const sendMessageToGemini = async (
  message: string, 
  history: { role: 'user' | 'assistant', parts: { text: string }[] }[],
  params: AiParams
) => {
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not set');
  }

  const ai = new GoogleGenAI({ apiKey });
  
  // Construct system instruction with templates
  let systemInstruction = params.globalDirectives + '\n\n' + params.mainPrompt + '\n\n' + params.auxiliaryPrompt;
  
  if (params.worldInfo) {
    systemInstruction += '\n\n' + params.worldInfoTemplate.replace('{0}', params.worldInfo);
  }
  
  if (params.scenario) {
    systemInstruction += '\n\n' + params.scenarioTemplate.replace('{{scenario}}', params.scenario);
  }
  
  if (params.charPersonality) {
    systemInstruction += '\n\n' + params.charConfigTemplate
      .replace('{{char}}', params.charName)
      .replace('{{personality}}', params.charPersonality);
  }

  // Add thinking instruction
  systemInstruction += "\n\n在回答之前，请先进行思考，并将思考过程放在 <thinking> 标签中。你的回答应该专业、准确且友好。";

  const response: GenerateContentResponse = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [
      ...history,
      { role: 'user', parts: [{ text: message }] }
    ],
    config: {
      systemInstruction,
      temperature: params.temperature,
      topP: params.topP,
      maxOutputTokens: params.maxResponseLength,
      seed: params.seed !== -1 ? params.seed : undefined,
      // Note: frequencyPenalty and presencePenalty are not directly supported by Gemini SDK yet
      // but we can pass them if the API supports it in the future.
    }
  });

  const text = response.text || '';
  
  // Extract thinking process if present
  const thinkingMatch = text.match(/<thinking>([\s\S]*?)<\/thinking>/);
  const thinking = thinkingMatch ? thinkingMatch[1].trim() : undefined;
  const content = text.replace(/<thinking>[\s\S]*?<\/thinking>/, '').trim();

  return { content, thinking };
};
