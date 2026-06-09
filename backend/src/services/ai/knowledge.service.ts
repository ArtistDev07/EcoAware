import prisma from '../../utils/prisma';

export class KnowledgeBaseService {
  static async getUserContext(userId: string): Promise<string> {
    const profile = await prisma.profile.findUnique({
      where: { userId }
    });

    const latestAssessment = await prisma.carbonAssessment.findFirst({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      include: { activities: true }
    });

    if (!profile && !latestAssessment) {
      return "The user has not completed their profile or any carbon assessments yet.";
    }

    let context = `User Profile Context:\n`;
    if (profile) {
      context += `- Demographics: ${profile.ageGroup}, ${profile.city}, ${profile.country}\n`;
      context += `- Household Size: ${profile.householdSize}\n`;
      context += `- Transport Pref: ${profile.transportationPreference}\n`;
      context += `- Diet Pref: ${profile.dietaryPreference}\n`;
    }

    if (latestAssessment) {
      context += `\nLatest Carbon Assessment Score: ${latestAssessment.totalScore} kg CO2/month\n`;
      context += `Category Breakdown:\n`;
      latestAssessment.activities.forEach(act => {
        context += `- ${act.category}: ${act.emissions} kg\n`;
      });
    }

    return context;
  }
}
