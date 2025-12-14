/**
 * Вычисление факториала числа
 * @param n - Неотрицательное целое число
 * @returns Факториал числа n
 * @throws {Error} Если n отрицательное, не целое или не число
 */
export function factorial(n: number): number {
  if (typeof n !== "number") {
    throw new Error("Аргумент должен быть числом");
  }

  if (n < 0) {
    throw new Error("Факториал определен только для неотрицательных чисел");
  }

  if (!Number.isInteger(n)) {
    throw new Error("Факториал определен только для целых чисел");
  }

  if (n <= 1) return 1;

  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }

  return result;
}
