import { GoogleGenAI } from '@google/genai';

export class LLMProviderService {
  private ai: GoogleGenAI | null = null;

  constructor() {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey && apiKey !== 'your_gemini_api_key_here') {
      this.ai = new GoogleGenAI({ apiKey });
    } else {
      console.warn("GEMINI_API_KEY not provided or invalid. LLM features will be disabled/mocked.");
    }
  }

  async generateResponse(systemPrompt: string, history: any[], userMessage: string): Promise<string> {
    if (!this.ai) {
      return this.generateFallbackResponse(userMessage);
    }

    try {
      // Create a ChatSession using the new SDK
      const response = await this.ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [
          ...history,
          { role: 'user', parts: [{ text: userMessage }] }
        ],
        config: {
          systemInstruction: systemPrompt,
          temperature: 0.7,
        }
      });

      return response.text || this.generateFallbackResponse(userMessage);
    } catch (error) {
      console.error("LLM Generation Error:", error);
      return this.generateFallbackResponse(userMessage);
    }
  }

  private generateFallbackResponse(userMessage: string): string {
    return JSON.stringify({
      message: "I'm currently running in fallback mode because my AI provider is unreachable or unconfigured. However, based on what I know about carbon footprints, reducing meat consumption and optimizing home heating are generally great steps! Please check your API keys.",
      recommendations: []
    });
  }
}
