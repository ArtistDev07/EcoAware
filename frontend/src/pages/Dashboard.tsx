import React, { useEffect, useState } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import api from '../services/api';
import { Link } from 'react-router-dom';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip } from 'recharts';

const COLORS = ['#aa3bff', '#3b82f6', '#10b981', '#f59e0b', '#ef4444'];

export const Dashboard: React.FC = () => {
  const [assessments, setAssessments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const res = await api.get('/assessment/results');
        setAssessments(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchResults();
  }, []);

  if (loading) return <div>Loading dashboard...</div>;

  if (assessments.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">No Assessments Found</h2>
        <p className="text-gray-600 mb-8">Take your first carbon footprint assessment to get insights.</p>
        <Link to="/assessment">
          <Button>Start Assessment</Button>
        </Link>
      </div>
    );
  }

  const latest = assessments[0];
  const chartData = latest.activities.map((act: any) => ({
    name: act.category,
    value: Math.round(act.emissions)
  }));

  const getRating = (score: number) => {
    if (score < 400) return { label: 'Excellent', color: 'text-green-500' };
    if (score < 600) return { label: 'Good', color: 'text-blue-500' };
    if (score < 800) return { label: 'Moderate', color: 'text-yellow-500' };
    if (score < 1000) return { label: 'High', color: 'text-orange-500' };
    return { label: 'Critical', color: 'text-red-500' };
  };

  const rating = getRating(latest.totalScore);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold">Your Dashboard</h1>
          <p className="text-gray-600">Review your latest carbon footprint results.</p>
        </div>
        <Link to="/assessment">
          <Button variant="outline">Take New Assessment</Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="col-span-1 text-center flex flex-col justify-center items-center py-10">
          <h3 className="text-gray-500 font-medium uppercase tracking-wider mb-2">Total Footprint</h3>
          <p className="text-6xl font-bold text-gray-900">{Math.round(latest.totalScore)}</p>
          <p className="text-sm text-gray-500 mt-2">kg CO₂ / month</p>
          
          <div className="mt-8 border-t border-gray-100 pt-6 w-full">
            <h3 className="text-gray-500 font-medium uppercase tracking-wider mb-2">Sustainability Rating</h3>
            <p className={`text-2xl font-bold ${rating.color}`}>{rating.label}</p>
          </div>
        </Card>

        <Card className="col-span-1 md:col-span-2">
          <h3 className="text-lg font-bold mb-4">Category Breakdown</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {chartData.map((_: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap justify-center gap-4 mt-4">
            {chartData.map((entry: any, index: number) => (
              <div key={entry.name} className="flex items-center gap-2 text-sm">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length]}}></div>
                <span className="text-gray-700">{entry.name}: {entry.value}kg</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card>
        <h3 className="text-lg font-bold mb-4">Initial Recommendations</h3>
        {latest.recommendations.length > 0 ? (
          <ul className="space-y-3">
            {latest.recommendations.map((rec: any) => (
              <li key={rec.id} className="flex items-start gap-3 p-3 rounded-lg bg-gray-50 border border-gray-100">
                <div className={`mt-1 flex-shrink-0 w-2 h-2 rounded-full ${rec.priority === 'High' ? 'bg-red-500' : 'bg-yellow-500'}`} />
                <div>
                  <p className="font-semibold text-gray-900">{rec.category}</p>
                  <p className="text-gray-600 text-sm">{rec.suggestion}</p>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500">Your footprint looks great! Keep up the good work.</p>
        )}
      </Card>
    </div>
  );
};
