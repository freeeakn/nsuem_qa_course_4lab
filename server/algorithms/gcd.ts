/**
 * Наибольший общий делитель (НОД) по алгоритму Евклида
 * @param a - Первое число
 * @param b - Второе число
 * @returns НОД чисел a и b
 * @throws {Error} Если аргументы не являются числами
 */
export function gcd(a: number, b: number): number {
  if (typeof a !== "number" || typeof b !== "number") {
    throw new Error("Оба аргумента должны быть числами");
  }

  a = Math.abs(a);
  b = Math.abs(b);

  // Алгоритм Евклида
  while (b !== 0) {
    const temp = b;
    b = a % b;
    a = temp;
  }

  return a;
}
