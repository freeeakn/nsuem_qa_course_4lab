import { describe, test, expect } from 'bun:test';
import { fibonacci } from '../algorithms/fibonacci';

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
  
  test('Некорректные аргументы', () => {
    expect(() => fibonacci(-1)).toThrow('Число Фибоначчи определено только для неотрицательных чисел');
    expect(() => fibonacci(3.14)).toThrow('Аргумент должен быть целым числом');
    expect(() => fibonacci('5' as any)).toThrow('Аргумент должен быть числом');
  });
});