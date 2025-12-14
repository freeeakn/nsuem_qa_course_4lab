import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import useTestingStore from '@/lib/store'

const TestDriver = () => {
  const { testCases, addTestCase, runTestDriver } = useTestingStore()
  const [input, setInput] = useState('')
  const [expected, setExpected] = useState('')

  const handleAdd = () => {
    if (!input || !expected) return
    addTestCase({
      id: Date.now().toString(),
      input,
      expected,
    })
    setInput('')
    setExpected('')
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Лаб. 4.1: Драйвер тестирования</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex gap-4 mb-6">
          <Input
            placeholder="Входные данные (например: 2,3)"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <Input
            placeholder="Ожидаемый результат (например: 5)"
            value={expected}
            onChange={(e) => setExpected(e.target.value)}
          />
          <Button onClick={handleAdd}>Добавить тест</Button>
          <Button onClick={runTestDriver} variant="secondary">
            Запустить все тесты
          </Button>
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Вход</TableHead>
              <TableHead>Ожидаемый</TableHead>
              <TableHead>Фактический</TableHead>
              <TableHead>Статус</TableHead>
              <TableHead>Маршрут</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {testCases.map((tc) => (
              <TableRow key={tc.id}>
                <TableCell>{tc.id}</TableCell>
                <TableCell>{tc.input}</TableCell>
                <TableCell>{tc.expected}</TableCell>
                <TableCell>{tc.actual || '-'}</TableCell>
                <TableCell>
                  {tc.passed === true
                    ? '✅'
                    : tc.passed === false
                      ? '❌'
                      : '⏳'}
                </TableCell>
                <TableCell>{tc.route || '-'}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}

export default TestDriver
