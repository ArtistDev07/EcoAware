import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
import prisma from '../utils/prisma';
import {
  calculateTransportation,
  calculateEnergy,
  calculateFood,
  calculateWater,
  calculateWaste
} from '../services/calculators';

// Helper for initial rule-based recommendations
const generateInitialRecommendations = async (assessmentId: string, categoryScores: any) => {
  const recommendations = [];
  
  if (categoryScores.transportation > 150) {
    recommendations.push({ assessmentId, category: 'Transportation', suggestion: 'Use public transport or carpool more often.', priority: 'High' });
  }
  if (categoryScores.energy > 200) {
    recommendations.push({ assessmentId, category: 'Home Energy', suggestion: 'Switch to LED lighting and unplug appliances.', priority: 'Medium' });
  }
  if (categoryScores.food > 150) {
    recommendations.push({ assessmentId, category: 'Food', suggestion: 'Consider reducing meat consumption by 1-2 days a week.', priority: 'Medium' });
  }
  
  if (recommendations.length > 0) {
    await prisma.recommendation.createMany({ data: recommendations });
  }
};

export const startAssessment = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const assessment = await prisma.carbonAssessment.create({
      data: {
        userId: req.user.id,
        totalScore: 0,
        month: new Date().getMonth() + 1,
        year: new Date().getFullYear(),
      }
    });
    res.status(201).json(assessment);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const submitCategory = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { assessmentId, category, data } = req.body;
    let emissions = 0;

    switch (category) {
      case 'Transportation':
        emissions = calculateTransportation(data.distanceKm, data.type, data.fuelType, data.weeklyFrequency);
        break;
      case 'Home Energy':
        emissions = calculateEnergy(data.monthlyKwh, data.acHoursPerDay, data.renewablePercentage);
        break;
      case 'Food':
        emissions = calculateFood(data.dietaryPreference);
        break;
      case 'Water':
        emissions = calculateWater(data.dailyLiters);
        break;
      case 'Waste':
        emissions = calculateWaste(data.plasticKg, data.foodWasteKg, data.recyclingHabit);
        break;
      default:
        res.status(400).json({ message: 'Unknown category' });
        return;
    }

    const activity = await prisma.carbonActivity.create({
      data: {
        assessmentId,
        category,
        emissions,
        activityDetails: data
      }
    });

    res.status(200).json(activity);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const calculateResults = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { assessmentId } = req.body;
    
    const activities = await prisma.carbonActivity.findMany({
      where: { assessmentId }
    });

    const totalScore = activities.reduce((sum, act) => sum + act.emissions, 0);
    
    // Group scores for recommendations
    const categoryScores: any = {};
    activities.forEach(act => {
      categoryScores[act.category.toLowerCase()] = act.emissions;
    });

    await prisma.carbonAssessment.update({
      where: { id: assessmentId },
      data: { totalScore }
    });

    await generateInitialRecommendations(assessmentId, categoryScores);

    res.status(200).json({ totalScore, activities });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const getResults = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const assessments = await prisma.carbonAssessment.findMany({
      where: { userId: req.user.id },
      include: {
        activities: true,
        recommendations: true
      },
      orderBy: { createdAt: 'desc' }
    });
    res.status(200).json(assessments);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};
