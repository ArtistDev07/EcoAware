const DIET_FACTORS = {
  vegan: 60, // kg CO2 per month
  vegetarian: 90,
  mixed: 150,
  high_meat: 210,
};

export const calculateFood = (dietaryPreference: string): number => {
  const key = dietaryPreference.toLowerCase().replace(' ', '_') as keyof typeof DIET_FACTORS;
  return DIET_FACTORS[key] || DIET_FACTORS.mixed;
};
