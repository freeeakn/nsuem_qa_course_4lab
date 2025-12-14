/// <reference types="vitest" />
import { describe, test, expect } from 'vitest';
import { describe, test, expect } from 'vitest';
import { fibonacci } from './src/algorithms/fibonacci.js';

describe('Числа Фибоначчи', () => {
  test('Первые 10 чисел Фибоначчи', () => {
    expect(fibonacci(0)).toBe(0);
    expect(fibonacci(1)).toBe(1);
    expect(fibonacci(2)).toBe(1);
    expect(fibonacci(3)).toBe(2);
    expect(fibonacci(4)).toBe(3);
    expect(fibonacci(5)).toBe(5);
    expect(fibonacci(6)).toBe(8);
    expect(fibonacci(7)).toBe(13);
    expect(fibonacci(8)).toBe(21);
    expect(fibonacci(9)).toBe(34);
    expect(fibonacci(10)).toBe(55);
  });
  
  test('Большие числа Фибоначчи', () => {
    expect(fibonacci(15)).toBe(610);
    expect(fibonacci(20)).toBe(6765);
  });
  
  test('Некорректные аргументы', () => {
    expect(() => fibonacci(-1)).toThrow();
    expect(() => fibonacci(3.14)).toThrow();
    expect(() => fibonacci('5' as any)).toThrow();
  });
});