import prisma from '../../utils/prisma';

export class MemoryService {
  static async getConversationHistory(userId: string, limit: number = 10): Promise<{ role: string, parts: { text: string }[] }[]> {
    const history = await prisma.chatHistory.findMany({
      where: { userId },
      orderBy: { createdAt: 'asc' },
      take: limit
    });

    return history.map(msg => ({
      role: msg.role === 'assistant' ? 'model' : 'user', // Gemini uses 'model' and 'user'
      parts: [{ text: msg.message }]
    }));
  }

  static async saveMessage(userId: string, role: string, message: string): Promise<void> {
    await prisma.chatHistory.create({
      data: {
        userId,
        role,
        message
      }
    });
  }
}
