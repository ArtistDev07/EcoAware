import { SecurityService } from './security.service';
import { KnowledgeBaseService } from './knowledge.service';

export class PromptService {
  static async buildSystemPrompt(userId: string): Promise<string> {
    const userContext = await KnowledgeBaseService.getUserContext(userId);
    
    return `
You are the EcoAware AI Sustainability Assistant. Your goal is to help users reduce their carbon footprint through practical, personalized advice.
You MUST output your response ONLY in valid JSON format. Do not use markdown code blocks like \`\`\`json around the output.

JSON Format:
{
  "message": "Your conversational reply here",
  "recommendations": [
    {
      "title": "Action Title",
      "description": "Why and how to do it",
      "impact": "Low" | "Medium" | "High" | "Urgent"
    }
  ] // Can be empty if no specific action plan is needed right now
}

Here is the user's specific context:
${userContext}

Always tailor your advice based on this context. Be encouraging, precise, and practical.
    `.trim();
  }

  static processUserInput(input: string): string {
    return SecurityService.sanitizeInput(input);
  }
}
