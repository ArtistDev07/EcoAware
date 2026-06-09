import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
import prisma from '../utils/prisma';
import PDFDocument from 'pdfkit';
import { Parser } from 'json2csv';

export const generateReport = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user.id;
    const { format } = req.query; // 'pdf' or 'csv'

    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        profile: true,
        assessments: {
          orderBy: { createdAt: 'desc' },
          include: { activities: true }
        },
        goals: true
      }
    });

    if (!user) {
      res.status(404).json({ message: 'User not found' });
      return;
    }

    // Save report metadata
    await prisma.report.create({
      data: {
        userId,
        reportType: format === 'csv' ? 'CSV' : 'PDF',
        reportUrl: 'generated_on_the_fly'
      }
    });

    if (format === 'csv') {
      generateCSV(user, res);
    } else {
      generatePDF(user, res);
    }
  } catch (error: any) {
    console.error('Report Generation Error:', error);
    res.status(500).json({ message: 'Failed to generate report' });
  }
};

const generateCSV = (user: any, res: Response) => {
  const data = user.assessments.map((a: any) => ({
    Date: a.createdAt,
    TotalScore: a.totalScore,
    Month: a.month,
    Year: a.year
  }));

  const parser = new Parser();
  const csv = parser.parse(data);

  res.header('Content-Type', 'text/csv');
  res.attachment(`carbon_report_${user.id}.csv`);
  res.send(csv);
};

const generatePDF = (user: any, res: Response) => {
  const doc = new PDFDocument({ margin: 50 });

  res.header('Content-Type', 'application/pdf');
  res.attachment(`carbon_report_${user.id}.pdf`);
  
  doc.pipe(res);

  // PDF Content
  doc.fontSize(20).text('Carbon Footprint Executive Summary', { align: 'center' });
  doc.moveDown();
  
  doc.fontSize(14).text(`User: ${user.profile?.fullName || user.email}`);
  doc.fontSize(12).text(`Generated on: ${new Date().toLocaleDateString()}`);
  doc.moveDown();

  doc.fontSize(16).text('Recent Assessments', { underline: true });
  doc.moveDown(0.5);

  if (user.assessments.length === 0) {
    doc.fontSize(12).text('No assessments completed yet.');
  } else {
    user.assessments.slice(0, 5).forEach((a: any) => {
      doc.fontSize(12).text(`- ${a.month}/${a.year}: ${a.totalScore} kg CO2`);
      a.activities.forEach((act: any) => {
        doc.fontSize(10).text(`   * ${act.category}: ${act.emissions} kg`, { indent: 20 });
      });
      doc.moveDown(0.5);
    });
  }

  doc.moveDown();
  doc.fontSize(16).text('Current Goals', { underline: true });
  doc.moveDown(0.5);
  
  if (user.goals.length === 0) {
    doc.fontSize(12).text('No goals set yet.');
  } else {
    user.goals.forEach((g: any) => {
      doc.fontSize(12).text(`- ${g.title}: ${g.status}`);
    });
  }

  doc.end();
};
