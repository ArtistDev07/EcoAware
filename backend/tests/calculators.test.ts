import { calculateTransportation, calculateEnergy, calculateFood, calculateWater, calculateWaste } from '../src/services/calculators';

describe('Carbon Calculators', () => {
  describe('Transportation', () => {
    it('calculates car emissions correctly', () => {
      const emissions = calculateTransportation(20, 'car', 'petrol', 5);
      // 20km * 5 days * 4.33 weeks = 433 km/month
      // 433 * 0.192 = 83.136
      expect(emissions).toBeCloseTo(83.136, 2);
    });
  });

  describe('Energy', () => {
    it('calculates home energy with renewables correctly', () => {
      const emissions = calculateEnergy(300, 4, 20); // 20% renewable
      // base: 300 * 0.4 = 120
      // AC: 4 * 30 * 1.5 = 180
      // Total: 300 * 0.8 = 240
      expect(emissions).toBe(240);
    });
  });

  describe('Food', () => {
    it('assigns correct flat values for diet', () => {
      expect(calculateFood('vegan')).toBe(60);
      expect(calculateFood('high meat')).toBe(210);
    });
  });

  describe('Water', () => {
    it('calculates water usage correctly', () => {
      const emissions = calculateWater(150);
      // 150 * 30 * 0.001 = 4.5
      expect(emissions).toBe(4.5);
    });
  });

  describe('Waste', () => {
    it('calculates waste with recycling reduction', () => {
      const emissions = calculateWaste(10, 5, 'high');
      // Plastic: 10 * 6 = 60
      // Food: 5 * 2.5 = 12.5
      // Total before reduction: 72.5
      // Reduction (high=30%): 72.5 * 0.7 = 50.75
      expect(emissions).toBe(50.75);
    });
  });
});
