import { describe, test, expect } from 'vitest';
import { factorial } from '../algorithms/factorial';

describe('Алгоритм факториала', () => {
  test('Факториал от 0 до 5', () => {
    expect(factorial(0)).toBe(1);
    expect(factorial(1)).toBe(1);
    expect(factorial(2)).toBe(2);
    expect(factorial(3)).toBe(6);
    expect(factorial(4)).toBe(24);
    expect(factorial(5)).toBe(120);
  });
  
  test('Факториал больших чисел', () => {
    expect(factorial(6)).toBe(720);
    expect(factorial(7)).toBe(5040);
    expect(factorial(8)).toBe(40320);
  });
  
  test('Некорректные аргументы', () => {
    expect(() => factorial(-1)).toThrow('Факториал определен только для неотрицательных чисел');
    expect(() => factorial(3.14)).toThrow('Факториал определен только для целых чисел');
    expect(() => factorial('5' as any)).toThrow('Аргумент должен быть числом');
  });
});