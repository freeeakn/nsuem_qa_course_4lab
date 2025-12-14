import { Hono } from "hono";
import { cors } from "hono/cors";
import { serveStatic } from "hono/bun";
import { $ } from "bun";
import { existsSync, mkdirSync, writeFileSync, readFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = new Hono();

app.use("/*", cors());
app.use("/coverage/*", serveStatic({ root: "./" }));

// Директории
const TESTS_DIR = join(__dirname, "tests");
const COVERAGE_DIR = join(__dirname, "coverage");
const ALGORITHMS_DIR = join(__dirname, "algorithms");

// Создаем директории если их нет
[ALGORITHMS_DIR, TESTS_DIR, COVERAGE_DIR].forEach((dir) => {
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
  }
});

// Типы
interface Algorithm {
  id: string;
  name: string;
  file: string;
}

interface TestTemplate {
  template: string;
}

interface TestRunRequest {
  algorithmId: string;
  testCode: string;
}

interface TestResult {
  success: boolean;
  testResults?: any;
  coverage?: any;
  rawOutput?: string;
  error?: string;
}

// API: Список алгоритмов
app.get("/api/algorithms", (c) => {
  const algorithms: Algorithm[] = [
    { id: "gcd", name: "НОД (Наибольший общий делитель)", file: "gcd.ts" },
    { id: "factorial", name: "Факториал", file: "factorial.ts" },
    { id: "fibonacci", name: "Числа Фибоначчи", file: "fibonacci.ts" },
    {
      id: "insertion-sort",
      name: "Сортировка вставкой",
      file: "insertionSort.ts",
    },
    { id: "caesar-cipher", name: "Шифр Цезаря", file: "caesarCipher.ts" },
  ];
  return c.json(algorithms);
});

// API: Шаблон теста
app.get("/api/test-template/:algorithmId", (c) => {
  const algorithmId = c.req.param("algorithmId");

  const templates: Record<string, string> = {
    gcd: `import { describe, test, expect } from 'bun:test';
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
});`,

    factorial: `import { describe, test, expect } from 'bun:test';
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
});`,

    fibonacci: `import { describe, test, expect } from 'bun:test';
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
});`,

    "insertion-sort": `import { describe, test, expect } from 'bun:test';
import { insertionSort } from '../algorithms/insertionSort';

describe('Сортировка вставкой', () => {
  test('Сортировка случайного массива', () => {
    expect(insertionSort([3, 1, 4, 1, 5, 9, 2, 6])).toEqual([1, 1, 2, 3, 4, 5, 6, 9]);
    expect(insertionSort([5, 4, 3, 2, 1])).toEqual([1, 2, 3, 4, 5]);
    expect(insertionSort([1])).toEqual([1]);
    expect(insertionSort([])).toEqual([]);
  });
  
  test('Сортировка с отрицательными числами', () => {
    expect(insertionSort([-3, -1, -4, -2])).toEqual([-4, -3, -2, -1]);
    expect(insertionSort([0, -1, 1, -2, 2])).toEqual([-2, -1, 0, 1, 2]);
  });
  
  test('Некорректные аргументы', () => {
    expect(() => insertionSort('не массив' as any)).toThrow('Аргумент должен быть массивом');
    expect(() => insertionSort(123 as any)).toThrow('Аргумент должен быть массивом');
  });
});`,

    "caesar-cipher": `import { describe, test, expect } from 'bun:test';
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
});`,
  };

  const template: TestTemplate = {
    template:
      templates[algorithmId] ||
      "// Выберите алгоритм для генерации шаблона теста",
  };

  return c.json(template);
});

// Парсер вывода Bun test
function parseBunTestOutput(output: string): any {
  const lines = output.split("\n");
  const results: any = {
    success: true,
    testResults: [],
    summary: {
      passed: 0,
      failed: 0,
      skipped: 0,
      total: 0,
    },
  };

  let currentTest: any = null;

  for (const line of lines) {
    // Проверяем результат теста
    if (line.includes("✓")) {
      results.summary.passed++;
      results.summary.total++;

      const match = line.match(/✓ (.+?) (\d+ms)/);
      if (match) {
        results.testResults.push({
          name: match[1].trim(),
          status: "passed",
          duration: parseInt(match[2]),
        });
      }
    } else if (line.includes("✗")) {
      results.success = false;
      results.summary.failed++;
      results.summary.total++;

      const match = line.match(/✗ (.+?) (\d+ms)/);
      if (match) {
        results.testResults.push({
          name: match[1].trim(),
          status: "failed",
          duration: parseInt(match[2]),
        });
      }
    }
    // Проверяем ошибки
    else if (line.includes("error:")) {
      if (currentTest) {
        currentTest.error = line.replace("error:", "").trim();
      }
    }
  }

  return results;
}

// API: Запуск тестов
app.post("/api/run-tests", async (c) => {
  try {
    const { algorithmId, testCode }: TestRunRequest = await c.req.json();

    if (!algorithmId || !testCode) {
      return c.json(
        {
          success: false,
          error: "Необходимы algorithmId и testCode",
        },
        400
      );
    }

    // Создаем тестовый файл
    const testFileName = `${algorithmId}.test.ts`;
    const testFilePath = join(TESTS_DIR, testFileName);

    // Сохраняем тест
    writeFileSync(testFilePath, testCode, "utf-8");
    console.log(`Test file created: ${testFilePath}`);

    // Запускаем Bun test
    console.log("Running tests with Bun...");

    const command = ["bun", "test", testFilePath, "--reporter=spec"];
    const vitestProcess = Bun.spawn(command, {
      cwd: __dirname,
      stdout: "pipe",
      stderr: "pipe",
    });

    const stdout = await new Response(vitestProcess.stdout).text();
    const stderr = await new Response(vitestProcess.stderr).text();
    const exitCode = await vitestProcess.exited;

    console.log(`Bun test exit code: ${exitCode}`);

    // Парсим результаты
    const testResults = parseBunTestOutput(stdout + stderr);

    const result: TestResult = {
      success: exitCode === 0,
      testResults,
      rawOutput: stdout + "\n" + stderr,
      error: stderr || undefined,
    };

    return c.json(result);
  } catch (error: any) {
    console.error("Test execution error:", error);
    return c.json(
      {
        success: false,
        error: error.message,
      },
      500
    );
  }
});

// API: Запуск тестов с Coverage (используем Vitest для coverage)
app.post("/api/run-tests-with-coverage", async (c) => {
  try {
    const { algorithmId, testCode }: TestRunRequest = await c.req.json();

    if (!algorithmId || !testCode) {
      return c.json(
        {
          success: false,
          error: "Необходимы algorithmId и testCode",
        },
        400
      );
    }

    // Создаем тестовый файл
    const testFileName = `${algorithmId}.test.ts`;
    const testFilePath = join(TESTS_DIR, testFileName);

    // Заменяем bun:test на vitest
    const vitestTestCode = testCode.replace(
      /from 'bun:test'/g,
      "from 'vitest'"
    );

    // Сохраняем тест
    writeFileSync(testFilePath, vitestTestCode, "utf-8");
    console.log(`Test file created for Vitest: ${testFilePath}`);

    // Создаем vitest.config.ts если его нет
    const vitestConfigPath = join(__dirname, "vitest.config.ts");
    if (!existsSync(vitestConfigPath)) {
      const vitestConfig = `import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    include: ['tests/**/*.test.ts'],
    coverage: {
      provider: 'istanbul',
      reporter: ['text', 'json', 'html'],
      reportsDirectory: './coverage',
      exclude: [
        'node_modules/**',
        'coverage/**',
        '**/*.config.*',
      ],
    },
  },
});`;
      writeFileSync(vitestConfigPath, vitestConfig, "utf-8");
    }

    // Устанавливаем Vitest если его нет
    try {
      await $`bun add -d vitest @vitest/coverage-istanbul`;
    } catch (e) {
      console.log("Vitest already installed or installation failed:", e);
    }

    // Запускаем Vitest с coverage
    console.log("Running tests with Vitest (for coverage)...");

    const vitestProcess = Bun.spawn(
      [
        "bun",
        "x",
        "vitest",
        "run",
        testFilePath,
        "--coverage",
        "--reporter=json",
      ],
      {
        cwd: __dirname,
        stdout: "pipe",
        stderr: "pipe",
      }
    );

    const stdout = await new Response(vitestProcess.stdout).text();
    const stderr = await new Response(vitestProcess.stderr).text();
    const exitCode = await vitestProcess.exited;

    console.log(`Vitest exit code: ${exitCode}`);

    // Парсим результаты
    let testResults: any = null;
    let coverage: any = null;

    try {
      // Ищем JSON в выводе
      const jsonMatch = stdout.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        testResults = JSON.parse(jsonMatch[0]);
      }

      // Читаем coverage отчет
      const coveragePath = join(COVERAGE_DIR, "coverage-final.json");
      if (existsSync(coveragePath)) {
        const coverageData = readFileSync(coveragePath, "utf-8");
        coverage = JSON.parse(coverageData);
      }
    } catch (parseError) {
      console.error("Parse error:", parseError);
    }

    const result: TestResult = {
      success: exitCode === 0,
      testResults,
      coverage,
      rawOutput: stdout,
      error: stderr || undefined,
    };

    return c.json(result);
  } catch (error: any) {
    console.error("Test execution error:", error);
    return c.json(
      {
        success: false,
        error: error.message,
      },
      500
    );
  }
});

// API: Отчет о покрытии
app.get("/api/coverage", (c) => {
  try {
    const coveragePath = join(COVERAGE_DIR, "coverage-final.json");

    if (!existsSync(coveragePath)) {
      return c.json(
        {
          error: "Coverage report not found. Run tests with coverage first.",
        },
        404
      );
    }

    const coverageData = readFileSync(coveragePath, "utf-8");
    const coverage = JSON.parse(coverageData);

    // Вычисляем статистику
    let totalStatements = 0;
    let coveredStatements = 0;

    Object.values(coverage).forEach((file: any) => {
      if (file.statementMap && file.s) {
        totalStatements += Object.keys(file.statementMap).length;
        coveredStatements += Object.values(file.s).filter(
          (count: number) => count > 0
        ).length;
      }
    });

    const coveragePercentage =
      totalStatements > 0
        ? Number(((coveredStatements / totalStatements) * 100).toFixed(2))
        : 0;

    return c.json({
      coverage,
      summary: {
        totalStatements,
        coveredStatements,
        coveragePercentage,
      },
    });
  } catch (error: any) {
    return c.json(
      {
        error: error.message,
      },
      500
    );
  }
});

// Запуск сервера
const port = 3001;
console.log(`🚀 Bun server running on http://localhost:${port}`);
console.log(`📁 Tests directory: ${TESTS_DIR}`);
console.log(`📊 Coverage directory: ${COVERAGE_DIR}`);

export default {
  port,
  fetch: app.fetch,
};
