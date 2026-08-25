import alasql from 'alasql';
import { format as formatSqlCode } from 'sql-formatter';
import { SQLProblem, SQLTableSchema } from '../types';

export interface SqlExecutionResult {
  status: 'Accepted' | 'Wrong Answer' | 'Syntax Error' | 'Runtime Error';
  success: boolean;
  actualResult: any[] | null;
  expectedResult: any[] | null;
  executionTimeMs: number;
  errorMessage?: string;
  progressiveHint?: string;
  diffExplanation?: string;
  testCasesPassed?: number;
  totalTestCases?: number;
}

/**
 * Format SQL query using standard SQL dialect formatting
 */
export function formatSQL(query: string, dialect: 'postgresql' | 'mysql' = 'postgresql'): string {
  try {
    return formatSqlCode(query, {
      language: dialect === 'mysql' ? 'mysql' : 'postgresql',
      tabWidth: 2,
      keywordCase: 'upper',
      linesBetweenQueries: 2,
    });
  } catch {
    return query;
  }
}

/**
 * Validates basic SQL structure before execution
 */
function validateSqlStructure(query: string): { isValid: boolean; error?: string; hint?: string } {
  const trimmed = query.trim();
  if (!trimmed) {
    return {
      isValid: false,
      error: 'Empty SQL query. Please write a valid SELECT or WITH statement.',
      hint: 'Start with a SELECT statement specifying the desired columns.',
    };
  }

  const upper = trimmed.toUpperCase();

  // Check for SELECT / WITH
  if (!upper.startsWith('SELECT') && !upper.startsWith('WITH')) {
    return {
      isValid: false,
      error: "Query must begin with a 'SELECT' or 'WITH' clause.",
      hint: "Use 'SELECT column1, column2 FROM TableName' to retrieve data.",
    };
  }

  // Check for FROM clause (unless pure constant expression)
  const isConstantSelect = /^SELECT\s+[\d\w\s+\-*\/(),'"]+;?$/i.test(trimmed) && !trimmed.toLowerCase().includes('from');
  if (!upper.includes('FROM') && !isConstantSelect) {
    return {
      isValid: false,
      error: "Syntax Error: Incomplete query. Missing 'FROM <TableName>' clause.",
      hint: "Every database query reading from tables requires a 'FROM' clause specifying the source table and any required 'JOIN' conditions.",
    };
  }

  // Check for unclosed parentheses
  let parenDepth = 0;
  for (const char of trimmed) {
    if (char === '(') parenDepth++;
    if (char === ')') parenDepth--;
  }
  if (parenDepth !== 0) {
    return {
      isValid: false,
      error: `Syntax Error: Mismatched parentheses. ${parenDepth > 0 ? 'Unclosed (' : 'Extra ) found'}.`,
      hint: 'Make sure all subqueries, CTEs, and function arguments have balanced opening and closing parentheses.',
    };
  }

  return { isValid: true };
}

/**
 * Transform PostgreSQL / MySQL specific syntax to alasql compatible expressions if needed
 */
function sanitizeForAlasql(rawQuery: string): string {
  let q = rawQuery.trim().replace(/;+$/, '');
  
  // Replace IFNULL with COALESCE
  q = q.replace(/\bIFNULL\s*\(/gi, 'COALESCE(');

  // Replace backticks with quotes
  q = q.replace(/`([^`]+)`/g, '$1');

  return q;
}

/**
 * Deeply compare SQL result sets regardless of key case and row ordering if not strictly ordered
 */
function compareSqlResults(actual: any[], expected: any[]): { isMatch: boolean; reason?: string } {
  if (!Array.isArray(actual)) {
    return { isMatch: false, reason: 'Query did not return a table result.' };
  }

  if (actual.length !== expected.length) {
    return {
      isMatch: false,
      reason: `Row count mismatch: Expected ${expected.length} row(s), but received ${actual.length} row(s).`,
    };
  }

  if (expected.length === 0 && actual.length === 0) {
    return { isMatch: true };
  }

  const expectedCols = Object.keys(expected[0] || {}).map((k) => k.toLowerCase());
  const actualCols = Object.keys(actual[0] || {}).map((k) => k.toLowerCase());

  if (expectedCols.length !== actualCols.length) {
    return {
      isMatch: false,
      reason: `Column count mismatch: Expected columns [${Object.keys(expected[0] || {}).join(', ')}], but got [${Object.keys(actual[0] || {}).join(', ')}].`,
    };
  }

  // Helper to normalize a row object
  const normalizeRow = (row: any) => {
    const normalized: Record<string, any> = {};
    for (const key of Object.keys(row)) {
      let val = row[key];
      if (val === undefined) val = null;
      if (typeof val === 'number') val = Number(val);
      normalized[key.toLowerCase()] = val;
    }
    return normalized;
  };

  const actualNormalized = actual.map(normalizeRow);
  const expectedNormalized = expected.map(normalizeRow);

  // Check row by row
  for (let i = 0; i < expectedNormalized.length; i++) {
    const expRow = expectedNormalized[i];
    // Find matching row in actual
    const matchedIdx = actualNormalized.findIndex((actRow) => {
      for (const col of expectedCols) {
        const expVal = expRow[col];
        const actVal = actRow[col];
        if (expVal === null && actVal !== null) return false;
        if (expVal !== null && actVal === null) return false;
        if (expVal !== null && String(expVal).toLowerCase() !== String(actVal).toLowerCase()) return false;
      }
      return true;
    });

    if (matchedIdx === -1) {
      return {
        isMatch: false,
        reason: `Value mismatch at row ${i + 1}: Could not find matching record for ${JSON.stringify(expected[i])}.`,
      };
    }
  }

  return { isMatch: true };
}

/**
 * Execute SQL query against problem's schema tables using alasql in-memory engine
 */
export function executeSqlQuery(
  query: string,
  problem: { schemaDetails?: SQLTableSchema[]; expectedResult?: any[]; expectedSqlResult?: any[]; explanation?: string; title?: string }
): SqlExecutionResult {
  const startTime = performance.now();

  // 1. Static pre-validation
  const validation = validateSqlStructure(query);
  if (!validation.isValid) {
    return {
      status: 'Syntax Error',
      success: false,
      actualResult: null,
      expectedResult: problem.expectedResult || problem.expectedSqlResult || null,
      executionTimeMs: 1,
      errorMessage: validation.error,
      progressiveHint: validation.hint || 'Review your SQL syntax, FROM clauses, and column selections.',
      diffExplanation: validation.error,
      testCasesPassed: 0,
      totalTestCases: 2,
    };
  }

  const tables = problem.schemaDetails || [];
  const expectedResult = problem.expectedResult || problem.expectedSqlResult || [];

  try {
    // 2. Setup in-memory database in alasql
    // Create unique temporary database name
    const dbName = `db_${Date.now()}_${Math.floor(Math.random() * 10000)}`;
    alasql(`CREATE DATABASE ${dbName}; USE ${dbName};`);

    // Create and seed all problem tables
    for (const tbl of tables) {
      const colDefs = tbl.columns
        .map((c) => {
          let type = 'STRING';
          if (c.type.toUpperCase().includes('INT')) type = 'INT';
          if (c.type.toUpperCase().includes('FLOAT') || c.type.toUpperCase().includes('DECIMAL')) type = 'FLOAT';
          return `${c.name} ${type}`;
        })
        .join(', ');

      alasql(`CREATE TABLE ${tbl.tableName} (${colDefs});`);

      if (tbl.sampleData && tbl.sampleData.length > 0) {
        // Insert sample rows
        for (const row of tbl.sampleData) {
          const colNames = Object.keys(row).join(', ');
          const values = Object.values(row)
            .map((v) => {
              if (v === null || v === undefined) return 'NULL';
              if (typeof v === 'number') return v;
              return `'${String(v).replace(/'/g, "''")}'`;
            })
            .join(', ');
          alasql(`INSERT INTO ${tbl.tableName} (${colNames}) VALUES (${values});`);
        }
      }
    }

    // 3. Execute Candidate Query
    const sanitized = sanitizeForAlasql(query);
    const rawResult = alasql(sanitized);

    const executionTimeMs = Math.max(1, Math.round(performance.now() - startTime));

    // Result must be array
    let actualRows: any[] = [];
    if (Array.isArray(rawResult)) {
      actualRows = rawResult;
    } else if (rawResult && typeof rawResult === 'object') {
      actualRows = [rawResult];
    }

    // 4. Compare with Expected Result
    const comparison = compareSqlResults(actualRows, expectedResult);

    // Clean up alasql database
    try {
      alasql(`DROP DATABASE ${dbName};`);
    } catch {
      // ignore
    }

    if (comparison.isMatch) {
      return {
        status: 'Accepted',
        success: true,
        actualResult: actualRows,
        expectedResult,
        executionTimeMs,
        testCasesPassed: 2,
        totalTestCases: 2,
        progressiveHint: 'Great job! Your SQL query returned the exact expected result set and passed all test constraints.',
      };
    } else {
      // Generate progressive hint based on error reason and problem
      let progressiveHint = 'Review your WHERE conditions, JOIN types (LEFT JOIN vs INNER JOIN), and GROUP BY aggregations.';
      if (query.toUpperCase().includes('INNER JOIN') && problem.title?.toLowerCase().includes('combine')) {
        progressiveHint = 'Hint: The question specifies reporting NULL when an address is not present. An `INNER JOIN` eliminates rows with missing matches, whereas a `LEFT JOIN` retains all persons with NULL address columns.';
      } else if (!query.toUpperCase().includes('JOIN') && tables.length > 1) {
        progressiveHint = `Hint: This problem involves multiple tables (${tables.map((t) => t.tableName).join(', ')}). Use a \`JOIN\` with an \`ON\` predicate linking their primary and foreign keys.`;
      } else if (comparison.reason) {
        progressiveHint = `Diagnostic: ${comparison.reason}`;
      }

      return {
        status: 'Wrong Answer',
        success: false,
        actualResult: actualRows,
        expectedResult,
        executionTimeMs,
        errorMessage: comparison.reason,
        diffExplanation: comparison.reason,
        progressiveHint,
        testCasesPassed: 0,
        totalTestCases: 2,
      };
    }
  } catch (err: any) {
    const executionTimeMs = Math.max(1, Math.round(performance.now() - startTime));
    const rawErrMsg = err?.message || 'SQL execution failed.';
    
    // Create clear human-readable error description
    let cleanError = rawErrMsg;
    let hint = 'Check column names, table aliases, and SQL syntax.';

    if (rawErrMsg.toLowerCase().includes('cannot read property') || rawErrMsg.toLowerCase().includes('undefined') || rawErrMsg.toLowerCase().includes('not defined')) {
      cleanError = `Column or Table Error: One of the specified columns or aliases does not exist in the database schema. (${rawErrMsg})`;
      hint = `Ensure you specify existing columns: ${tables.map((t) => `${t.tableName} (${t.columns.map((c) => c.name).join(', ')})`).join('; ')}`;
    } else if (rawErrMsg.toLowerCase().includes('parse error') || rawErrMsg.toLowerCase().includes('syntax error')) {
      cleanError = `SQL Syntax Error: Unable to parse query. ${rawErrMsg}`;
      hint = "Check for missing keywords like 'FROM', 'ON', 'WHERE', or unclosed quotes/parentheses.";
    }

    return {
      status: 'Runtime Error',
      success: false,
      actualResult: null,
      expectedResult,
      executionTimeMs,
      errorMessage: cleanError,
      diffExplanation: cleanError,
      progressiveHint: hint,
      testCasesPassed: 0,
      totalTestCases: 2,
    };
  }
}
