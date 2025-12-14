import TestDriver from '@/components/TestDriver'
import TestRunner from '@/components/TestRunner'
import UnitTests from '@/components/UnitTests'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: App })

function App() {
  return (
    <main className="container mx-auto p-8 space-y-8">
      <h1 className="text-3xl font-bold">
        Методическое пособие: Тестирование ПО
      </h1>
      <p className="text-muted-foreground">
        Лабораторные работы 4.1 (драйвер тестирования) и 4.2 (unit-тесты)
      </p>
      {/* <TestDriver />
      <UnitTests /> */}
      <TestRunner />
    </main>
  )
}
