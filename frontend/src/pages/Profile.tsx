import React, { useEffect, useState } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import api from '../services/api';

export const Profile: React.FC = () => {
  const [profile, setProfile] = useState({
    fullName: '',
    ageGroup: '',
    country: '',
    city: '',
    occupation: '',
    householdSize: 1,
    transportationPreference: '',
    dietaryPreference: ''
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get('/profile');
        if (res.data) setProfile(res.data);
      } catch (err) {
        // It's okay if it fails, maybe it doesn't exist yet
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setProfile(prev => ({
      ...prev,
      [name]: name === 'householdSize' ? Number(value) : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    try {
      await api.put('/profile', profile);
      setMessage('Profile saved successfully!');
      // Optional: auto navigate to assessment if it was a setup flow
    } catch (err) {
      setMessage('Failed to save profile. Please check inputs.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div>Loading profile...</div>;

  return (
    <Card className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Your Profile</h1>
      {message && <div className="mb-4 p-3 bg-blue-50 text-blue-700 rounded-lg">{message}</div>}
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input label="Full Name" name="fullName" value={profile.fullName} onChange={handleChange} required />
        <Input label="Age Group" name="ageGroup" value={profile.ageGroup} onChange={handleChange} placeholder="e.g. 25-34" required />
        <Input label="Country" name="country" value={profile.country} onChange={handleChange} required />
        <Input label="City" name="city" value={profile.city} onChange={handleChange} required />
        <Input label="Occupation" name="occupation" value={profile.occupation} onChange={handleChange} required />
        <Input label="Household Size" name="householdSize" type="number" min="1" value={profile.householdSize} onChange={handleChange} required />
        
        <div className="flex flex-col gap-1 w-full">
          <label className="text-sm font-medium text-gray-700">Transportation Preference</label>
          <select name="transportationPreference" value={profile.transportationPreference} onChange={handleChange} className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] bg-white border-gray-300">
            <option value="">Select...</option>
            <option value="car">Car</option>
            <option value="public">Public Transport</option>
            <option value="bike">Bicycle</option>
            <option value="walk">Walking</option>
          </select>
        </div>

        <div className="flex flex-col gap-1 w-full">
          <label className="text-sm font-medium text-gray-700">Dietary Preference</label>
          <select name="dietaryPreference" value={profile.dietaryPreference} onChange={handleChange} className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] bg-white border-gray-300">
            <option value="">Select...</option>
            <option value="vegan">Vegan</option>
            <option value="vegetarian">Vegetarian</option>
            <option value="mixed">Mixed (Average Meat)</option>
            <option value="high_meat">High Meat</option>
          </select>
        </div>

        <div className="md:col-span-2 mt-4 flex justify-end">
          <Button type="submit" disabled={saving}>
            {saving ? 'Saving...' : 'Save Profile'}
          </Button>
        </div>
      </form>
    </Card>
  );
};
