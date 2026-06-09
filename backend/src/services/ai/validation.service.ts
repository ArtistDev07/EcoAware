import { z } from 'zod';

export class ValidationService {
  static readonly AIRecommendationSchema = z.object({
    title: z.string(),
    description: z.string(),
    impact: z.enum(['Low', 'Medium', 'High', 'Urgent']),
  });

  static readonly AIResponseSchema = z.object({
    message: z.string(),
    recommendations: z.array(this.AIRecommendationSchema).optional(),
  });

  static validateResponse(jsonString: string): any {
    try {
      const parsed = JSON.parse(jsonString);
      return this.AIResponseSchema.parse(parsed);
    } catch (error) {
      console.error('Failed to parse or validate AI response:', error);
      throw new Error('AI response validation failed');
    }
  }
}
