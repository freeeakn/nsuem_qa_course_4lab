/**
 * Вычисление n-го числа Фибоначчи
 * @param n - Порядковый номер числа Фибоначчи (n >= 0)
 * @returns n-ое число Фибоначчи
 * @throws {Error} Если n отрицательное, не целое или не число
 */
export function fibonacci(n: number): number {
  if (typeof n !== "number") {
    throw new Error("Аргумент должен быть числом");
  }

  if (n < 0) {
    throw new Error(
      "Число Фибоначчи определено только для неотрицательных чисел"
    );
  }

  if (!Number.isInteger(n)) {
    throw new Error("Аргумент должен быть целым числом");
  }

  if (n === 0) return 0;
  if (n === 1) return 1;

  let prev = 0;
  let current = 1;

  for (let i = 2; i <= n; i++) {
    const next = prev + current;
    prev = current;
    current = next;
  }

  return current;
}
