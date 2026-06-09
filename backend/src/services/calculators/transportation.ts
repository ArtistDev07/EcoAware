// Constants for emission factors (kg CO2 per unit)
const FACTORS = {
  car_petrol: 0.192,
  car_diesel: 0.171,
  car_electric: 0.053,
  bike: 0.0,
  bus: 0.105,
  train: 0.041,
  metro: 0.028,
  flight: 0.255,
  walking: 0.0,
};

export const calculateTransportation = (
  distanceKm: number,
  type: string,
  fuelType: string,
  weeklyFrequency: number
): number => {
  let factorKey = type.toLowerCase();
  if (type.toLowerCase() === 'car' && fuelType) {
    factorKey = `car_${fuelType.toLowerCase()}`;
  }
  
  const factor = FACTORS[factorKey as keyof typeof FACTORS] || 0.15; // default fallback
  const monthlyDistance = distanceKm * weeklyFrequency * 4.33; // 4.33 weeks per month
  
  return monthlyDistance * factor;
};
