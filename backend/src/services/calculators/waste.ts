const PLASTIC_FACTOR = 6.0; // kg CO2 per kg plastic
const FOOD_WASTE_FACTOR = 2.5; // kg CO2 per kg food waste
const RECYCLING_REDUCTION = 0.3; // 30% reduction if recycling heavily

export const calculateWaste = (
  plasticKgPerMonth: number,
  foodWasteKgPerMonth: number,
  recyclingHabit: string
): number => {
  let emissions = (plasticKgPerMonth * PLASTIC_FACTOR) + (foodWasteKgPerMonth * FOOD_WASTE_FACTOR);
  
  if (recyclingHabit.toLowerCase() === 'high' || recyclingHabit.toLowerCase() === 'good') {
    emissions *= (1 - RECYCLING_REDUCTION);
  }
  
  return emissions;
};
