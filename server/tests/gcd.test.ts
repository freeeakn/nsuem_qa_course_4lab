import { describe, test, expect } from 'vitest';
import { gcd } from '../algorithms/gcd';

describe('Алгоритм НОД', () => {
  test('НОД положительных чисел', () => {
    expect(gcd(48, 18)).toBe(6);
    expect(gcd(101, 103)).toBe(1);
    expect(gcd(100, 25)).toBe(25);
  });
  
  test('НОД с нулем', () => {
    expect(gcd(0, 5)).toBe(5);
    expect(gcd(7, 0)).toBe(7);
    expect(gcd(0, 0)).toBe(0);
  });
  
  test('НОД отрицательных чисел', () => {
    expect(gcd(-48, 18)).toBe(6);
    expect(gcd(48, -18)).toBe(6);
    expect(gcd(-48, -18)).toBe(6);
  });
  
  test('Некорректные аргументы', () => {
    expect(() => gcd('a' as any, 5)).toThrow('Оба аргумента должны быть числами');
    expect(() => gcd(5, 'b' as any)).toThrow('Оба аргумента должны быть числами');
  });
});