export interface Algorithm {
  id: string;
  name: string;
  file: string;
}

export interface TestTemplate {
  template: string;
}

export interface TestRunRequest {
  algorithmId: string;
  testCode: string;
}

export interface TestResult {
  success: boolean;
  testResults?: VitestResults;
  coverage?: CoverageReport;
  rawOutput?: string;
  stderr?: string;
  error?: string;
}

export interface VitestResults {
  success: boolean;
  startTime: number;
  numTotalTestSuites: number;
  numPassedTestSuites: number;
  numFailedTestSuites: number;
  numTotalTests: number;
  numPassedTests: number;
  numFailedTests: number;
  testResults: Array<{
    name: string;
    status: "passed" | "failed" | "skipped";
    startTime: number;
    endTime: number;
    duration: number;
    errors: Array<any>;
  }>;
}

export interface CoverageReport {
  [filePath: string]: {
    statementMap: { [key: string]: any };
    s: { [key: string]: number };
    fnMap: { [key: string]: any };
    f: { [key: string]: number };
    branchMap: { [key: string]: any };
    b: { [key: string]: number[] };
  };
}

export interface CoverageSummary {
  totalStatements: number;
  coveredStatements: number;
  coveragePercentage: number;
}
