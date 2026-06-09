import React, { Suspense } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import api from '../services/api';

// Lazy load Recharts for performance optimization as requested
const LineChart = React.lazy(() => import('recharts').then(module => ({ default: module.LineChart })));
const Line = React.lazy(() => import('recharts').then(module => ({ default: module.Line })));
const XAxis = React.lazy(() => import('recharts').then(module => ({ default: module.XAxis })));
const YAxis = React.lazy(() => import('recharts').then(module => ({ default: module.YAxis })));
const CartesianGrid = React.lazy(() => import('recharts').then(module => ({ default: module.CartesianGrid })));
const Tooltip = React.lazy(() => import('recharts').then(module => ({ default: module.Tooltip })));
const ResponsiveContainer = React.lazy(() => import('recharts').then(module => ({ default: module.ResponsiveContainer })));

export const Analytics: React.FC = () => {

  const handleDownload = async (format: 'pdf' | 'csv') => {
    try {
      const response = await api.get(`/reports/export?format=${format}`, { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `carbon_report.${format}`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (e) {
      console.error('Download failed', e);
    }
  };

  // Mock data for demonstration until backend is fully wired for analytics history
  const mockData = [
    { name: 'Jan', emissions: 400 },
    { name: 'Feb', emissions: 380 },
    { name: 'Mar', emissions: 390 },
    { name: 'Apr', emissions: 310 },
    { name: 'May', emissions: 280 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Advanced Analytics</h1>
        <div className="space-x-2">
          <Button variant="outline" onClick={() => handleDownload('csv')}>Export CSV</Button>
          <Button onClick={() => handleDownload('pdf')}>Export PDF Report</Button>
        </div>
      </div>

      <Card>
        <h2 className="text-xl font-bold mb-4">Carbon Trend Analysis</h2>
        <div className="h-80 w-full">
          <Suspense fallback={<div className="h-full flex items-center justify-center">Loading Chart...</div>}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={mockData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="name" stroke="#6B7280" tick={{fill: '#6B7280'}} tickLine={false} axisLine={false} />
                <YAxis stroke="#6B7280" tick={{fill: '#6B7280'}} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="emissions" 
                  stroke="var(--color-primary)" 
                  strokeWidth={4}
                  dot={{ r: 4, strokeWidth: 2 }}
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </Suspense>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-xl font-bold mb-4">Insights Engine</h2>
          <ul className="space-y-3">
            <li className="flex items-start gap-2 text-sm text-gray-700">
              <span className="text-green-500 mt-0.5">✓</span>
              You have reduced your transportation emissions by 15% this month!
            </li>
            <li className="flex items-start gap-2 text-sm text-gray-700">
              <span className="text-yellow-500 mt-0.5">!</span>
              Your energy consumption spiked slightly. Consider adjusting your thermostat.
            </li>
          </ul>
        </Card>

        <Card>
          <h2 className="text-xl font-bold mb-4">Goal Performance</h2>
          <div className="space-y-4 text-sm text-gray-700">
            <div>
              <div className="flex justify-between mb-1">
                <span>Go Vegan for a week</span>
                <span>100%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{width: '100%'}}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span>Carpool 5 times</span>
                <span>40%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{width: '40%'}}></div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
