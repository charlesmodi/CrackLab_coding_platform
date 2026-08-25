export type Difficulty = 'Easy' | 'Medium' | 'Hard' | 'Core';

export type Category = string;

export type ProblemType = 'dsa' | 'sql' | 'theory' | 'system-design' | 'lld' | 'behavioral';

export interface TestCase {
  inputs: any[];
  expectedOutput: any;
  explanation?: string;
}

export interface VisualizerStep {
  line: number;
  description: string;
  variables: Record<string, any>;
  arrayState?: any[];
  highlightIndices?: number[];
  pointers?: { name: string; index: number; color?: string }[];
  stack?: any[];
  callStack?: string[];
}

export interface SQLTableSchema {
  tableName: string;
  columns: { name: string; type: string; isKey?: boolean; nullable?: boolean }[];
  sampleData: any[];
}

export interface SystemScaleRequirements {
  dAU?: string;
  readWriteRatio?: string;
  qpsPeak?: string;
  storagePerYear?: string;
  latencyTarget?: string;
  [key: string]: string | undefined;
}

export interface ArchitectureComponent {
  name: string;
  role: string;
  tech: string;
  badge?: string;
}

export interface TradeoffItem {
  topic: string;
  optionA: string;
  optionB: string;
  recommendation: string;
}

export interface Problem {
  id: number;
  title: string;
  slug: string;
  difficulty: Difficulty;
  category: Category;
  problemType?: ProblemType;
  topics: string[];
  companies: string[];
  acceptanceRate: string;
  frequency: number; // 1-100
  isSolved?: boolean;
  isBookmarked?: boolean;
  description: string;
  examples: {
    input: string;
    output: string;
    explanation?: string;
  }[];
  constraints: string[];
  hints: {
    level1_think: string;
    level2_smallHint: string;
    level3_approach: string;
    level4_detailed: string;
    level5_solution: string;
  };
  approach: {
    bruteForce: {
      description: string;
      time: string;
      space: string;
      code: string;
    };
    optimized: {
      description: string;
      time: string;
      space: string;
      code: string;
    };
  };
  timeComplexity: string;
  spaceComplexity: string;
  edgeCases: string[];
  commonMistakes: string[];
  interviewExplanation: string;
  functionName: string;
  starterCodes: {
    javascript: string;
    typescript: string;
    python: string;
    java: string;
    cpp: string;
  };
  testCases: TestCase[];
  visualizerSteps?: VisualizerStep[];
  // SQL specific
  sqlSchema?: SQLTableSchema[];
  initialSqlQuery?: string;
  expectedSqlResult?: any[];
  // Theoretical / System Design specific
  scaleRequirements?: SystemScaleRequirements;
  keyRequirements?: string[];
  architectureComponents?: ArchitectureComponent[];
  tradeoffs?: TradeoffItem[];
  discussionPoints?: string[];
}

export interface Submission {
  id: string;
  problemId: number;
  problemTitle: string;
  timestamp: string;
  language: string;
  code: string;
  status: 'Accepted' | 'Wrong Answer' | 'Time Limit Exceeded' | 'Runtime Error';
  runtimeMs: number;
  memoryKb: number;
  passedTestCases: number;
  totalTestCases: number;
}

export interface ATSProject {
  id: string;
  title: string;
  role: string;
  techStack: string[];
  description: string;
  bulletPoints: string[];
  metrics: string;
  whyItMatters: string;
}

export interface ResumeData {
  fullName: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  portfolio: string;
  summary: string;
  targetRole: string;
  targetCompany: string;
  jobDescription: string;
  skills: {
    languages: string[];
    frontend: string[];
    backend: string[];
    database: string[];
    cloudDevOps: string[];
    architecture: string[];
  };
  experience: {
    id: string;
    role: string;
    company: string;
    location: string;
    startDate: string;
    endDate: string;
    bulletPoints: string[];
  }[];
  projects: ATSProject[];
  education: {
    degree: string;
    institution: string;
    year: string;
    details: string;
  }[];
}

export interface ATSAnalysisResult {
  atsScore: number;
  matchSummary: string;
  keywordMatch: {
    matched: string[];
    missing: string[];
  };
  strengths: string[];
  weaknesses: string[];
  recommendedProjects: {
    title: string;
    techStack: string[];
    description: string;
    bulletPoints: string[];
    whyItMatters: string;
  }[];
  actionableImprovements: string[];
}

export interface SystemDesignNode {
  id: string;
  type: 'client' | 'cdn' | 'load_balancer' | 'api_gateway' | 'service' | 'cache' | 'database' | 'queue' | 'storage' | 'worker';
  label: string;
  x: number;
  y: number;
  status?: 'healthy' | 'warning' | 'overloaded';
  metrics?: {
    rps?: number;
    latencyMs?: number;
    cpu?: number;
  };
}

export interface SystemDesignConnection {
  id: string;
  from: string;
  to: string;
  label?: string;
  trafficLoad?: number; // percentage or rps
}

export interface SQLProblem {
  id: number;
  title: string;
  difficulty: Difficulty;
  category: string;
  description: string;
  schemaDetails: {
    tableName: string;
    columns: { name: string; type: string; isKey?: boolean }[];
    sampleData: Record<string, any>[];
  }[];
  initialQuery: string;
  expectedResult: Record<string, any>[];
  solutionQuery: string;
  explanation: string;
}

export interface StudyDay {
  day: number;
  dateStr: string;
  title: string;
  dsaTopic: string;
  jsTopic: string;
  sqlTopic: string;
  systemDesignTopic: string;
  targetProblems: number[];
  completedCount: number;
  isCurrentDay?: boolean;
}

export interface CodeExecutionResult {
  success: boolean;
  allPassed: boolean;
  runtimeMs: number;
  memoryKb: number;
  results: {
    testCaseIndex: number;
    inputs: any[];
    expectedOutput: any;
    actualOutput: any;
    passed: boolean;
    executionTimeMs?: number;
    error?: string;
    stdout?: string;
  }[];
  error?: string;
}

export interface AIDebugResult {
  errorType?: string;
  whyItHappened?: string;
  howToThink?: string;
  hint?: string;
  fix?: string;
  bestPractice?: string;
  interviewTip?: string;
}

export interface UserProfile {
  name: string;
  email: string;
  avatarUrl: string;
  title: string;
  bio: string;
  targetRole: string;
  targetCompanies: string[];
  experienceLevel: string;
  streakDays: number;
  xp: number;
  readinessScore: number;
  scoreBreakdown: {
    dsa: number;
    javascript: number;
    react: number;
    node: number;
    sql: number;
    systemDesign: number;
    behavioral: number;
  };
  weakAreas: string[];
  targetExamDate: string;
  totalSolved: number;
}
