import React, { useState } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

const STEPS = ['Transportation', 'Home Energy', 'Food', 'Water', 'Waste'];

export const Assessment: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [assessmentId, setAssessmentId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // State for each category
  const [transport, setTransport] = useState({ distanceKm: 20, type: 'car', fuelType: 'petrol', weeklyFrequency: 5 });
  const [energy, setEnergy] = useState({ monthlyKwh: 300, acHoursPerDay: 4, renewablePercentage: 10 });
  const [food, setFood] = useState({ dietaryPreference: 'mixed' });
  const [water, setWater] = useState({ dailyLiters: 150 });
  const [waste, setWaste] = useState({ plasticKg: 5, foodWasteKg: 10, recyclingHabit: 'moderate' });

  const startAssessment = async () => {
    setLoading(true);
    try {
      const res = await api.post('/assessment/start');
      setAssessmentId(res.data.id);
      setCurrentStep(1);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleNext = async (category: string, data: any) => {
    if (!assessmentId) return;
    setLoading(true);
    try {
      await api.post('/assessment/category', { assessmentId, category, data });
      if (currentStep < STEPS.length) {
        setCurrentStep(prev => prev + 1);
      } else {
        // Finish
        await api.post('/assessment/calculate', { assessmentId });
        navigate('/dashboard');
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Carbon Footprint Assessment</h1>
        <p className="text-gray-600 mt-2">Let's calculate your environmental impact step by step.</p>
      </div>

      {currentStep > 0 && (
        <div className="flex justify-between mb-6 text-sm font-medium text-gray-500">
          {STEPS.map((step, idx) => (
            <span key={step} className={idx + 1 === currentStep ? 'text-[var(--color-primary)] font-bold' : ''}>
              {idx + 1}. {step}
            </span>
          ))}
        </div>
      )}

      <Card>
        {currentStep === 0 && (
          <div className="text-center py-8">
            <h2 className="text-xl font-semibold mb-4">Ready to start?</h2>
            <Button onClick={startAssessment} disabled={loading}>
              {loading ? 'Starting...' : 'Start Assessment'}
            </Button>
          </div>
        )}

        {currentStep === 1 && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Transportation</h2>
            <Input label="Daily Travel Distance (km)" type="number" value={transport.distanceKm} onChange={e => setTransport({...transport, distanceKm: Number(e.target.value)})} />
            <div className="flex flex-col gap-1 w-full">
              <label className="text-sm font-medium text-gray-700">Type</label>
              <select className="px-3 py-2 border rounded-lg" value={transport.type} onChange={e => setTransport({...transport, type: e.target.value})}>
                <option value="car">Car</option>
                <option value="bus">Bus</option>
                <option value="train">Train</option>
              </select>
            </div>
            <Input label="Fuel Type (if car)" value={transport.fuelType} onChange={e => setTransport({...transport, fuelType: e.target.value})} />
            <Input label="Weekly Frequency (days)" type="number" max="7" value={transport.weeklyFrequency} onChange={e => setTransport({...transport, weeklyFrequency: Number(e.target.value)})} />
            <div className="flex justify-end pt-4">
              <Button onClick={() => handleNext('Transportation', transport)} disabled={loading}>Next</Button>
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Home Energy</h2>
            <Input label="Monthly Electricity (kWh)" type="number" value={energy.monthlyKwh} onChange={e => setEnergy({...energy, monthlyKwh: Number(e.target.value)})} />
            <Input label="AC Hours per day" type="number" value={energy.acHoursPerDay} onChange={e => setEnergy({...energy, acHoursPerDay: Number(e.target.value)})} />
            <Input label="Renewable Energy %" type="number" max="100" value={energy.renewablePercentage} onChange={e => setEnergy({...energy, renewablePercentage: Number(e.target.value)})} />
            <div className="flex justify-end pt-4">
              <Button onClick={() => handleNext('Home Energy', energy)} disabled={loading}>Next</Button>
            </div>
          </div>
        )}

        {currentStep === 3 && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Food</h2>
            <div className="flex flex-col gap-1 w-full">
              <label className="text-sm font-medium text-gray-700">Dietary Preference</label>
              <select className="px-3 py-2 border rounded-lg" value={food.dietaryPreference} onChange={e => setFood({ dietaryPreference: e.target.value})}>
                <option value="vegan">Vegan</option>
                <option value="vegetarian">Vegetarian</option>
                <option value="mixed">Mixed Diet</option>
                <option value="high_meat">High Meat</option>
              </select>
            </div>
            <div className="flex justify-end pt-4">
              <Button onClick={() => handleNext('Food', food)} disabled={loading}>Next</Button>
            </div>
          </div>
        )}

        {currentStep === 4 && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Water</h2>
            <Input label="Daily Water Usage (Liters)" type="number" value={water.dailyLiters} onChange={e => setWater({ dailyLiters: Number(e.target.value)})} />
            <div className="flex justify-end pt-4">
              <Button onClick={() => handleNext('Water', water)} disabled={loading}>Next</Button>
            </div>
          </div>
        )}

        {currentStep === 5 && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Waste</h2>
            <Input label="Plastic Waste (kg/month)" type="number" value={waste.plasticKg} onChange={e => setWaste({...waste, plasticKg: Number(e.target.value)})} />
            <Input label="Food Waste (kg/month)" type="number" value={waste.foodWasteKg} onChange={e => setWaste({...waste, foodWasteKg: Number(e.target.value)})} />
            <div className="flex flex-col gap-1 w-full">
              <label className="text-sm font-medium text-gray-700">Recycling Habit</label>
              <select className="px-3 py-2 border rounded-lg" value={waste.recyclingHabit} onChange={e => setWaste({...waste, recyclingHabit: e.target.value})}>
                <option value="low">Low</option>
                <option value="moderate">Moderate</option>
                <option value="high">High</option>
              </select>
            </div>
            <div className="flex justify-end pt-4">
              <Button onClick={() => handleNext('Waste', waste)} disabled={loading}>Finish Assessment</Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
};
