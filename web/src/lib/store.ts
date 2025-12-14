import { create } from 'zustand'

export type TestCase = {
  id: string
  input: string
  expected: string
  actual?: string
  passed?: boolean
  route?: string
}

export type UnitTest = {
  id: string
  name: string
  input: string
  expected: string
  actual?: string
  passed?: boolean
}

interface TestingStore {
  // Для лаб. 4.1
  testCases: TestCase[]
  addTestCase: (tc: TestCase) => void
  runTestDriver: () => void

  // Для лаб. 4.2
  unitTests: UnitTest[]
  addUnitTest: (ut: UnitTest) => void
  runUnitTests: () => void
}

const useTestingStore = create<TestingStore>((set, get) => ({
  testCases: [],
  unitTests: [],

  addTestCase: (tc) =>
    set((state) => ({
      testCases: [...state.testCases, tc],
    })),

  runTestDriver: () => {
    const { testCases } = get()
    const updated = testCases.map((tc) => {
      // Здесь имитация вызова тестируемого модуля
      // В реальности здесь будет вызов API или вычисление
      const actual = simulateDriver(tc.input)
      const passed = actual === tc.expected
      return { ...tc, actual, passed }
    })
    set({ testCases: updated })
  },

  addUnitTest: (ut) =>
    set((state) => ({
      unitTests: [...state.unitTests, ut],
    })),

  runUnitTests: () => {
    const { unitTests } = get()
    const updated = unitTests.map((ut) => {
      // Имитация выполнения unit-теста
      const actual = simulateUnitTest(ut.input)
      const passed = actual === ut.expected
      return { ...ut, actual, passed }
    })
    set({ unitTests: updated })
  },
}))

// Имитационные функции
const simulateDriver = (input: string): string => {
  // Пример: вход "2,3" → выход "5"
  const parts = input.split(',').map(Number)
  if (parts.length === 2) {
    return String(parts[0] + parts[1])
  }
  return 'Error'
}

const simulateUnitTest = (input: string): string => {
  // Пример: факториал числа
  const n = parseInt(input)
  if (n >= 0) {
    let fact = 1
    for (let i = 2; i <= n; i++) fact *= i
    return String(fact)
  }
  return 'Error'
}

export default useTestingStore
