/**
 * Шифр Цезаря - шифрование и дешифрование текста
 * @param text - Текст для обработки
 * @param shift - Величина сдвига
 * @param encrypt - true для шифрования, false для дешифрования
 * @returns Обработанный текст
 * @throws {Error} Если аргументы некорректны
 */
export function caesarCipher(
  text: string,
  shift: number,
  encrypt: boolean = true
): string {
  if (typeof text !== "string") {
    throw new Error("Текст должен быть строкой");
  }

  if (typeof shift !== "number") {
    throw new Error("Сдвиг должен быть числом");
  }

  shift = shift % 26;
  if (!encrypt) {
    shift = -shift;
  }

  return text.replace(/[a-z]/gi, (char) => {
    const code = char.charCodeAt(0);
    const base = code >= 97 ? 97 : 65;
    return String.fromCharCode(((code - base + shift + 26) % 26) + base);
  });
}
