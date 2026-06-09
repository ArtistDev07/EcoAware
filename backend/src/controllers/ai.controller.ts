import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
import { AIService } from '../services/ai/ai.service';
import { MemoryService } from '../services/ai/memory.service';
import prisma from '../utils/prisma';

const aiService = new AIService();

export const chat = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { message } = req.body;
    const userId = req.user.id;

    if (!message) {
      res.status(400).json({ message: 'Message is required' });
      return;
    }

    const aiResponse = await aiService.processChat(userId, message);

    res.status(200).json(aiResponse);
  } catch (error: any) {
    console.error('Chat Error:', error);
    res.status(400).json({ message: error.message || 'AI request failed' });
  }
};

export const getChatHistory = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user.id;
    const history = await prisma.chatHistory.findMany({
      where: { userId },
      orderBy: { createdAt: 'asc' },
    });
    
    res.status(200).json(history);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch history' });
  }
};

export const getAIRecommendations = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user.id;
    const recs = await prisma.aIRecommendation.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
    
    res.status(200).json(recs);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch AI recommendations' });
  }
};
