import healthStatus from '../src/health.js';

describe('Health Status Function', () => {
  test('should return "healthy" when health > 50', () => {
    const character = { name: 'Маг', health: 90 };
    expect(healthStatus(character)).toBe('healthy');
  });

  test('should return "healthy" when health = 51', () => {
    const character = { name: 'Маг', health: 51 };
    expect(healthStatus(character)).toBe('healthy');
  });

  test('should return "wounded" when health = 50', () => {
    const character = { name: 'Маг', health: 50 };
    expect(healthStatus(character)).toBe('wounded');
  });

  test('should return "wounded" when health = 30', () => {
    const character = { name: 'Маг', health: 30 };
    expect(healthStatus(character)).toBe('wounded');
  });

  test('should return "wounded" when health = 15', () => {
    const character = { name: 'Маг', health: 15 };
    expect(healthStatus(character)).toBe('wounded');
  });

  test('should return "critical" when health = 14', () => {
    const character = { name: 'Маг', health: 14 };
    expect(healthStatus(character)).toBe('critical');
  });

  test('should return "critical" when health < 15', () => {
    const character = { name: 'Маг', health: 10 };
    expect(healthStatus(character)).toBe('critical');
  });

  test('should return "critical" when health = 0', () => {
    const character = { name: 'Маг', health: 0 };
    expect(healthStatus(character)).toBe('critical');
  });
});