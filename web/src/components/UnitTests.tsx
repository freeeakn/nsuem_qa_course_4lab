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

const UnitTests = () => {
  const { unitTests, addUnitTest, runUnitTests } = useTestingStore()
  const [name, setName] = useState('')
  const [input, setInput] = useState('')
  const [expected, setExpected] = useState('')

  const handleAdd = () => {
    if (!name || !input || !expected) return
    addUnitTest({
      id: Date.now().toString(),
      name,
      input,
      expected,
    })
    setName('')
    setInput('')
    setExpected('')
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Лаб. 4.2: Unit-тесты</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex gap-4 mb-6">
          <Input
            placeholder="Название теста"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Input
            placeholder="Входные данные"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <Input
            placeholder="Ожидаемый результат"
            value={expected}
            onChange={(e) => setExpected(e.target.value)}
          />
          <Button onClick={handleAdd}>Добавить unit-тест</Button>
          <Button onClick={runUnitTests} variant="secondary">
            Запустить все unit-тесты
          </Button>
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Название</TableHead>
              <TableHead>Вход</TableHead>
              <TableHead>Ожидаемый</TableHead>
              <TableHead>Фактический</TableHead>
              <TableHead>Статус</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {unitTests.map((ut) => (
              <TableRow key={ut.id}>
                <TableCell>{ut.id}</TableCell>
                <TableCell>{ut.name}</TableCell>
                <TableCell>{ut.input}</TableCell>
                <TableCell>{ut.expected}</TableCell>
                <TableCell>{ut.actual || '-'}</TableCell>
                <TableCell>
                  {ut.passed === true
                    ? '✅'
                    : ut.passed === false
                      ? '❌'
                      : '⏳'}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}

export default UnitTests
