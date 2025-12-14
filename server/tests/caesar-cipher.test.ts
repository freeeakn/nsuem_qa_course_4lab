import { describe, test, expect } from 'vitest';
import { caesarCipher } from '../algorithms/caesarCipher';

describe('Шифр Цезаря', () => {
  test('Шифрование текста', () => {
    expect(caesarCipher('abc', 1)).toBe('bcd');
    expect(caesarCipher('xyz', 3)).toBe('abc');
    expect(caesarCipher('Hello World', 5)).toBe('Mjqqt Btwqi');
    expect(caesarCipher('ABCD', 1)).toBe('BCDE');
  });
  
  test('Дешифрование текста', () => {
    expect(caesarCipher('bcd', 1, false)).toBe('abc');
    expect(caesarCipher('Mjqqt Btwqi', 5, false)).toBe('Hello World');
  });
  
  test('Некорректные аргументы', () => {
    expect(() => caesarCipher(123 as any, 1)).toThrow('Текст должен быть строкой');
    expect(() => caesarCipher('text', 'shift' as any)).toThrow('Сдвиг должен быть числом');
  });
});