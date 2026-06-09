import { PromptService } from './prompt.service';
import { MemoryService } from './memory.service';
import { LLMProviderService } from './llm-provider.service';
import { ValidationService } from './validation.service';
import prisma from '../../utils/prisma';

export class AIService {
  private llmProvider: LLMProviderService;

  constructor() {
    this.llmProvider = new LLMProviderService();
  }

  async processChat(userId: string, rawInput: string) {
    try {
      // 1. Sanitize & Secure Input
      const sanitizedInput = PromptService.processUserInput(rawInput);

      // 2. Build Context-Aware System Prompt
      const systemPrompt = await PromptService.buildSystemPrompt(userId);

      // 3. Retrieve Conversation History
      const history = await MemoryService.getConversationHistory(userId);

      // 4. Generate Response via LLM Provider
      const rawResponse = await this.llmProvider.generateResponse(systemPrompt, history, sanitizedInput);

      // 5. Validate & Parse Response
      let validatedResponse;
      try {
        validatedResponse = ValidationService.validateResponse(rawResponse);
      } catch (e) {
        // If validation fails (e.g. LLM returned text instead of JSON), wrap it in fallback JSON
        validatedResponse = {
          message: rawResponse,
          recommendations: []
        };
      }

      // 6. Save Conversation State
      await MemoryService.saveMessage(userId, 'user', sanitizedInput);
      await MemoryService.saveMessage(userId, 'assistant', validatedResponse.message);

      // 7. Store distinct AI Recommendations if any
      if (validatedResponse.recommendations && validatedResponse.recommendations.length > 0) {
        const recsToSave = validatedResponse.recommendations.map((rec: any) => ({
          userId,
          title: rec.title,
          description: rec.description,
          impact: rec.impact,
          status: 'pending'
        }));
        await prisma.aIRecommendation.createMany({ data: recsToSave });
      }

      return validatedResponse;
    } catch (error: any) {
      console.error('AIService Error:', error);
      throw new Error(error.message || 'AI Service processing failed');
    }
  }
}
