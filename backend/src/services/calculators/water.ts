const WATER_FACTOR = 0.001; // kg CO2 per liter (pumping, treatment)

export const calculateWater = (dailyLiters: number): number => {
  return dailyLiters * 30 * WATER_FACTOR;
};
