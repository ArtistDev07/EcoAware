const ELECTRICITY_FACTOR = 0.4; // kg CO2 per kWh (average mix)
const AC_FACTOR = 1.5; // kg CO2 per hour of AC

export const calculateEnergy = (
  monthlyKwh: number,
  acHoursPerDay: number,
  renewablePercentage: number
): number => {
  const nonRenewableRatio = (100 - renewablePercentage) / 100;
  
  const baseEmissions = monthlyKwh * ELECTRICITY_FACTOR;
  const acEmissions = acHoursPerDay * 30 * AC_FACTOR; // 30 days
  
  return (baseEmissions + acEmissions) * nonRenewableRatio;
};
