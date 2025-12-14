import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import {
  Play,
  Code2,
  FileText,
  CheckCircle2,
  XCircle,
  AlertCircle,
  BarChart3,
  Terminal,
  Zap,
  Cpu,
} from 'lucide-react'

interface Algorithm {
  id: string
  name: string
  file: string
}

interface TestResult {
  success: boolean
  testResults?: any
  coverage?: any
  rawOutput?: string
  error?: string
}

interface CoverageSummary {
  totalStatements: number
  coveredStatements: number
  coveragePercentage: number
}

const TestRunner = () => {
  const [algorithms, setAlgorithms] = useState<Algorithm[]>([])
  const [selectedAlgorithm, setSelectedAlgorithm] = useState('')
  const [testCode, setTestCode] = useState('')
  const [isRunning, setIsRunning] = useState(false)
  const [testResult, setTestResult] = useState<TestResult | null>(null)
  const [coverageSummary, setCoverageSummary] =
    useState<CoverageSummary | null>(null)
  const [activeTab, setActiveTab] = useState('tests')
  const [useCoverage, setUseCoverage] = useState(true)
  const [testMode, setTestMode] = useState<'bun' | 'vitest'>('vitest')

  useEffect(() => {
    fetch('http://localhost:3001/api/algorithms')
      .then((res) => res.json())
      .then(setAlgorithms)
      .catch((err) => console.error('Failed to load algorithms:', err))
  }, [])

  useEffect(() => {
    if (selectedAlgorithm) {
      fetch(`http://localhost:3001/api/test-template/${selectedAlgorithm}`)
        .then((res) => res.json())
        .then((data) => setTestCode(data.template))
        .catch((err) => console.error('Failed to load template:', err))
    }
  }, [selectedAlgorithm])

  const runTests = async () => {
    if (!selectedAlgorithm || !testCode) return

    setIsRunning(true)
    setTestResult(null)
    setCoverageSummary(null)

    try {
      const endpoint = useCoverage
        ? 'http://localhost:3001/api/run-tests-with-coverage'
        : 'http://localhost:3001/api/run-tests'

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          algorithmId: selectedAlgorithm,
          testCode,
        }),
      })

      const result: TestResult = await response.json()
      setTestResult(result)

      if (result.success && result.coverage) {
        const coverageRes = await fetch('http://localhost:3001/api/coverage')
        if (coverageRes.ok) {
          const coverageData = await coverageRes.json()
          setCoverageSummary(coverageData.summary)
        }
      }
    } catch (error) {
      setTestResult({
        success: false,
        error: (error as Error).message,
      })
    } finally {
      setIsRunning(false)
    }
  }

  const getTestStats = () => {
    if (!testResult?.testResults) return null

    // Для Bun test
    if (testResult.testResults.summary) {
      return {
        passed: testResult.testResults.summary.passed || 0,
        failed: testResult.testResults.summary.failed || 0,
        skipped: testResult.testResults.summary.skipped || 0,
        total: testResult.testResults.summary.total || 0,
      }
    }

    // Для Vitest
    if (Array.isArray(testResult.testResults.testResults)) {
      const tests = testResult.testResults.testResults
      const passed = tests.filter((t: any) => t.status === 'passed').length
      const failed = tests.filter((t: any) => t.status === 'failed').length
      const skipped = tests.filter((t: any) => t.status === 'skipped').length
      const total = tests.length

      return { passed, failed, skipped, total }
    }

    return null
  }

  const testStats = getTestStats()

  const renderTestResults = () => {
    if (!testResult?.testResults) return null

    // Для Bun test
    if (
      testResult.testResults.testResults &&
      Array.isArray(testResult.testResults.testResults)
    ) {
      const tests = testResult.testResults.testResults

      return tests.map((test: any, idx: number) => (
        <div key={idx} className="mb-4 p-4 border rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              {test.status === 'passed' ? (
                <CheckCircle2 className="h-5 w-5 text-green-500" />
              ) : test.status === 'failed' ? (
                <XCircle className="h-5 w-5 text-red-500" />
              ) : (
                <AlertCircle className="h-5 w-5 text-yellow-500" />
              )}
              <span className="font-medium">{test.name}</span>
            </div>
            <Badge
              variant={
                test.status === 'passed'
                  ? 'default'
                  : test.status === 'failed'
                    ? 'destructive'
                    : 'secondary'
              }
            >
              {test.status === 'passed'
                ? 'Пройдено'
                : test.status === 'failed'
                  ? 'Провалено'
                  : 'Пропущено'}
            </Badge>
          </div>

          {test.error && (
            <div className="mt-2 p-3 bg-red-50 dark:bg-red-950/20 rounded text-sm">
              <div className="font-medium text-red-700 dark:text-red-400">
                Ошибка:
              </div>
              <pre className="mt-1 text-red-600 dark:text-red-300 whitespace-pre-wrap">
                {test.error}
              </pre>
            </div>
          )}

          {test.duration && (
            <div className="mt-2 text-sm text-muted-foreground">
              Время выполнения: {test.duration}ms
            </div>
          )}
        </div>
      ))
    }

    // Для Vitest
    if (Array.isArray(testResult.testResults.testResults)) {
      return testResult.testResults.testResults.map(
        (test: any, idx: number) => (
          <div key={idx} className="mb-4 p-4 border rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                {test.status === 'passed' ? (
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                ) : test.status === 'failed' ? (
                  <XCircle className="h-5 w-5 text-red-500" />
                ) : (
                  <AlertCircle className="h-5 w-5 text-yellow-500" />
                )}
                <span className="font-medium">{test.name}</span>
              </div>
              <Badge
                variant={
                  test.status === 'passed'
                    ? 'default'
                    : test.status === 'failed'
                      ? 'destructive'
                      : 'secondary'
                }
              >
                {test.status === 'passed'
                  ? 'Пройдено'
                  : test.status === 'failed'
                    ? 'Провалено'
                    : 'Пропущено'}
              </Badge>
            </div>

            {test.errors?.length > 0 && (
              <div className="mt-2 p-3 bg-red-50 dark:bg-red-950/20 rounded text-sm">
                <div className="font-medium text-red-700 dark:text-red-400">
                  Ошибка:
                </div>
                <pre className="mt-1 text-red-600 dark:text-red-300 whitespace-pre-wrap">
                  {test.errors[0]?.message ||
                    JSON.stringify(test.errors[0], null, 2)}
                </pre>
              </div>
            )}

            <div className="mt-2 text-sm text-muted-foreground">
              Время выполнения: {test.duration}ms
            </div>
          </div>
        ),
      )
    }

    return null
  }

  const renderCoverageReport = () => {
    if (!testResult?.coverage) return null

    const files = Object.entries(testResult.coverage)
      .filter(([path]) => path.includes('algorithms/'))
      .map(([path, data]: [string, any]) => {
        const total = Object.keys(data.statementMap || {}).length
        const covered = Object.values(data.s || {}).filter(
          (c: number) => c > 0,
        ).length
        const percentage = total > 0 ? (covered / total) * 100 : 0

        return {
          name: path.split('/').pop() || path,
          total,
          covered,
          percentage: Math.round(percentage * 100) / 100,
        }
      })
      .sort((a, b) => b.percentage - a.percentage)

    return (
      <div className="space-y-4">
        {files.map((file, idx) => (
          <div key={idx} className="space-y-2">
            <div className="flex justify-between">
              <span className="font-medium text-sm">{file.name}</span>
              <Badge
                variant={
                  file.percentage >= 80
                    ? 'default'
                    : file.percentage >= 50
                      ? 'secondary'
                      : 'destructive'
                }
              >
                {file.percentage}%
              </Badge>
            </div>
            <Progress value={file.percentage} className="h-2" />
            <div className="text-xs text-muted-foreground">
              {file.covered}/{file.total} statements covered
            </div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Cpu className="h-5 w-5" />
            Лабораторная 4.1-4.2: Система тестирования (Bun + TypeScript)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Выбор алгоритма и настройки */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Select
                value={selectedAlgorithm}
                onValueChange={setSelectedAlgorithm}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Выберите алгоритм" />
                </SelectTrigger>
                <SelectContent>
                  {algorithms.map((algo) => (
                    <SelectItem key={algo.id} value={algo.id}>
                      {algo.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center space-x-2">
              <Switch
                id="coverage-mode"
                checked={useCoverage}
                onCheckedChange={setUseCoverage}
              />
              <Label
                htmlFor="coverage-mode"
                className="flex items-center gap-2"
              >
                <BarChart3 className="h-4 w-4" />
                Coverage отчет
              </Label>
            </div>

            <div className="flex gap-2">
              <Button
                onClick={runTests}
                disabled={isRunning || !selectedAlgorithm}
                className="gap-2 flex-1"
              >
                {isRunning ? (
                  <>
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                    Запуск...
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4" />
                    Запустить тесты
                  </>
                )}
              </Button>

              {coverageSummary && (
                <div className="flex items-center gap-2 px-3 rounded-lg border">
                  <div className="text-right">
                    <div className="text-sm font-medium">Coverage</div>
                    <div className="text-lg font-bold">
                      {coverageSummary.coveragePercentage}%
                    </div>
                  </div>
                  <Progress
                    value={coverageSummary.coveragePercentage}
                    className="w-20"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Редактор тестов */}
          <div className="border rounded-lg">
            <div className="bg-muted/50 px-4 py-2 border-b flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Code2 className="h-4 w-4" />
                <span className="text-sm font-medium">
                  {useCoverage
                    ? 'Vitest тесты (с coverage)'
                    : 'Bun тесты (быстрые)'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-xs">
                  {testCode.split('\n').length} строк
                </Badge>
                {useCoverage ? (
                  <Badge variant="secondary" className="gap-1">
                    <Zap className="h-3 w-3" />
                    Vitest
                  </Badge>
                ) : (
                  <Badge className="gap-1">
                    <Cpu className="h-3 w-3" />
                    Bun
                  </Badge>
                )}
              </div>
            </div>
            <Textarea
              value={testCode}
              onChange={(e) => setTestCode(e.target.value)}
              className="min-h-[400px] font-mono text-sm resize-none border-0 focus-visible:ring-0"
              placeholder="Напишите тесты здесь..."
            />
          </div>
        </CardContent>
      </Card>

      {/* Результаты тестирования */}
      {testResult && (
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid grid-cols-3">
            <TabsTrigger value="tests" className="gap-2">
              <CheckCircle2 className="h-4 w-4" />
              Результаты
            </TabsTrigger>
            {useCoverage && (
              <TabsTrigger value="coverage" className="gap-2">
                <BarChart3 className="h-4 w-4" />
                Покрытие
              </TabsTrigger>
            )}
            <TabsTrigger value="output" className="gap-2">
              <Terminal className="h-4 w-4" />
              Вывод
            </TabsTrigger>
          </TabsList>

          {/* Результаты тестов */}
          <TabsContent value="tests" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {testResult.success ? (
                    <>
                      <CheckCircle2 className="h-5 w-5 text-green-500" />
                      <span>Тесты пройдены успешно</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="h-5 w-5 text-red-500" />
                      <span>Ошибка выполнения тестов</span>
                    </>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {testStats && (
                  <>
                    <div className="grid grid-cols-4 gap-4 mb-6">
                      <div className="text-center p-4 rounded-lg bg-green-50 dark:bg-green-950/20">
                        <div className="text-2xl font-bold text-green-600">
                          {testStats.passed}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Пройдено
                        </div>
                      </div>
                      <div className="text-center p-4 rounded-lg bg-red-50 dark:bg-red-950/20">
                        <div className="text-2xl font-bold text-red-600">
                          {testStats.failed}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Провалено
                        </div>
                      </div>
                      <div className="text-center p-4 rounded-lg bg-blue-50 dark:bg-blue-950/20">
                        <div className="text-2xl font-bold text-blue-600">
                          {testStats.skipped}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Пропущено
                        </div>
                      </div>
                      <div className="text-center p-4 rounded-lg bg-gray-50 dark:bg-gray-900">
                        <div className="text-2xl font-bold">
                          {testStats.total}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Всего
                        </div>
                      </div>
                    </div>
                    <Separator className="my-4" />
                  </>
                )}

                {/* Детали тестов */}
                <div className="space-y-4">{renderTestResults()}</div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Покрытие кода (только если включен coverage) */}
          {useCoverage && (
            <TabsContent value="coverage">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    Отчет о покрытии кода (Vitest)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {coverageSummary ? (
                    <>
                      {/* Общая статистика */}
                      <div className="grid grid-cols-3 gap-4 mb-6">
                        <div className="text-center p-4 rounded-lg bg-primary/5">
                          <div className="text-2xl font-bold">
                            {coverageSummary.coveragePercentage}%
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Общее покрытие
                          </div>
                        </div>
                        <div className="text-center p-4 rounded-lg bg-primary/5">
                          <div className="text-2xl font-bold">
                            {coverageSummary.coveredStatements}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Покрыто строк
                          </div>
                        </div>
                        <div className="text-center p-4 rounded-lg bg-primary/5">
                          <div className="text-2xl font-bold">
                            {coverageSummary.totalStatements}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Всего строк
                          </div>
                        </div>
                      </div>

                      {/* Детали по файлам */}
                      <div>
                        <h3 className="font-semibold mb-3">
                          Покрытие по файлам
                        </h3>
                        {renderCoverageReport()}
                      </div>
                    </>
                  ) : (
                    <div className="text-center py-12">
                      <FileText className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
                      <p className="text-muted-foreground">
                        Нет данных о покрытии. Убедитесь, что тесты запущены с
                        опцией Coverage.
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          )}

          {/* Вывод консоли */}
          <TabsContent value="output">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Terminal className="h-5 w-5" />
                  Вывод консоли
                </CardTitle>
              </CardHeader>
              <CardContent>
                <pre className="bg-black text-green-400 p-4 rounded-lg overflow-auto max-h-[500px] text-sm font-mono">
                  {testResult.rawOutput || testResult.error || 'Нет вывода'}
                </pre>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      )}
    </div>
  )
}

export default TestRunner
