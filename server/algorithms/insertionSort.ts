/**
 * Сортировка массива чисел методом вставки
 * @param arr - Массив чисел для сортировки
 * @returns Отсортированный массив
 * @throws {Error} Если аргумент не является массивом
 */
export function insertionSort(arr: number[]): number[] {
  if (!Array.isArray(arr)) {
    throw new Error("Аргумент должен быть массивом");
  }

  const sorted = [...arr];

  for (let i = 1; i < sorted.length; i++) {
    const key = sorted[i];
    let j = i - 1;

    while (j >= 0 && sorted[j] > key) {
      sorted[j + 1] = sorted[j];
      j--;
    }

    sorted[j + 1] = key;
  }

  return sorted;
}
