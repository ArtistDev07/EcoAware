import React, { useState, useEffect } from 'react';
import { Card } from '../components/Card';
import api from '../services/api';

interface GamificationState {
  xp: number;
  level: number;
  streak: number;
  challenges: any[];
}

export const GamificationDashboard: React.FC = () => {
  const [state, setState] = useState<GamificationState | null>(null);

  useEffect(() => {
    fetchState();
    pingActivity();
  }, []);

  const fetchState = async () => {
    try {
      const res = await api.get('/gamification/state');
      setState(res.data);
    } catch (e) {
      console.error(e);
    }
  };

  const pingActivity = async () => {
    try {
      await api.post('/gamification/ping');
    } catch (e) {
      console.error(e);
    }
  };

  if (!state) return <div>Loading Gamification Data...</div>;

  const xpForNextLevel = state.level * state.level * 100;
  const progressPercent = Math.min((state.xp / xpForNextLevel) * 100, 100);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Your Sustainability Journey</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="text-center">
          <div className="text-5xl mb-2">⭐</div>
          <h2 className="text-xl font-bold">Level {state.level}</h2>
          <p className="text-gray-500 text-sm">Eco Warrior</p>
          
          <div className="mt-4 bg-gray-200 rounded-full h-2.5 w-full">
            <div className="bg-[var(--color-primary)] h-2.5 rounded-full" style={{ width: `${progressPercent}%` }}></div>
          </div>
          <p className="text-xs text-gray-400 mt-2">{state.xp} / {xpForNextLevel} XP</p>
        </Card>

        <Card className="text-center flex flex-col justify-center">
          <div className="text-5xl mb-2">🔥</div>
          <h2 className="text-xl font-bold">{state.streak} Day Streak</h2>
          <p className="text-gray-500 text-sm">Keep logging in and tracking!</p>
        </Card>

        <Card className="text-center flex flex-col justify-center">
          <div className="text-5xl mb-2">🏆</div>
          <h2 className="text-xl font-bold">{state.challenges.filter(c => c.completed).length} Badges</h2>
          <p className="text-gray-500 text-sm">Challenges Completed</p>
        </Card>
      </div>

      <Card>
        <h2 className="text-xl font-bold mb-4">Active Challenges</h2>
        {state.challenges.length === 0 ? (
          <p className="text-gray-500">No active challenges right now. Keep assessing your footprint!</p>
        ) : (
          <div className="space-y-4">
            {state.challenges.map(c => (
              <div key={c.id} className="border p-4 rounded flex justify-between items-center">
                <div>
                  <h3 className="font-bold">{c.challenge.title}</h3>
                  <p className="text-sm text-gray-500">{c.challenge.description}</p>
                </div>
                <div className="text-right">
                  <span className="font-bold text-[var(--color-primary)]">+{c.challenge.xpReward} XP</span>
                  <div className="text-sm mt-1">
                    {c.completed ? <span className="text-green-500">Completed</span> : <span className="text-gray-400">In Progress</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};
